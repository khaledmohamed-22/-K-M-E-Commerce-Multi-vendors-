const mongoose = require("mongoose");
const validator = require("validator");

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    unique: true,
  },

  Number: {
    type: Number,
  },

  Price: {
    type: Number,
  },

  Quantity: {
    type: Number,
  },

  description: {
    type: String,
  },

  vendor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "vendor",
  },
  Stock: {
    type: Number,
  },
  images: [
    {
      type: String,
      default: "uploads",
    },
  ],
});

const product = mongoose.model("product", ProductSchema);

module.exports = product;
