const pool = require('../db');

/* Get products */
const getProducts = async (req, res) => {
    try {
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
                ON products.category_id = categories.id`);

        return res.status(200).json(result.rows);
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

/* Get one product by id */
const getProductsById = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'SELECT * FROM products WHERE id = $1',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        return res.status(200).json(result.rows[0]);
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

/* Create a new product */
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
        if (requiredFields.some((field) => body[field] === undefined)) {
            return res.status(400).json({
                message: `Required fields: ${requiredFields.join(', ')}`
            });
        }

        const {
            product_name,
            description,
            price,
            stock_quantity,
            category_id
        } = body;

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

        return res.status(201).json({
            message: 'Product created successfully',
            product: result.rows[0]
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

/* Update a product */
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
        if (requiredFields.some((field) => body[field] === undefined)) {
            return res.status(400).json({
                message: `Required fields: ${requiredFields.join(', ')}`
            });
        }

        const {
            product_name,
            description,
            price,
            stock_quantity,
            category_id
        } = body;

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

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        return res.status(200).json({
            message: 'Product updated successfully',
            product: result.rows[0]
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

/* Delete a product */
const deleteProduct = async (req, res) => {
    try {
        const result = await pool.query(
            'DELETE FROM products WHERE id = $1 RETURNING id',
            [req.params.id]
        );

        if (result.rows.length === 0) {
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
    getProductsById,
    createProduct,
    updateProduct,
    deleteProduct
};