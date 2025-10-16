const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Prescription = require('../models/Prescription');

// doctor posts prescription
router.post('/', auth, async (req,res)=>{
  try{
    if(req.user.role !== 'doctor') return res.status(403).json({msg:'Only doctors'});
    const {appointment, medicines, notes, patient} = req.body;
    const p = new Prescription({appointment, doctor:req.user._id, patient, medicines, notes});
    await p.save();
    res.json(p);
  }catch(e){ res.status(500).json({msg:'err'})}
});

// patient prescriptions
router.get('/me', auth, async (req,res)=>{
  const list = await Prescription.find({patient:req.user._id}).populate('doctor','name').populate('appointment');
  res.json(list);
});

// get patient prescriptions (for doctor history view)
router.get('/patient/:patientId', auth, async (req,res)=>{
  try{
    if(req.user.role !== 'doctor') return res.status(403).json({msg:'Only doctors can access patient prescriptions'});
    const list = await Prescription.find({patient:req.params.patientId}).populate('doctor','name').sort({createdAt: -1});
    res.json(list);
  }catch(e){ res.status(500).json({msg:'Server error'})}
});

module.exports = router;
