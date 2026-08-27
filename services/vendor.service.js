const vendor=require('../models/Vedor.model')
const httptextMessage=require('../utils/httpTextMessages')
require('dotenv').config({path:'../utils/.env'})

const ProfileSetup=async(vendorData)=>{
    try {
const newVendor= new vendor(vendorData);
        
if (!newVendor) {
  return {
status:httptextMessage.ERROR,
message:"invalid Data"

  }
}

await newVendor.save();

    return newVendor;


    } catch (error) {
   return{
status:httptextMessage.FAIL,
message:error.message


   }
    }




   
  

}
module.exports={
ProfileSetup


}
