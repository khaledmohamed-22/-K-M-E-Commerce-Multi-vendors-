const express = require("express");
const app = express();
const authcontroller=require('../controllers/Auth.controller')
const router=express.Router()
const sendEmail=require('../middlewares/sendEmail')
const ForgetPassword=require('../services/ForgetPassword.service')
router
.route('/Register')
.post(authcontroller.Register)


router
.route('/Login')
.post(authcontroller.Login)





module.exports=router;