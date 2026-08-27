const jwt=require('jsonwebtoken')
require("dotenv").config({ path: "./utils/.env" });
const KEY=process.env.SECRET_KEY
const httpTextMessages=require('../utils/httpTextMessages')
const verfiyToken=(req,res,next)=>{
const autheader=req.headers['Authorization'] || req.headers['authorization'];
if (!autheader) {
 return  res.json({status:httpTextMessages.FAIL,message:"you not have a permission"})

}
const token=autheader.split(' ')[1]
try {

const decodedToken=jwt.verify(token,KEY)
const { iat, exp, ...currentUser } = decodedToken
console.log(currentUser);
req.currentUser=currentUser
next()
} catch (error) {
    res.status(401).json({status:httpTextMessages.ERROR,message:error.message})
}


}
module.exports=verfiyToken;