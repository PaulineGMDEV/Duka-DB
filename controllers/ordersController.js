const pool = require('../db');

const getOrders = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT id, user_id, order_date, total_amount, status FROM orders'
        );
        return res.status(200).json(result.rows);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const getOrderById = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT id, user_id, order_date, total_amount, status
            FROM orders WHERE id = $1`,
            [req.params.id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Order not found' });
        }
        return res.status(200).json(result.rows[0]);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const validateOrder = ({ total_amount }) => (
    total_amount === undefined
        ? 'total_amount is required'
        : null
);

const createOrder = async (req, res) => {
    try {
        const body = req.body || {};
        const validationError = validateOrder(body);
        if (validationError) {
            return res.status(400).json({ message: validationError });
        }

        const result = await pool.query(
            `INSERT INTO orders (user_id, order_date, total_amount, status)
            VALUES ($1, $2, $3, $4)
            RETURNING id, user_id, order_date, total_amount, status`,
            [
                body.user_id === undefined ? null : body.user_id,
                body.order_date === undefined ? null : body.order_date,
                body.total_amount,
                body.status === undefined ? null : body.status
            ]
        );
        return res.status(201).json({
            message: 'Order created successfully',
            order: result.rows[0]
        });
    } catch (error) {
        const status = error.code === '23503' ? 409 : 500;
        return res.status(status).json({ message: error.message });
    }
};

const updateOrder = async (req, res) => {
    try {
        const body = req.body || {};
        const validationError = validateOrder(body);
        if (validationError) {
            return res.status(400).json({ message: validationError });
        }

        const result = await pool.query(
            `UPDATE orders
            SET user_id = $1, order_date = $2, total_amount = $3, status = $4
            WHERE id = $5
            RETURNING id, user_id, order_date, total_amount, status`,
            [
                body.user_id === undefined ? null : body.user_id,
                body.order_date === undefined ? null : body.order_date,
                body.total_amount,
                body.status === undefined ? null : body.status,
                req.params.id
            ]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Order not found' });
        }
        return res.status(200).json({
            message: 'Order updated successfully',
            order: result.rows[0]
        });
    } catch (error) {
        const status = error.code === '23503' ? 409 : 500;
        return res.status(status).json({ message: error.message });
    }
};

const deleteOrder = async (req, res) => {
    try {
        const result = await pool.query(
            'DELETE FROM orders WHERE id = $1 RETURNING id',
            [req.params.id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Order not found' });
        }
        return res.status(204).send();
    } catch (error) {
        const status = error.code === '23503' ? 409 : 500;
        return res.status(status).json({ message: error.message });
    }
};

module.exports = {
    getOrders,
    getOrderById,
    createOrder,
    updateOrder,
    deleteOrder
};
