const { Pool } = require("pg"); // ✅ مهم برشة

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "helpdesk",
  password: "postgres",
  port: 5432,
});

pool.connect()
  .then(() => console.log("✅ PostgreSQL connected"))
  .catch(err => console.error("❌ DB error", err));

module.exports = pool;
