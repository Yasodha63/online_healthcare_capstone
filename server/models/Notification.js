const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema({
  user: {type: mongoose.Schema.Types.ObjectId, ref:'User', required:true},
  message: {type:String, required:true},
  type: {type:String, enum:['appointment_confirmed','video_call_ready','general'], default:'general'},
  videoLink: {type:String, default:''},
  createdAt: {type:Date, default:Date.now},
  read: {type:Boolean, default:false}
});

module.exports = mongoose.model('Notification', NotificationSchema);
