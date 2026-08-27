const user=require('../models/User.model')
require('dotenv').config({path:'../utils/.env'})

const trensporter=require('../middlewares/sendEmail');
const genrateToken = require('../utils/genrateToken');
const forgetPassword=async(req,res)=>{

const {Email}= req.body;
const existingUser=await user.findOne({Email})
    if (!existingUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }


const ResetToken=genrateToken({Email:Email}).AccessToken
existingUser.resetToken=ResetToken

    await existingUser.save();
   const Resetlink = `http://localhost:4000/ResetPassword/${ResetToken}`;
await trensporter.sendMail({
from:process.env.EMAIL,
to:Email,
subject:"reset your password",
html: `
<h2>Verify Email</h2>
<a href="${Resetlink}">
reset your password
</a>
`
  })

    res.json({
      status: "Success",
      message: "Reset link sent",
    });



}
module.exports=forgetPassword;