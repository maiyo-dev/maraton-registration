const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// Get all athletes
router.get('/', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM athletes ORDER BY athlete_id');
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Get athlete by ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM athletes WHERE athlete_id = $1', [id]);
        if (result.rows.length === 0) return res.status(404).send('Athlete not found');
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Add new athlete
router.post('/', async (req, res) => {
    try {
        const { full_name, gender, age, county, phone, email } = req.body;
        const result = await pool.query(
            'INSERT INTO athletes (full_name, gender, age, county, phone, email) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *',
            [full_name, gender, age, county, phone, email]
        );
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
