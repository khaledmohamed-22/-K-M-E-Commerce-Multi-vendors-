const UserService=require('../services/user.service')
const httptextMessage=require('../utils/httpTextMessages')

const GetAllUsers=async(req,res)=>{
    try {
const UsersList=await UserService.getAllusers()
console.log(UsersList);
        
res.json({status:httptextMessage.SUCCESS,Users:UsersList})

    } catch (error) {
        res.json({status:httptextMessage.ERROR,message:error.message})
    }





}

module.exports=GetAllUsers;


