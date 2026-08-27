const express = require("express");
const app = express();
const router=express.Router()
const verfiyToken=require('../utils/verfiyToken')
const AllowedTo=require('../middlewares/AllowedTo')
const Roles=require('../middlewares/System.Roles')
const AdminApproval=require('../controllers/Admin.Approval.controller')


router.route('/approve/:id')
.patch(verfiyToken,AllowedTo(Roles.ADMIN),AdminApproval)


module.exports=router