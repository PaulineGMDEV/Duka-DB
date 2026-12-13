const reviewsService = require('../services/reviewsService');

// Get all reviews
const getReviews = async (req, res) => {
    try {
        const reviews = await reviewsService.getReviews();
        res.status(200).json(reviews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get one review
const getReviewById = async (req, res) => {
    try {
        const review = await reviewsService.getReviewById(req.params.id);

        if (!review) {
            return res.status(404).json({ message: 'Review not found' });
        }

        res.status(200).json(review);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a review
const createReview = async (req, res) => {
    try {
        const { user_id, product_id, rating, comment } = req.body;

        if (!user_id || !product_id || !rating) {
            return res.status(400).json({
                message: 'User ID, product ID and rating are required'
            });
        }

        if (rating < 1 || rating > 5) {
            return res.status(400).json({
                message: 'Rating must be between 1 and 5'
            });
        }

        const newReview = await reviewsService.createReview({
            user_id,
            product_id,
            rating,
            comment
        });

        res.status(201).json(newReview);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update a review
const updateReview = async (req, res) => {
    try {
        const { user_id, product_id, rating, comment } = req.body;

        if (!user_id || !product_id || !rating) {
            return res.status(400).json({
                message: 'User ID, product ID and rating are required'
            });
        }

        if (rating < 1 || rating > 5) {
            return res.status(400).json({
                message: 'Rating must be between 1 and 5'
            });
        }

        const updatedReview = await reviewsService.updateReview(
            req.params.id,
            { user_id, product_id, rating, comment }
        );

        if (!updatedReview) {
            return res.status(404).json({ message: 'Review not found' });
        }

        res.status(200).json(updatedReview);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete a review
const deleteReview = async (req, res) => {
    try {
        const deletedReview = await reviewsService.deleteReview(req.params.id);

        if (!deletedReview) {
            return res.status(404).json({ message: 'Review not found' });
        }

        res.status(200).json({ message: 'Review deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getReviews,
    getReviewById,
    createReview,
    updateReview,
    deleteReview
};