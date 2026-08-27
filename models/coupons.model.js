const mongoose = require("mongoose");

const couponSchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
  },

  discountType: {
    type: String,
    enum: ["percentage", "fixed"],
    required: true,
  },

  discountValue: {
    type: Number,
    required: true,
  },

  minimumOrder: {
    type: Number,
    default: 0,
  },

  expiresAt: {
    type: Date,
    required: true,
  },

  maxUses: {
    type: Number,
    default: 1,
  },

  usedCount: {
    type: Number,
    default: 0,
  },

  isActive: {
    type: Boolean,
    default: true,
  }
});

module.exports = mongoose.model("Coupon", couponSchema);