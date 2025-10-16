const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Payment = require('../models/Payment');
const Appointment = require('../models/Appointment');
const User = require('../models/User');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// Create payment intent
router.post('/create-payment-intent', auth, async (req, res) => {
  try {
    const { appointmentId } = req.body;
    const appointment = await Appointment.findById(appointmentId).populate('doctor', 'name').populate('patient', 'name');

    if (!appointment) {
      return res.status(404).json({ msg: 'Appointment not found' });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(appointment.fee * 100), // Stripe expects amount in cents
      currency: 'usd',
      metadata: {
        appointmentId: appointment._id.toString(),
        patientId: req.user._id.toString()
      }
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id
    });
  } catch (error) {
    console.error('Error creating payment intent:', error);
    res.status(500).json({ msg: 'Failed to create payment intent' });
  }
});

// Confirm payment and create receipt
router.post('/confirm-payment', auth, async (req, res) => {
  try {
    const { paymentIntentId, appointmentId } = req.body;

    // Retrieve payment intent from Stripe
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

    if (paymentIntent.status !== 'succeeded') {
      return res.status(400).json({ msg: 'Payment not successful' });
    }

    // Get appointment details
    const appointment = await Appointment.findById(appointmentId).populate('doctor', 'name').populate('patient', 'name');

    if (!appointment) {
      return res.status(404).json({ msg: 'Appointment not found' });
    }

    // Create receipt data
    const receiptData = {
      patientName: appointment.patient.name,
      doctorName: appointment.doctor.name,
      appointmentDate: appointment.datetime,
      amount: appointment.fee,
      paymentMethod: 'Credit Card',
      transactionId: paymentIntentId
    };

    // Save payment record
    const payment = new Payment({
      appointment: appointmentId,
      amount: appointment.fee,
      method: 'stripe',
      status: 'paid',
      paidAt: new Date(),
      stripePaymentIntentId: paymentIntentId,
      receiptUrl: `https://dashboard.stripe.com/test/payments/${paymentIntentId}`,
      receiptData
    });

    await payment.save();

    res.json({
      ok: true,
      payment,
      receipt: receiptData
    });
  } catch (error) {
    console.error('Error confirming payment:', error);
    res.status(500).json({ msg: 'Failed to confirm payment' });
  }
});

// Get user's payment history
router.get('/me', auth, async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate({
        path: 'appointment',
        populate: { path: 'doctor', select: 'name specialization' }
      })
      .sort({ paidAt: -1 });

    // Filter payments for current user by checking appointment.patient
    const userPayments = payments.filter(payment => payment.appointment && payment.appointment.patient.toString() === req.user._id.toString());

    res.json(userPayments);
  } catch (error) {
    console.error('Error fetching payment history:', error);
    res.status(500).json({ msg: 'Failed to fetch payment history' });
  }
});

module.exports = router;
