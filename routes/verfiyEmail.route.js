const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User.model");
const httpTextMessages = require("../utils/httpTextMessages");

require("dotenv").config();

router.get("/verify/:token", async (req, res) => {
  try {
    const decoded = jwt.verify(
      req.params.token,
      process.env.SECRET_KEY
    );

    console.log("decoded:", decoded);

    const user = await User.findOne({
      Email: decoded.Email,
    });

    if (!user) {
      return res.status(404).json({
        status: httpTextMessages.FAIL,
        message: "User not found",
      });
    }

    user.isVerified = true;

    await user.save();

    res.json({
      status: httpTextMessages.SUCCESS,
      message: "Email verified successfully",
    });

  } catch (error) {
    res.status(400).json({
      status: httpTextMessages.ERROR,
      message: error.message,
    });
  }
});

module.exports = router;