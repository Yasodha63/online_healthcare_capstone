import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import ReceiptModal from './ReceiptModal';

// Initialize Stripe (replace with your publishable key)
const stripePromise = loadStripe('pk_test_your_stripe_publishable_key_here');

const CheckoutForm = ({ appointment, onPaymentSuccess, onPaymentError }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    try {
      // Create payment intent
      const token = localStorage.getItem('token');
      const intentRes = await axios.post('http://localhost:5000/api/payments/create-payment-intent', {
        appointmentId: appointment._id
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const { clientSecret } = intentRes.data;

      // Confirm payment
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
        }
      });

      if (result.error) {
        onPaymentError(result.error.message);
      } else {
        // Payment succeeded, confirm on server
        const confirmRes = await axios.post('http://localhost:5000/api/payments/confirm-payment', {
          paymentIntentId: result.paymentIntent.id,
          appointmentId: appointment._id
        }, {
          headers: { Authorization: `Bearer ${token}` }
        });

        onPaymentSuccess(confirmRes.data.receipt);
      }
    } catch (error) {
      onPaymentError(error.response?.data?.msg || 'Payment failed');
    }

    setIsProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Card Information</label>
        <div className="border p-3 rounded">
          <CardElement options={{
            style: {
              base: {
                fontSize: '16px',
                color: '#424770',
                '::placeholder': {
                  color: '#aab7c4',
                },
              },
              invalid: {
                color: '#9e2146',
              },
            },
          }} />
        </div>
      </div>
      <button
        type="submit"
        className="btn btn-success w-100"
        disabled={!stripe || isProcessing}
      >
        {isProcessing ? 'Processing...' : `Pay $${appointment.fee}`}
      </button>
    </form>
  );
};

export default function Payment() {
  const [appointments, setAppointments] = useState([]);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [showReceipt, setShowReceipt] = useState(false);
  const [receiptData, setReceiptData] = useState(null);
  const [paymentError, setPaymentError] = useState('');

  useEffect(() => {
    fetchUnpaidAppointments();
  }, []);

  const fetchUnpaidAppointments = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/appointments/me', {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Filter appointments that are booked but not paid (assuming no payment means unpaid)
      const unpaid = res.data.filter(apt => apt.status === 'booked');
      setAppointments(unpaid);
    } catch (e) {
      console.error('Error fetching appointments:', e);
    }
  };

  const handleAppointmentChange = (e) => {
    const aptId = e.target.value;
    const apt = appointments.find(a => a._id === aptId);
    setSelectedAppointment(apt || null);
    setPaymentError('');
  };

  const handlePaymentSuccess = (receipt) => {
    setReceiptData(receipt);
    setShowReceipt(true);
    setSelectedAppointment(null);
    fetchUnpaidAppointments(); // Refresh list
  };

  const handlePaymentError = (error) => {
    setPaymentError(error);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Make Payment</h2>

      <div className="row">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Pay for Appointment</h5>
              <form>
                <div className="mb-3">
                  <label htmlFor="appointment" className="form-label">Select Appointment</label>
                  <select
                    className="form-select"
                    id="appointment"
                    value={selectedAppointment?._id || ''}
                    onChange={handleAppointmentChange}
                    required
                  >
                    <option value="">Choose an appointment...</option>
                    {appointments.map(apt => (
                      <option key={apt._id} value={apt._id}>
                        {apt.doctor?.name || 'Doctor'} - {new Date(apt.datetime).toLocaleString()} - ${apt.fee}
                      </option>
                    ))}
                  </select>
                </div>
              </form>

              {selectedAppointment && (
                <Elements stripe={stripePromise}>
                  <CheckoutForm
                    appointment={selectedAppointment}
                    onPaymentSuccess={handlePaymentSuccess}
                    onPaymentError={handlePaymentError}
                  />
                </Elements>
              )}

              {paymentError && (
                <div className="alert alert-danger mt-3">
                  {paymentError}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Payment Information</h5>
              <p>This payment system integrates with Stripe for secure processing.</p>
              <ul>
                <li>Use test card: 4242 4242 4242 4242</li>
                <li>Any future expiry date and CVC</li>
                <li>Payments are processed securely</li>
                <li>You will receive a receipt after payment</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <ReceiptModal
        show={showReceipt}
        onHide={() => setShowReceipt(false)}
        receipt={receiptData}
      />
    </div>
  );
}
