const express = require("express");
const app = express();
const router=express.Router()
const UserController=require('../controllers/User.controller')
const verfiyToken=require('../utils/verfiyToken')
const AllowedTo=require('../middlewares/AllowedTo')
const Roles=require('../middlewares/System.Roles')
const VendorController=require('../controllers/Vendor.controller')
router
.route('/setup')
.post(verfiyToken,AllowedTo(Roles.VENDOR),VendorController)


module.exports=router;