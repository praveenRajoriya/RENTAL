const mongoose = require('mongoose');
const passport = require('passport');

 mongoose.connect("mongodb://127.0.0.1:27017/rental");

const tenantSchema = new mongoose.Schema({
   name: String,
   phone: String,
    roomNumber: String, 
    rentAmount: Number, 
    dueAmount: Number,
    total:Number,
   paidMonths: [String],

    admin: {
       type: mongoose.Schema.Types.ObjectId,
       ref: 'User', 
       required: true } });

     

module.exports = mongoose.model('Tenant', tenantSchema);

