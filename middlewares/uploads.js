const multer = require("multer");
const path = require("path");
const errorHandling = require("./ErrorHandling");
// storage configuration for multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, (this.filename = Date.now() + path.extname(file.originalname)));
  },
});

// file filter configuration for multer
const fileFilter =(req,file,cb,res)=>{
  const allowedFileTypes = ['image/jpeg', 'image/jpg', 'image/png'];
  if (allowedFileTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Invalid file type"), false);
  }
}
module.exports = multer({ storage: storage, fileFilter: fileFilter });
