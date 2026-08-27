const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    
    items: [
      {
        productId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "product",
},
        Quantity: {
          type: Number,
          default: 1,
          min: 1,
          max: 99,
        },

        Price: {
          type: Number,
          required: true,
        },
        selected: {
          type: Boolean,
          default: true,
        },
       
      },
    ],
     
    totalPrice: {
      type: Number,
      default: 0,
    },

    coupon: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Cart", cartSchema);