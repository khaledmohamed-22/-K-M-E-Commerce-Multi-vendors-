const jwt=require('jsonwebtoken')
require("dotenv").config({ path: "../utils/.env" });
const SECRET_KEY=process.env.SECRET_KEY
const REFRESH_TOKEN_SECRET=process.env.REFRESH_TOKEN_SECRET
module.exports=(payload)=>{
const AccessToken=jwt.sign(payload,SECRET_KEY,{expiresIn:'10m'})

const RefreshToken=jwt.sign(payload,REFRESH_TOKEN_SECRET,{expiresIn:'1d'})



return {AccessToken,RefreshToken}


}