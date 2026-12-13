
const pool = require('../db');

// Get all categories
const getCategories = async () => {
    const result = await pool.query(
        'SELECT id, category_name, description, created_at FROM categories'
    );

    return result.rows;
};

// Get one category by ID
const getCategoryById = async (id) => {
    const result = await pool.query(
        `SELECT id, category_name, description, created_at
        FROM categories WHERE id = $1`,
        [id]
    );

    return result.rows[0] || null;
};

// Create a category
const createCategory = async (categoryData) => {
    const { category_name, description } = categoryData;

    const result = await pool.query(
        `INSERT INTO categories (category_name, description)
        VALUES ($1, $2)
        RETURNING id, category_name, description, created_at`,
        [category_name, description === undefined ? null : description]
    );

    return result.rows[0];
};

// Update a category
const updateCategory = async (id, categoryData) => {
    const { category_name, description } = categoryData;

    const result = await pool.query(
        `UPDATE categories
        SET category_name = $1, description = $2
        WHERE id = $3
        RETURNING id, category_name, description, created_at`,
        [category_name, description === undefined ? null : description, id]
    );

    return result.rows[0] || null;
};

// Delete a category
const deleteCategory = async (id) => {
    const result = await pool.query(
        'DELETE FROM categories WHERE id = $1 RETURNING id',
        [id]
    );

    return result.rows[0] || null;
};

module.exports = {
    getCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
};
