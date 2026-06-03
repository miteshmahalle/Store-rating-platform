const pool = require('../config/db');
const { validateRating } = require('../utils/validators');

async function stores(req, res) {
  try {
    const { name = '', address = '' } = req.query;
    const [rows] = await pool.query(
      `SELECT s.id, s.name, s.address,
              COALESCE(ROUND(AVG(r.rating), 1), 0) AS overallRating,
              MAX(CASE WHEN r.user_id = ? THEN r.rating END) AS myRating
       FROM stores s
       LEFT JOIN ratings r ON s.id = r.store_id
       WHERE s.name LIKE ? AND s.address LIKE ?
       GROUP BY s.id
       ORDER BY s.name ASC`,
      [req.user.id, `%${name}%`, `%${address}%`]
    );

    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Could not load stores.', error: error.message });
  }
}

async function submitRating(req, res) {
  try {
    const { storeId, rating } = req.body;
    if (!storeId || !validateRating(rating)) {
      return res.status(400).json({ message: 'Store and rating from 1 to 5 are required.' });
    }

    const [stores] = await pool.query('SELECT id FROM stores WHERE id = ?', [storeId]);
    if (!stores.length) return res.status(404).json({ message: 'Store not found.' });

    const [existing] = await pool.query(
      'SELECT id FROM ratings WHERE user_id = ? AND store_id = ?',
      [req.user.id, storeId]
    );

    if (existing.length) {
      await pool.query('UPDATE ratings SET rating = ? WHERE user_id = ? AND store_id = ?', [rating, req.user.id, storeId]);
      return res.json({ message: 'Rating updated successfully.' });
    }

    await pool.query('INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)', [req.user.id, storeId, rating]);
    res.status(201).json({ message: 'Rating submitted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Could not save rating.', error: error.message });
  }
}

module.exports = { stores, submitRating };
