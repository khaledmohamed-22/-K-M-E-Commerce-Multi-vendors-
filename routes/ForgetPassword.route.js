const express = require("express");
const app = express();
const authcontroller=require('../controllers/Auth.controller')
const router=express.Router()
const ResetPassword=require('../services/reset-password.service')
const ForgetPassword=require('../services/ForgetPassword.service')
router.post(
  "/forgot-password",
  ForgetPassword
);

router.post(
  "/ResetPassword/:token",
  ResetPassword
);

router.get(
  "/ResetPassword/:token",
  (req, res) => {
    res.send("Reset Password Page");
});
module.exports=router