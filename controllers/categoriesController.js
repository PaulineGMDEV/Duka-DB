
const categoriesService = require('../services/categoriesService');

// Get all categories
const getCategories = async (req, res) => {
    try {
        const categories = await categoriesService.getCategories();

        return res.status(200).json(categories);
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// Get one category by ID
const getCategoryById = async (req, res) => {
    try {
        const { id } = req.params;

        const category = await categoriesService.getCategoryById(id);

        if (!category) {
            return res.status(404).json({
                message: 'Category not found'
            });
        }

        return res.status(200).json(category);
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// Create a category
const createCategory = async (req, res) => {
    try {
        const { category_name, description } = req.body || {};

        if (category_name === undefined) {
            return res.status(400).json({
                message: 'category_name is required'
            });
        }

        const category = await categoriesService.createCategory({
            category_name,
            description
        });

        return res.status(201).json({
            message: 'Category created successfully',
            category
        });
    } catch (error) {
        const status = error.code === '23505' ? 409 : 500;

        return res.status(status).json({
            message: error.message
        });
    }
};

// Update a category
const updateCategory = async (req, res) => {
    try {
        const { category_name, description } = req.body || {};

        if (category_name === undefined) {
            return res.status(400).json({
                message: 'category_name is required'
            });
        }

        const { id } = req.params;

        const category = await categoriesService.updateCategory(id, {
            category_name,
            description
        });

        if (!category) {
            return res.status(404).json({
                message: 'Category not found'
            });
        }

        return res.status(200).json({
            message: 'Category updated successfully',
            category
        });
    } catch (error) {
        const status = error.code === '23505' ? 409 : 500;

        return res.status(status).json({
            message: error.message
        });
    }
};

// Delete a category
const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;

        const category = await categoriesService.deleteCategory(id);

        if (!category) {
            return res.status(404).json({
                message: 'Category not found'
            });
        }

        return res.status(204).send();
    } catch (error) {
        const status = error.code === '23503' ? 409 : 500;

        return res.status(status).json({
            message: error.message
        });
    }
};

module.exports = {
    getCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
};
