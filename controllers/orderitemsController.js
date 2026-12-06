const pool = require('../db');

const getOrderItems = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT id, order_id, product_id, quantity, price FROM order_items'
        );
        return res.status(200).json(result.rows);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const getOrderItemById = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT id, order_id, product_id, quantity, price
            FROM order_items WHERE id = $1`,
            [req.params.id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Order item not found' });
        }
        return res.status(200).json(result.rows[0]);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const validateOrderItem = ({ quantity, price }) => (
    quantity === undefined || price === undefined
        ? 'quantity and price are required'
        : null
);

const createOrderItem = async (req, res) => {
    try {
        const body = req.body || {};
        const validationError = validateOrderItem(body);
        if (validationError) {
            return res.status(400).json({ message: validationError });
        }

        const result = await pool.query(
            `INSERT INTO order_items (order_id, product_id, quantity, price)
            VALUES ($1, $2, $3, $4)
            RETURNING id, order_id, product_id, quantity, price`,
            [
                body.order_id === undefined ? null : body.order_id,
                body.product_id === undefined ? null : body.product_id,
                body.quantity,
                body.price
            ]
        );
        return res.status(201).json({
            message: 'Order item created successfully',
            orderItem: result.rows[0]
        });
    } catch (error) {
        const status = error.code === '23503' ? 409 : 500;
        return res.status(status).json({ message: error.message });
    }
};

const updateOrderItem = async (req, res) => {
    try {
        const body = req.body || {};
        const validationError = validateOrderItem(body);
        if (validationError) {
            return res.status(400).json({ message: validationError });
        }

        const result = await pool.query(
            `UPDATE order_items
            SET order_id = $1, product_id = $2, quantity = $3, price = $4
            WHERE id = $5
            RETURNING id, order_id, product_id, quantity, price`,
            [
                body.order_id === undefined ? null : body.order_id,
                body.product_id === undefined ? null : body.product_id,
                body.quantity,
                body.price,
                req.params.id
            ]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Order item not found' });
        }
        return res.status(200).json({
            message: 'Order item updated successfully',
            orderItem: result.rows[0]
        });
    } catch (error) {
        const status = error.code === '23503' ? 409 : 500;
        return res.status(status).json({ message: error.message });
    }
};

const deleteOrderItem = async (req, res) => {
    try {
        const result = await pool.query(
            'DELETE FROM order_items WHERE id = $1 RETURNING id',
            [req.params.id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Order item not found' });
        }
        return res.status(204).send();
    } catch (error) {
        const status = error.code === '23503' ? 409 : 500;
        return res.status(status).json({ message: error.message });
    }
};

module.exports = {
    getOrderItems,
    getOrderItemById,
    createOrderItem,
    updateOrderItem,
    deleteOrderItem
};
