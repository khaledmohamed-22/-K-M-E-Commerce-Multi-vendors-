const httpTextMessages = require("../utils/httpTextMessages");
const User = require("../models/User.model");
const Order = require("../models/Orders.model");

module.exports = (...roles) => {
  return async (req, res, next) => {
    try {
      const user = await User.findOne({
        Email: req.currentUser.Email,
      });

      console.log("current user:", user);

      if (!user) {
        return res.status(404).json({
          status: httpTextMessages.FAIL,
          message: "User not found",
        });
      }

      // Admin or allowed role
      if (roles.includes(req.currentUser.Role)) {
        return next();
      }

      // Get the order
      const order = await Order.findById(req.params.Id);

      console.log("order:", order);

      if (!order) {
        return res.status(404).json({
          status: httpTextMessages.FAIL,
          message: "Order not found",
        });
      }

      // Check if the user owns the order
      if (order.user.toString() === user._id.toString()) {
        return next();
      }

      // User is not Admin and doesn't own the order
      return res.status(403).json({
        status: httpTextMessages.FAIL,
        message: "You are not allowed to access this order",
      });
    } catch (error) {
      return res.status(500).json({
        status: httpTextMessages.FAIL,
        message: error.message,
      });
    }
  };
};
