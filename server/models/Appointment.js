const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
  patient: {type: mongoose.Schema.Types.ObjectId, ref:'User', required:true},
  doctor: {type: mongoose.Schema.Types.ObjectId, ref:'User', required:true},
  datetime: {type: Date, required:true},
  mode: {type:String, enum:['in-person','video'], default:'in-person'},
  status: {type:String, enum:['booked','confirmed','completed','cancelled'], default:'booked'},
  fee: {type:Number, default:0},
  videoLink: {type:String, default:''},
  createdAt:{type:Date, default:Date.now}
});

module.exports = mongoose.model('Appointment', AppointmentSchema);
