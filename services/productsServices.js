
const productsModel = require('../models/productsModel');

// Get all products
const getProducts = async () => {
    return await productsModel.getProducts();
};

// Get one product by ID
const getProductById = async (id) => {
    return await productsModel.getProductById(id);
};

// Create a product
const createProduct = async (productData) => {
    return await productsModel.createProduct(productData);
};

// Update a product
const updateProduct = async (id, productData) => {
    return await productsModel.updateProduct(id, productData);
};

// Delete a product
const deleteProduct = async (id) => {
    return await productsModel.deleteProduct(id);
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
