// This file sets up one shared connection pool to Postgres.
// Every route file (auth.js, tasks.js) imports `pool` from here to run queries.
const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

module.exports = pool;
