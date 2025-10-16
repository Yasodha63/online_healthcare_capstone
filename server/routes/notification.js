const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Notification = require('../models/Notification');

// get my notifications
router.get('/me', auth, async (req,res)=>{
  try{
    const list = await Notification.find({user:req.user._id}).sort({createdAt: -1});
    res.json(list);
  }catch(e){ res.status(500).json({msg:'Server error'})}
});

// create notification (internal use, e.g., from appointment confirmation)
router.post('/', auth, async (req,res)=>{
  try{
    const {user, message, type, videoLink} = req.body;
    const notif = new Notification({user, message, type, videoLink});
    await notif.save();
    res.json(notif);
  }catch(e){ res.status(500).json({msg:'Server error'})}
});

// mark as read
router.put('/:id/read', auth, async (req,res)=>{
  try{
    const notif = await Notification.findById(req.params.id);
    if(!notif) return res.status(404).json({msg:'Notification not found'});
    if(notif.user.toString() !== req.user._id.toString()) return res.status(403).json({msg:'Not authorized'});
    notif.read = true;
    await notif.save();
    res.json(notif);
  }catch(e){ res.status(500).json({msg:'Server error'})}
});

module.exports = router;
