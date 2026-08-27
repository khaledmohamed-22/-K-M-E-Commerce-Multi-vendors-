const cart = require("../models/cart.model");

module.exports = async (coupon, cartData, totalPrice) => {
  try {

    if (!coupon) {
      throw new Error("Coupon not found");
    }

    if (!coupon.isActive) {
      throw new Error("Coupon is not active");
    }

    if (coupon.usedCount >= coupon.maxUses) {
      throw new Error("Coupon has reached maximum usage");
    }

    if (coupon.expiresAt < new Date()) {
      throw new Error("Coupon has expired");
    }

    if (totalPrice < coupon.minimumOrder) {
      throw new Error(
        "Cart total is less than minimum order amount"
      );
    }


    let finalPrice = totalPrice;


    if (coupon.discountType === "percentage") {

      const discountAmount =
        (totalPrice * coupon.discountValue) / 100;

      finalPrice -= discountAmount;

    }


    if (coupon.discountType === "fixed") {

      finalPrice -= coupon.discountValue;

    }


    return {
      finalPrice,
      couponId: coupon._id
    };


  } catch (error) {
    throw new Error(error.message);
  }
};