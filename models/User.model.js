const mongoose = require("mongoose");
const validator=require('validator')
const roles=require('../middlewares/System.Roles')
const userSchema=new mongoose.Schema({
Username:{
type:String,
required:true
},
Password:{
type:String,
required:true

},

Email:{
type:String,
required:true,

validate:[validator.isEmail,"EntervalidEmail"]
},

Role:{
type:String,
required:true,

default: roles.USER
},

Token:{
type:String

},
 isVerified: {
    type: Boolean,
    default: false
  },

  resetToken:{
type:String


  }



})

const user= mongoose.model('user',userSchema)
module.exports=user;