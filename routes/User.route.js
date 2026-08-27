const express = require("express");
const app = express();
const router=express.Router()
const UserController=require('../controllers/User.controller')
const verfiyToken=require('../utils/verfiyToken')
const AllowedTo=require('../middlewares/AllowedTo')
const Roles=require('../middlewares/System.Roles')
router
.route('/userslist')
.get(verfiyToken,AllowedTo(Roles.ADMIN),UserController)


module.exports=router;