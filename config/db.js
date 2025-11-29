const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',                 // your Postgres username
    host: 'localhost',
    database: 'marathon_db',          // your database name
    password: '1234', // your postgres password
    port: 5432
});

pool.on('connect', () => {
    console.log('Connected to PostgreSQL database');
});

module.exports = pool;
