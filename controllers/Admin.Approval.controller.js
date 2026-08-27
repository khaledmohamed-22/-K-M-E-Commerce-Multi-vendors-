
const httptextMessage=require('../utils/httpTextMessages')
require('dotenv').config({path:'../utils/.env'})
const vendor = require('../models/Vedor.model')

const ApproveVendor=async(req,res)=>{

    try {
        const id=req.params.id
   
const ApprovedVendor=await vendor.findById(id)
console.log(ApprovedVendor);

if (!ApprovedVendor) {
  return  res.status(404).json({status:httptextMessage.FAIL,message:"VENDOR NOT FOUND"})
}
if (ApprovedVendor.status=="approved") {
   return res.status(406).json({status:httptextMessage.ERROR,message:"VENDOR AREADY APPROVED"})

}
if (ApprovedVendor.status=="pending") {
    ApprovedVendor.status="approved"
   await ApprovedVendor.save()
    res.status(200).json({status:httptextMessage.SUCCESS,message:"Vendor approved successfully",data:ApprovedVendor})

}
    } catch (error) {
    res.json({status:httptextMessage.ERROR,message:error.message})
        
    }
    



}
module.exports=ApproveVendor;