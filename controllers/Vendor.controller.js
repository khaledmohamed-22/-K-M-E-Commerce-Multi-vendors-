
const httptextMessage=require('../utils/httpTextMessages')
require('dotenv').config({path:'../utils/.env'})
const VendorService=require('../services/vendor.service')
VendorSetup=async(req,res)=>{
try {
    const Vendorprofile=await VendorService.ProfileSetup(req.body)
console.log("vendor profile",Vendorprofile);

if (Vendorprofile) {
    res.status(409).json({status:httptextMessage.ERROR,Message:"the Vendor already Exists"})
}

return  res.status(201).json({status:httptextMessage.SUCCESS,Message:"Your Data Arrived to us and be Reviewed Please Wait the Approval Message"
    ,      data: Vendorprofile,

})



} catch (error) {
   return  res.status(500).json({status:httptextMessage.ERROR,Message:error.message})
    
}






}
module.exports=VendorSetup;