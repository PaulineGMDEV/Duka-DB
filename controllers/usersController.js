const { promisify } = require('util');
const { randomBytes, scrypt: scryptCallback } = require('crypto');
const pool = require('../db');

const scrypt = promisify(scryptCallback);

const hashPassword = async (password) => {
    const salt = randomBytes(16).toString('hex');
    const passwordHash = await scrypt(password, salt, 64);
    return `scrypt$${salt}$${passwordHash.toString('hex')}`;
};

const getUsers = async (req, res) => {
    try {
        const result = await pool.query('SELECT id, name, email FROM users');
        return res.status(200).json(result.rows);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const getUserById = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT id, name, email FROM users WHERE id = $1',
            [req.params.id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }
        return res.status(200).json(result.rows[0]);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

const validateUser = ({ name, email, password }) => {
    if (name === undefined || email === undefined || password === undefined) {
        return 'name, email, and password are required';
    }
    if (typeof password !== 'string' || password.length === 0) {
        return 'Password must be a non-empty string';
    }
    return null;
};

const createUser = async (req, res) => {
    try {
        const body = req.body || {};
        const validationError = validateUser(body);
        if (validationError) {
            return res.status(400).json({ message: validationError });
        }

        const passwordHash = await hashPassword(body.password);
        const result = await pool.query(
            `INSERT INTO users (name, email, password)
            VALUES ($1, $2, $3)
            RETURNING id, name, email`,
            [body.name, body.email, passwordHash]
        );
        return res.status(201).json({
            message: 'User created successfully',
            user: result.rows[0]
        });
    } catch (error) {
        const status = error.code === '23505' ? 409 : 500;
        return res.status(status).json({ message: error.message });
    }
};

const updateUser = async (req, res) => {
    try {
        const body = req.body || {};
        const validationError = validateUser(body);
        if (validationError) {
            return res.status(400).json({ message: validationError });
        }

        const passwordHash = await hashPassword(body.password);
        const result = await pool.query(
            `UPDATE users
            SET name = $1, email = $2, password = $3
            WHERE id = $4
            RETURNING id, name, email`,
            [body.name, body.email, passwordHash, req.params.id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }
        return res.status(200).json({
            message: 'User updated successfully',
            user: result.rows[0]
        });
    } catch (error) {
        const status = error.code === '23505' ? 409 : 500;
        return res.status(status).json({ message: error.message });
    }
};

const deleteUser = async (req, res) => {
    try {
        const result = await pool.query(
            'DELETE FROM users WHERE id = $1 RETURNING id',
            [req.params.id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }
        return res.status(204).send();
    } catch (error) {
        const status = error.code === '23503' ? 409 : 500;
        return res.status(status).json({ message: error.message });
    }
};

module.exports = {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};
