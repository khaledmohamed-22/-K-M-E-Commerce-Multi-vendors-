const nodemailer=require('nodemailer')

require("dotenv").config({ path: "../utils/.env" });
require("dotenv").config();
const gmail=process.env.EMAIL
const Password=process.env.PASSWORD

const transporter= nodemailer.createTransport({
    service:"Gmail",
    auth:{
        user:gmail,
        pass:Password
    }
})




module.exports = transporter;