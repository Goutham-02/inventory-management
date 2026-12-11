import pool from '../config/db.js';

export async function findUserByUsername(username) {
  const result = await pool.query(
    'SELECT id, username, password_hash, created_at FROM users WHERE username = $1',
    [username]
  );
  return result.rows[0] || null;
}

export async function findUserById(id) {
  const result = await pool.query(
    'SELECT id, username, created_at FROM users WHERE id = $1',
    [id]
  );
  return result.rows[0] || null;
}
