require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const doctorRoutes = require('./routes/doctor');
const appointmentRoutes = require('./routes/appointment');
const prescriptionRoutes = require('./routes/prescription');
const paymentRoutes = require('./routes/payment');
const notificationRoutes = require('./routes/notification');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/prescriptions', prescriptionRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/notifications', notificationRoutes);

const PORT = process.env.PORT || 5000;
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/healthcare';

mongoose.connect(MONGO).then(()=>{
  console.log('MongoDB connected');
  app.listen(PORT, ()=> console.log('Server running on', PORT));
}).catch(err=>{
  console.error('DB connection error', err);
  process.exit(1);
});

app.use('/api/symptom', require('./routes/symptom'));
