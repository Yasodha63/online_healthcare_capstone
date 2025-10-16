const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Appointment = require('../models/Appointment');

// create / book appointment
router.post('/', auth, async (req,res)=>{
  try{
    const {doctor,datetime,mode,fee} = req.body;
    const ap = new Appointment({patient:req.user._id, doctor, datetime, mode, fee});
    await ap.save();
    res.json(ap);
  }catch(e){ res.status(500).json({msg:'err'})}
});

// patient appointments
router.get('/me', auth, async (req,res)=>{
  const list = await Appointment.find({patient:req.user._id}).populate('doctor','name specialization');
  res.json(list);
});

// doctor view
router.get('/doctor', auth, async (req,res)=>{
  if(req.user.role !== 'doctor') return res.status(403).json({msg:'Only doctors can access this'});
  const list = await Appointment.find({doctor:req.user._id}).populate('patient','name email').sort({datetime: 1});
  res.json(list);
});

// update appointment status (doctor only)
router.put('/:id/status', auth, async (req,res)=>{
  try{
    if(req.user.role !== 'doctor') return res.status(403).json({msg:'Only doctors can update appointments'});
    const {status} = req.body;
    const appointment = await Appointment.findById(req.params.id).populate('patient');
    if(!appointment) return res.status(404).json({msg:'Appointment not found'});
    if(appointment.doctor.toString() !== req.user._id.toString()) return res.status(403).json({msg:'Not authorized'});
    appointment.status = status;

    // If confirming a video appointment, generate video link and notify patient
    if(status === 'confirmed' && appointment.mode === 'video'){
      const videoLink = `https://meet.google.com/${Math.random().toString(36).substr(2, 9)}`;
      appointment.videoLink = videoLink;

      // Create notification for patient
      const Notification = require('../models/Notification');
      const notif = new Notification({
        user: appointment.patient._id,
        message: `Your video appointment with Dr. ${req.user.name} on ${new Date(appointment.datetime).toLocaleString()} has been confirmed. Join here: ${videoLink}`,
        type: 'appointment_confirmed',
        videoLink: videoLink
      });
      await notif.save();
    }

    await appointment.save();
    res.json(appointment);
  }catch(e){ res.status(500).json({msg:'Server error'})}
});

// get patient appointments (for doctor history view)
router.get('/patient/:patientId', auth, async (req,res)=>{
  try{
    if(req.user.role !== 'doctor') return res.status(403).json({msg:'Only doctors can access patient history'});
    const list = await Appointment.find({patient:req.params.patientId}).populate('doctor','name').sort({datetime: -1});
    res.json(list);
  }catch(e){ res.status(500).json({msg:'Server error'})}
});

module.exports = router;
