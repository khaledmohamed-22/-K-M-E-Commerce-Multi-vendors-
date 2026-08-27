const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

   items: [
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "product",
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
  },
],

    shippingAddress: {
      city: String,
      street: String,
      phone: String,
    },

    paymentMethod: {
      type: String,
      enum: ["Cash", "Card"],
    },

    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Failed"],
      default: "Pending",
    },

    orderStatus: {
      type: String,
      enum: [
        "Pending",
        "Confirmed",
        "Processing",
        "Shipped",
        "Delivered",
        "Cancelled",
      ],
      default: "Pending",
    },

    totalPrice: Number,

    coupon: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Coupon",
    },
      token:{ type: String },
  },




  { timestamps: true },
);
module.exports = mongoose.model("Order", orderSchema);