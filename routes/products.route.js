const express = require("express");
const router = express.Router();
const productController = require("../controllers/products.controller");
const upload = require("../middlewares/uploads");
const RedisStart=require("../middlewares/Redis").redisStart;



router.route("/").get(RedisStart,productController.getAllProducts);

router.route("/getproductById/:id").get(productController.getProductById);
router
  .route("/createproduct")
  .post(upload.array("images", 10), productController.createProduct);
router.route("/updateproduct/:id").put(productController.updateProduct);

router.route("/deleteproduct/:id").delete(productController.deleteProduct);

module.exports = router;
