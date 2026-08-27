const user=require('../models/User.model')
const bcrypt=require('bcrypt')
require('dotenv').config({path:'../utils/.env'})
const httptextMessage=require('../utils/httpTextMessages')
const getAllusers=async(req,res)=>{
const UsersList= await user.find()

    if (UsersList.length === 0) {
        return {
            status: httptextMessage.FAIL,
            message: "There is no users found"
        };
    }

       return UsersList;

}


module.exports = {
    getAllusers
};