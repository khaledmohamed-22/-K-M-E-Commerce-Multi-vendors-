const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const user = require("../models/User.model");
require('dotenv').config({path:'../utils/.env'})

const ResetPassword=async(req,res)=>{
try {
    
const {password}=req.body
const {token}=req.params
console.log(password);

 const decoded = jwt.verify(
      token,
      process.env.SECRET_KEY
    );
   const existingUser =
      await user.findOne({
        Email: decoded.Email,
      });

    if (!existingUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

const hashedPassword=await bcrypt.hash(password,10)


existingUser.Password=hashedPassword
    existingUser.resetToken = null;
await existingUser.save()
    res.json({
      status: "Success",
      message: "Password updated successfully",
    });


} catch (error) {
        res.json({
      status: "ERROR",
      message:error.message ,
    });


}
}


module.exports = ResetPassword;