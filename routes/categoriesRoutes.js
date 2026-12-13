
const express = require('express');
const router = express.Router();

const categoriesController = require('../controllers/categoriesController');

// GET all categories
router.get('/', categoriesController.getCategories);

// GET one category
router.get('/:id', categoriesController.getCategoryById);

// CREATE a category
router.post('/', categoriesController.createCategory);

// UPDATE a category
router.put('/:id', categoriesController.updateCategory);

// DELETE a category
router.delete('/:id', categoriesController.deleteCategory);

module.exports = router;
