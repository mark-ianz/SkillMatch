import mysql from "mysql2/promise"

const isLocal = ["localhost", "127.0.0.1"].includes(process.env.DB_HOST || "localhost");

// The tables live in db/schema.sql. Load them with: npm run db:setup
export const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 3306,
  connectionLimit: 5, // each copy of the site on Vercel has its own pool
  // The free database hangs up on connections that are quiet for about 5 minutes, so let go of them first.
  maxIdle: 1,
  idleTimeout: 60_000,
  ...(!isLocal && { ssl: { minVersion: "TLSv1.2", rejectUnauthorized: true } }),
  waitForConnections: true,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
  // Performance optimizations
  typeCast: true, // Enable type casting for better performance
  supportBigNumbers: true,
  bigNumberStrings: false,
  dateStrings: false,
  connectTimeout: 10000, // 10 second connection timeout
  timezone: 'Z', // Use UTC to avoid timezone conversions
});
