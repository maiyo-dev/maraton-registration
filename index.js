const express = require('express');
const pool = require('./config/db');

const app = express();
app.use(express.json());

// Import route modules
const athletesRoutes = require('./routes/athletes');
const racesRoutes = require('./routes/races');
const registrationsRoutes = require('./routes/registrations');

// Use routes
app.use('/athletes', athletesRoutes);
app.use('/races', racesRoutes);
app.use('/registrations', registrationsRoutes);

// Test server route
app.get('/', (req, res) => {
    res.send('Marathon Registration System API is running');
});

// Test DB connection immediately
pool.query('SELECT NOW()')
    .then(result => console.log('Connected to PostgreSQL at', result.rows[0].now))
    .catch(err => console.error('DB connection error:', err));

// Start server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});
