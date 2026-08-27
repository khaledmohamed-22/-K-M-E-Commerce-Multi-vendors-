const Coupon=require("../models/coupons.model");
const cart=require('../models/cart.model');
const Order=require('../models/Orders.model');
const applyCoupon=async(userId,couponCode)=>{
    try {
       
const coupon =await Coupon.findOne({
code: couponCode,
});
const Cart = await cart.findOne({ userId: userId });
console.log(Cart.totalPrice);

if (!coupon) {
    throw new Error("Coupon not found");
}
if (coupon == null || coupon === undefined) {
    throw new Error("there is no coupon code provided");
}
if (!coupon.isActive) {
    throw new Error("Coupon is not active");
}
if (coupon.usedCount >= coupon.maxUses) {
    throw new Error("Coupon has reached its maximum usage limit");
}
if (coupon.expiresAt < new Date()) {
    throw new Error("Coupon has expired");

}


if (Cart.totalPrice<coupon.minimumOrder ) {
    throw new Error("Cart total is less than the minimum order amount for this coupon");
}
if (coupon.discountType === "percentage") {
const discountAmount = (Cart.totalPrice * coupon.discountValue) / 100;
Cart.totalPrice -= discountAmount;
}
if (coupon.discountType === "fixed") {
const discountAmount = coupon.discountValue;
Cart.totalPrice -= discountAmount;
}
Cart.coupon = coupon.code;
Cart.save();
    } catch (error) {
        throw new Error("Error applying coupon:" + error.message);
    }

}

module.exports = {  

    applyCoupon
}