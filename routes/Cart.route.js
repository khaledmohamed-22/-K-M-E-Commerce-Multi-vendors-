const express = require("express");
const router = express.Router();
const cartController = require("../controllers/cart.controller");
const allowedTo = require("../middlewares/AllowedTo");
const SystemRoles = require("../middlewares/System.Roles");
const applyCouponController = require("../controllers/applycoupon.controller");
router
.route ("/add")
.post(cartController.addToCart)

router
.route("/update")
.put(cartController.updateCart)

router
.route("/:userId")
.get(cartController.getCartByUserId)

router.route("/remove/:userId/:productId")
.delete(cartController.RemoveFromCart)


router.route("/apply-coupon").post(applyCouponController.applyCoupon)



module.exports = router;