
const productsService = require('../services/productsService');

// Get all products
const getProducts = async (req, res) => {
    try {
        const products = await productsService.getProducts();

        return res.status(200).json(products);
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// Get one product by ID
const getProductById = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await productsService.getProductById(id);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        return res.status(200).json(product);
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// Create a product
const createProduct = async (req, res) => {
    try {
        const body = req.body || {};

        const requiredFields = [
            'product_name',
            'description',
            'price',
            'stock_quantity',
            'category_id'
        ];

        if (requiredFields.some(field => body[field] === undefined)) {
            return res.status(400).json({
                message: `Required fields: ${requiredFields.join(', ')}`
            });
        }

        const product = await productsService.createProduct(body);

        return res.status(201).json({
            message: 'Product created successfully',
            product
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// Update a product
const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const body = req.body || {};

        const requiredFields = [
            'product_name',
            'description',
            'price',
            'stock_quantity',
            'category_id'
        ];

        if (requiredFields.some(field => body[field] === undefined)) {
            return res.status(400).json({
                message: `Required fields: ${requiredFields.join(', ')}`
            });
        }

        const product = await productsService.updateProduct(id, body);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        return res.status(200).json({
            message: 'Product updated successfully',
            product
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// Delete a product
const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await productsService.deleteProduct(id);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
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
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
