
const reviewsModel = require('../models/reviewsModel');

// Get all reviews
const getReviews = async () => {
    return await reviewsModel.getReviews();
};

// Get one review by ID
const getReviewById = async (id) => {
    return await reviewsModel.getReviewById(id);
};

// Create a review
const createReview = async (reviewData) => {
    return await reviewsModel.createReview(reviewData);
};

// Update a review
const updateReview = async (id, reviewData) => {
    return await reviewsModel.updateReview(id, reviewData);
};

// Delete a review
const deleteReview = async (id) => {
    return await reviewsModel.deleteReview(id);
};

module.exports = {
    getReviews,
    getReviewById,
    createReview,
    updateReview,
    deleteReview
};
