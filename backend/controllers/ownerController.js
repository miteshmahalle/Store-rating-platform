const pool = require('../config/db');

async function dashboard(req, res) {
  try {
    const [stores] = await pool.query('SELECT id, name FROM stores WHERE owner_id = ?', [req.user.id]);
    const storeIds = stores.map((store) => store.id);

    if (!storeIds.length) {
      return res.json({ averageRating: 0, stores: [], ratedUsers: [] });
    }

    const [[average]] = await pool.query(
      `SELECT COALESCE(ROUND(AVG(rating), 1), 0) AS averageRating
       FROM ratings
       WHERE store_id IN (?)`,
      [storeIds]
    );

    const [ratedUsers] = await pool.query(
      `SELECT u.name AS userName, u.email AS userEmail, s.name AS storeName, r.rating
       FROM ratings r
       JOIN users u ON r.user_id = u.id
       JOIN stores s ON r.store_id = s.id
       WHERE r.store_id IN (?)
       ORDER BY r.id DESC`,
      [storeIds]
    );

    res.json({ averageRating: average.averageRating, stores, ratedUsers });
  } catch (error) {
    res.status(500).json({ message: 'Could not load owner dashboard.', error: error.message });
  }
}

module.exports = { dashboard };
