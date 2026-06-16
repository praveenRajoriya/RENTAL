



 const mongoose = require('mongoose');
  const passportLocalMongoose = require('passport-local-mongoose');
   mongoose.connect("mongodb://127.0.0.1:27017/rental");
  

const userSchema = new mongoose.Schema({ 
  username: {
    type:String,
    required: true
  },
  fullName: String,
   email: String,
   tenants: [ { type: mongoose.Schema.Types.ObjectId, 
    ref: 'Tenant' } ] });

userSchema.plugin(passportLocalMongoose);
 module.exports = mongoose.model('User', userSchema);