const { Pool } = require("pg");

const useConnectionString = Boolean(process.env.DATABASE_URL);
const sslEnabled =
  process.env.DB_SSL === "true" ||
  (useConnectionString && process.env.DB_SSL !== "false");

const pool = new Pool(
  useConnectionString
    ? {
        connectionString: process.env.DATABASE_URL,
        ssl: sslEnabled ? { rejectUnauthorized: false } : undefined
      }
    : {
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        port: Number(process.env.DB_PORT) || 5432,
        ssl: sslEnabled ? { rejectUnauthorized: false } : undefined
      }
);

module.exports = pool;
