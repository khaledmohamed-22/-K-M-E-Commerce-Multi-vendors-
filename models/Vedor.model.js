const mongoose = require("mongoose");
const validator = require("validator");

const VendorSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  brandName: {
    type: String,
       required: true
  },
  brandCategory: {
    type: String,
  },
  businessType: {
    type: String,
    enum: ["individual", "company"],
       required: true
  },
  logo: {
    type: String,
  },

  address: {
    country: String,
    city: String,
    street: String,
    postalCode: String,
  },
  socialLinks: {
    facebook: String,
    instagram: String,
    twitter: String,
    website: String,
  },

  status: {
    type: String,
    enum: ["pending", "approved", "suspended", "rejected"],
    default: "pending",
  },

  bankAccount: {
    accountName: String,
    accountNumber: String,
    iban: String,
    bankName: String,
  },
  walletBalance: {
    type: Number,
    default: 0,
  },
  shippingFee: {
    type: Number,
    default: 0,
  },
  totalSales: {
    type: Number,
    default: 0,
  },

  totalOrders: {
    type: Number,
    default: 0,
  },
description: {
   type: String,
   maxlength: 1000
},
  verificationDocuments: [
    {
      name: String,
      url: String,
    },
  ],

  profileCompleted: {
   type: Boolean,
   default: false
}


},
  { timestamps: true }
);

const vendor = mongoose.model("vendor", VendorSchema);

module.exports = vendor;
