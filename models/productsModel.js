
const pool = require('../db');

// Get all products
const getProducts = async () => {
    const result = await pool.query(`
        SELECT
            products.id,
            products.product_name,
            products.description,
            products.price,
            products.stock_quantity,
            categories.category_name
        FROM products
        INNER JOIN categories
            ON products.category_id = categories.id
    `);

    return result.rows;
};

// Get one product by ID
const getProductById = async (id) => {
    const result = await pool.query(
        'SELECT * FROM products WHERE id = $1',
        [id]
    );

    return result.rows[0] || null;
};

// Create a product
const createProduct = async (productData) => {
    const {
        product_name,
        description,
        price,
        stock_quantity,
        category_id
    } = productData;

    const result = await pool.query(
        `INSERT INTO products (
            product_name,
            description,
            price,
            stock_quantity,
            category_id
        )
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *`,
        [product_name, description, price, stock_quantity, category_id]
    );

    return result.rows[0];
};

// Update a product
const updateProduct = async (id, productData) => {
    const {
        product_name,
        description,
        price,
        stock_quantity,
        category_id
    } = productData;

    const result = await pool.query(
        `UPDATE products
        SET product_name = $1,
            description = $2,
            price = $3,
            stock_quantity = $4,
            category_id = $5
        WHERE id = $6
        RETURNING *`,
        [product_name, description, price, stock_quantity, category_id, id]
    );

    return result.rows[0] || null;
};

// Delete a product
const deleteProduct = async (id) => {
    const result = await pool.query(
        'DELETE FROM products WHERE id = $1 RETURNING id',
        [id]
    );

    return result.rows[0] || null;
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
