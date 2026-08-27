const reviews = require("../models/reviews.model");

const addReview = async (reviewData) => {
   
    
  try {
    if (!reviewData.userId || !reviewData.productId || !reviewData.rating) {
      throw new Error("Missing required fields");
    }
    const { userId, productId, rating, comment } = reviewData;

    const newReview = new reviews({
      userId: userId,
      productId: productId,
      rating: rating,
      comment: comment,
    });
    await newReview.save();
  } catch (error) {
    throw new Error(error.message);
  }
};
const updateReview = async (productId, reviewData) => {
  const { userId, rating, comment } = reviewData;

//   console.log(userId, rating, comment,productId
//   );
  
  try {
    const existingReview = await reviews.findOne({
      productId: productId,
      userId: userId,
    });

   
    if (!existingReview) {
      throw new Error("Review not found");
    }
  
    existingReview.rating = rating;
    existingReview.comment = comment;
    await existingReview.save();
return existingReview;

  } catch (error) {
    throw new Error(error.message);
  }

};


const getReviewsByProductId = async (productId) => {
if (!productId) {
    throw new Error("Product ID is required");
  }
const reviewsList = await reviews.find({ productId: productId });

if (!reviewsList || reviewsList.length === 0) {
    throw new Error("No reviews found for this product");
  }
return reviewsList;

}


const removeReview = async (productId, userId) => {
const removeedreview = await reviews.findOneAndDelete({ productId: productId, userId: userId });
if (!removeedreview) {
    throw new Error("Review not found");
  }




}

module.exports = {
  addReview,
  updateReview,
    getReviewsByProductId,
    removeReview
};
