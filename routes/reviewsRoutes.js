const express = require('express');
const router = express.Router();

const reviewsController = require('../controllers/reviewsController');

// Get all reviews
router.get('/', reviewsController.getReviews);

// Get one review by ID
router.get('/:id', reviewsController.getReviewById);

// Create a review
router.post('/', reviewsController.createReview);

// Update a review
router.put('/:id', reviewsController.updateReview);

// Delete a review
router.delete('/:id', reviewsController.deleteReview);

module.exports = router;