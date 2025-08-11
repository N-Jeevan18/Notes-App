const mongoose = require('mongoose');
const passportlocalmongoose = require("passport-local-mongoose");

const Schema = mongoose.Schema;
const UserSchema = new Schema({
  
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  username:{
    type:String,
    required:true,
    unique:true
  },
  createdAt: {
    type: Date,
    default: Date.now()
  }
});
UserSchema.plugin(passportlocalmongoose);
module.exports = mongoose.model('User', UserSchema);