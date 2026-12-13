
const express = require('express');
const router = express.Router();

const productsController = require('../controllers/productsController');

// GET all products
router.get('/', productsController.getProducts);

// GET one product
router.get('/:id', productsController.getProductById);

// CREATE a product
router.post('/', productsController.createProduct);

// UPDATE a product
router.put('/:id', productsController.updateProduct);

// DELETE a product
router.delete('/:id', productsController.deleteProduct);

module.exports = router;
