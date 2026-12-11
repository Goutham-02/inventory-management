import pool from '../config/db.js';

export async function findAllItems() {
  const result = await pool.query(
    'SELECT id, name, sku, quantity, created_at, updated_at FROM inventory_items ORDER BY id DESC'
  );
  return result.rows;
}

export async function createItem({ name, sku, quantity = 0 }) {
  const result = await pool.query(
    `INSERT INTO inventory_items (name, sku, quantity)
     VALUES ($1, $2, $3)
     RETURNING id, name, sku, quantity, created_at, updated_at`,
    [name, sku, Number(quantity)]
  );
  return result.rows[0];
}
