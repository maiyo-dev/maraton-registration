const express = require('express');
const router = express.Router();
const pool = require('../config/db');

// Get all registrations
router.get('/', async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT r.registration_id, a.full_name, ra.race_name, r.registration_date, r.payment_status
            FROM registrations r
            JOIN athletes a ON r.athlete_id = a.athlete_id
            JOIN races ra ON r.race_id = ra.race_id
            ORDER BY r.registration_id
        `);
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Register an athlete for a race
router.post('/', async (req, res) => {
    try {
        const { athlete_id, race_id, payment_status } = req.body;
        const result = await pool.query(
            'INSERT INTO registrations (athlete_id, race_id, payment_status) VALUES ($1,$2,$3) RETURNING *',
            [athlete_id, race_id, payment_status || 'PENDING']
        );
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Update payment status
router.patch('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { payment_status } = req.body;
        const result = await pool.query(
            'UPDATE registrations SET payment_status=$1 WHERE registration_id=$2 RETURNING *',
            [payment_status, id]
        );
        if (result.rows.length === 0) return res.status(404).send('Registration not found');
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

// Delete registration
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            'DELETE FROM registrations WHERE registration_id=$1 RETURNING *',
            [id]
        );
        if (result.rows.length === 0) return res.status(404).send('Registration not found');
        res.send('Registration deleted successfully');
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
});

module.exports = router;
