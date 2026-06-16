const mongoose = require('mongoose');
// const passport = require('passport');

 mongoose.connect("mongodb://127.0.0.1:27017/rental");

const tenantSchema = new mongoose.Schema({
   name: String,
   phone: String,
  profileImage: String,
    username: {
    type:String,
required:true,
  },
  fullName: String,
   email: String,

    
   email :{
    type: String,
   required:true,
    unique: true,
   },

    TENENT: {
       type: mongoose.Schema.Types.ObjectId,
       ref: 'TENENT', 
       required: true } });

     

module.exports = mongoose.model('TENENTM', tenantSchema);
