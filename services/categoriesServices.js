
const categoriesModel = require('../models/categoriesModel');

// Get all categories
const getCategories = async () => {
    return await categoriesModel.getCategories();
};

// Get one category by ID
const getCategoryById = async (id) => {
    return await categoriesModel.getCategoryById(id);
};

// Create a category
const createCategory = async (categoryData) => {
    return await categoriesModel.createCategory(categoryData);
};

// Update a category
const updateCategory = async (id, categoryData) => {
    return await categoriesModel.updateCategory(id, categoryData);
};

// Delete a category
const deleteCategory = async (id) => {
    return await categoriesModel.deleteCategory(id);
};

module.exports = {
    getCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
};
