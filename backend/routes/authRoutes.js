
const express = require('express');
const bcrypt = require('bcryptjs');
const pool = require('../config/db');

const router = express.Router();

// Customer Registration
router.post('/register', async (req, res) => {
    try {
        const { full_name, email, phone, password } = req.body;

        // Check required fields
        if (!full_name || !email || !password) {
            return res.status(400).json({
                message: 'Name, email and password are required'
            });
        }

        // Check whether email already exists
        const existingCustomer = await pool.query(
            'SELECT id FROM customers WHERE email = $1',
            [email.trim().toLowerCase()]
        );

        if (existingCustomer.rows.length > 0) {
            return res.status(409).json({
                message: 'Email is already registered'
            });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Save customer in database
        const newCustomer = await pool.query(
            `INSERT INTO customers
            (full_name, email, phone, password)
            VALUES ($1, $2, $3, $4)
            RETURNING id, full_name, email, phone, created_at`,
            [
                full_name.trim(),
                email.trim().toLowerCase(),
                phone || null,
                hashedPassword
            ]
        );

        res.status(201).json({
            message: 'Customer registered successfully!',
            customer: newCustomer.rows[0]
        });

    } catch (error) {
        console.error('Registration error:', error.message);

        res.status(500).json({
            message: 'Something went wrong during registration'
        });
    }
});

module.exports = router;
