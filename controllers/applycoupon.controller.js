const applyCouponService =require('../services/applycoupon.service');
const applyCoupon = async (req, res) => {

    try {
        const { userId, couponCode } = req.body;
        console.log(userId,couponCode);
        
        await applyCouponService.applyCoupon(userId, couponCode);
        res.status(200).json({ message: "Coupon applied successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error applying coupon", error: error.message });
    }
}

module.exports={
    applyCoupon
}