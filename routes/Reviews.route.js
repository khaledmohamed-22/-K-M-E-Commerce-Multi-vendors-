const express = require("express");
const router = express.Router();
const reviewsController = require("../controllers/reviews.controller");
const verfiyToken=require('../utils/verfiyToken')
const AllowedTo=require('../middlewares/AllowedTo')
const Roles=require('../middlewares/System.Roles')

router
.route("/add")
.post(reviewsController.addReview);

router.route("/update/:productId")
.put(reviewsController.updateReview);


router.route("/:productId")
.get(verfiyToken,AllowedTo(Roles.ADMIN),reviewsController.getReviewsByProductId);



router.route("/remove/:productId/:userId")
.delete(reviewsController.removeReview);

module.exports = router;