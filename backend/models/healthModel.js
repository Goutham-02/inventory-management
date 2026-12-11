import pool from '../config/db.js';

export async function getDatabaseTime() {
  const result = await pool.query('SELECT NOW() AS now');
  return result.rows[0].now;
}
