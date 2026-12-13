
const pool = require('../db');

// Get all reviews
const getReviews = async () => {
    const result = await pool.query(`
        SELECT
            reviews.id,
            reviews.user_id,
            reviews.product_id,
            reviews.rating,
            reviews.comment,
            reviews.created_at
        FROM reviews
    `);

    return result.rows;
};

// Get one review by ID
const getReviewById = async (id) => {
    const result = await pool.query(
        'SELECT * FROM reviews WHERE id = $1',
        [id]
    );

    return result.rows[0] || null;
};

// Create a review
const createReview = async (reviewData) => {
    const { user_id, product_id, rating, comment } = reviewData;

    const result = await pool.query(
        `INSERT INTO reviews (user_id, product_id, rating, comment)
        VALUES ($1, $2, $3, $4)
        RETURNING *`,
        [user_id, product_id, rating, comment]
    );

    return result.rows[0];
};

// Update a review
const updateReview = async (id, reviewData) => {
    const { user_id, product_id, rating, comment } = reviewData;

    const result = await pool.query(
        `UPDATE reviews
        SET user_id = $1,
            product_id = $2,
            rating = $3,
            comment = $4
        WHERE id = $5
        RETURNING *`,
        [user_id, product_id, rating, comment, id]
    );

    return result.rows[0] || null;
};

// Delete a review
const deleteReview = async (id) => {
    const result = await pool.query(
        'DELETE FROM reviews WHERE id = $1 RETURNING id',
        [id]
    );

    return result.rows[0] || null;
};

module.exports = {
    getReviews,
    getReviewById,
    createReview,
    updateReview,
    deleteReview
};
