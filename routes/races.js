const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// Get all races
router.get('/', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM races ORDER BY race_id');
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Add new race
router.post('/', async (req, res) => {
    try {
        const { race_name, location, race_date, distance_km, category } = req.body;
        const result = await pool.query(
            'INSERT INTO races (race_name, location, race_date, distance_km, category) VALUES ($1,$2,$3,$4,$5) RETURNING *',
            [race_name, location, race_date, distance_km, category]
        );
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
