const pool = require('../db');

const getCategories = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT id, category_name, description, created_at FROM categories'
        );
        return res.status(200).json(result.rows);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const getCategoryById = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT id, category_name, description, created_at
            FROM categories WHERE id = $1`,
            [req.params.id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Category not found' });
        }
        return res.status(200).json(result.rows[0]);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const createCategory = async (req, res) => {
    try {
        const { category_name, description } = req.body || {};
        if (category_name === undefined) {
            return res.status(400).json({ message: 'category_name is required' });
        }

        const result = await pool.query(
            `INSERT INTO categories (category_name, description)
            VALUES ($1, $2)
            RETURNING id, category_name, description, created_at`,
            [category_name, description === undefined ? null : description]
        );
        return res.status(201).json({
            message: 'Category created successfully',
            category: result.rows[0]
        });
    } catch (error) {
        const status = error.code === '23505' ? 409 : 500;
        return res.status(status).json({ message: error.message });
    }
};

const updateCategory = async (req, res) => {
    try {
        const { category_name, description } = req.body || {};
        if (category_name === undefined) {
            return res.status(400).json({ message: 'category_name is required' });
        }

        const result = await pool.query(
            `UPDATE categories
            SET category_name = $1, description = $2
            WHERE id = $3
            RETURNING id, category_name, description, created_at`,
            [category_name, description === undefined ? null : description, req.params.id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Category not found' });
        }
        return res.status(200).json({
            message: 'Category updated successfully',
            category: result.rows[0]
        });
    } catch (error) {
        const status = error.code === '23505' ? 409 : 500;
        return res.status(status).json({ message: error.message });
    }
};

const deleteCategory = async (req, res) => {
    try {
        const result = await pool.query(
            'DELETE FROM categories WHERE id = $1 RETURNING id',
            [req.params.id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Category not found' });
        }
        return res.status(204).send();
    } catch (error) {
        const status = error.code === '23503' ? 409 : 500;
        return res.status(status).json({ message: error.message });
    }
};

module.exports = {
    getCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
};
