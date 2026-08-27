const reviewsService = require("../services/reviews.service");

const addReview = async (req, res) => {
try {
    const reviewData = req.body;
await reviewsService.addReview(reviewData);
res.status(200).json({ message: "Review added successfully" });
} catch (error) {
    res.status(500).json({ message: "Error adding review", error: error.message });
}
}


const updateReview = async (req, res) => {
const { productId } = req.params;
const reviewData = req.body;
const updatedReview = await reviewsService.updateReview(productId, reviewData);
console.log(updatedReview);

if (updatedReview) {
    res.status(200).json({ message: "Review updated successfully", review: updatedReview });
} else {
    res.status(404).json({ message: "Review not found" });


}
}


const getReviewsByProductId = async (req, res) => {

const { productId } = req.params;
try {
    const reviewsList = await reviewsService.getReviewsByProductId(productId);
    res.status(200).json({ reviews: reviewsList });
} catch (error) {
    res.status(500).json({ message: "Error fetching reviews", error: error.message });


}
}
const removeReview = async (req, res) => {
const { productId, userId } = req.params;
try {
    await reviewsService.removeReview(productId, userId);
    res.status(200).json({ message: "Review removed successfully" });
} catch (error) {
    res.status(500).json({ message: "Error removing review", error: error.message });
}
}
module.exports = {
    addReview,
    updateReview,
    getReviewsByProductId,
    removeReview
}