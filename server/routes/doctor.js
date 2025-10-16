const express = require('express');
const router = express.Router();
const User = require('../models/User');

// simple list of doctors
router.get('/', async (req,res)=>{
  const doctors = await User.find({role:'doctor'}).select('-password');
  res.json(doctors);
});

module.exports = router;
