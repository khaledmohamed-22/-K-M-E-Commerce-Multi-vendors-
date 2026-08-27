const user = require("../models/User.model");
const bcrypt=require('bcrypt')
const transporter=require('../middlewares/sendEmail')
const genrateToken=require('../utils/genrateToken')
require('dotenv').config({path:'../utils/.env'})
require("dotenv").config();

const email=process.env.EMAIL
const registerService = async (data) => {
  const User = await data;
  console.log("this is service", User);

  if (!User) {
    throw new Error(" enter valid data ");
  }
  const Email = User.Email;
  const ExsistingUser = await user.findOne({ Email: Email });

  console.log("the Exsisting Email:", ExsistingUser);

  if (ExsistingUser) {
    throw new Error(" User already Exsist");
  }
const hashedPassword= await bcrypt.hash(User.Password,10)
  const newUser = new user({
    Username: User.Username,
    Password: hashedPassword,
    Email: User.Email,
    Role: User.Role,
  });
 await newUser.save();

  const verificationToken=genrateToken({Username:User.Username,Email: User.Email}).AccessToken
console.log( "verificationToken:",verificationToken);
console.log("Email from dotenv:",email);
console.log("password from dotenv:",process.env.PASSWORD);


   const verificationLink = `http://localhost:4000/verify/${verificationToken}`;
 await transporter.sendMail({
from:process.env.EMAIL,
to:Email,
subject:"Verify Your Email",
html: `
<h2>Verify Email</h2>
<a href="${verificationLink}">
  Verify Account
</a>
`
  })
 return {
  message: "Verification email sent",
  newUser
};


  return newUser;
};







const loginService=async(data)=>{
const User =await data

const validateUser=await user.findOne({Email:User.Email})

if (!validateUser) {

 throw new Error("Email not found");
    
}
const ispassword=await bcrypt.compare(User.Password,validateUser.Password)
 if(!ispassword){
 throw new Error("invalid password");

}
if (validateUser) {

const token =genrateToken({Email:User.Email,Role:validateUser.Role}).AccessToken
const RefreshToken =genrateToken({Email:User.Email,role:User.role}).RefreshToken



return {token,User,RefreshToken}

  
}


}








module.exports = {
  registerService,
  loginService
};
