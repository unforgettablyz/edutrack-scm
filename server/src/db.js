// EduTrack - PostgreSQL connection (part of EDU-SRC v1.0)
// Settings come from the .env file in the repo root (see .env.example).
const { Pool, types } = require('pg');

// Return DATE columns as plain 'YYYY-MM-DD' text, so due dates are not
// shifted by the server's time zone.
types.setTypeParser(1082, (value) => value);

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME || 'edutrack',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
});

// All routes call db.query(sql, params). Tests can pass in a fake object
// with the same query() function instead of a real database.
function query(text, params) {
  return pool.query(text, params);
}

module.exports = { query, pool };
