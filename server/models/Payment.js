const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema({
  appointment: {type: mongoose.Schema.Types.ObjectId, ref:'Appointment'},
  amount: Number,
  paidAt: Date,
  method: String,
  status: {type:String, enum:['pending','paid','failed'], default:'pending'},
  stripePaymentIntentId: String,
  receiptUrl: String,
  receiptData: {
    patientName: String,
    doctorName: String,
    appointmentDate: Date,
    amount: Number,
    paymentMethod: String,
    transactionId: String
  }
});

module.exports = mongoose.model('Payment', PaymentSchema);
