const multer = require("multer");

const errorHandler = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      status: "FAIL",
      message: err.message,
    });
  }

  if (err) {
    return res.status(400).json({
      status: "FAIL",
      message: "somthing went wrong",
    });
  }

  next();
};

module.exports = errorHandler;
