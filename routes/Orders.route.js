const express=require("express")
const router=express.Router()
const OrdersController=require("../controllers/Orders.controller")
const verfiyToken=require("../utils/verfiyToken")
const Roles=require("../middlewares/System.Roles")
const AllowedTo=require("../middlewares/AllowedTo")
router
.route("/")
.get(verfiyToken,AllowedTo(Roles.ADMIN),OrdersController.ShowAllOrders)
router
.route("/CreateOrder")
.post(OrdersController.CreateOrder)

router
.route("/order/:Id")
.get(verfiyToken,AllowedTo(Roles.ADMIN),OrdersController.getOrderById)

router
.route("/order/:Id/UpdateStatus")
.patch(verfiyToken,AllowedTo(Roles.ADMIN),OrdersController.UpdateOrderStatus)

router
.route("/order/:Id/Cancel")
.patch(verfiyToken,AllowedTo(Roles.ADMIN),OrdersController.CancelOrder)

module.exports=router