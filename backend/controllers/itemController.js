import { createItem, findAllItems } from '../models/itemModel.js';

export async function listItems(req, res, next) {
  try {
    const items = await findAllItems();
    res.status(200).json({ items });
  } catch (err) {
    next(err);
  }
}

export async function addItem(req, res, next) {
  try {
    const { name, sku, quantity = 0 } = req.body;
    if (!name || !sku) {
      return res.status(400).json({ error: 'name and sku are required' });
    }

    const item = await createItem({ name, sku, quantity });
    res.status(201).json({ item });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ error: 'An item with this SKU already exists' });
    }
    next(err);
  }
}
