const bcrypt = require('bcryptjs');
const pool = require('../config/db');
const {
  validateName,
  validateAddress,
  validateEmail,
  validatePassword,
  validateRole
} = require('../utils/validators');

async function dashboard(req, res) {
  try {
    const [[users]] = await pool.query('SELECT COUNT(*) AS totalUsers FROM users');
    const [[stores]] = await pool.query('SELECT COUNT(*) AS totalStores FROM stores');
    const [[ratings]] = await pool.query('SELECT COUNT(*) AS totalRatings FROM ratings');

    res.json({
      totalUsers: users.totalUsers,
      totalStores: stores.totalStores,
      totalRatings: ratings.totalRatings
    });
  } catch (error) {
    res.status(500).json({ message: 'Could not load dashboard.', error: error.message });
  }
}

async function addUser(req, res) {
  try {
    const { name, email, password, address, role } = req.body;

    if (!validateName(name)) return res.status(400).json({ message: 'Name must be 20 to 60 characters.' });
    if (!validateEmail(email)) return res.status(400).json({ message: 'Enter a valid email address.' });
    if (!validatePassword(password)) return res.status(400).json({ message: 'Password must be 8-16 characters with one uppercase and one special character.' });
    if (!validateAddress(address)) return res.status(400).json({ message: 'Address is required and must be less than 400 characters.' });
    if (!validateRole(role)) return res.status(400).json({ message: 'Role must be admin, user, or owner.' });

    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email.trim()]);
    if (existing.length) return res.status(409).json({ message: 'Email already exists.' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
      [name.trim(), email.trim(), hashedPassword, address.trim(), role]
    );

    res.status(201).json({ message: 'User added successfully.', id: result.insertId });
  } catch (error) {
    res.status(500).json({ message: 'Could not add user.', error: error.message });
  }
}

async function addStore(req, res) {
  try {
    const { name, email, address, owner_id } = req.body;

    if (!validateName(name)) return res.status(400).json({ message: 'Store name must be 20 to 60 characters.' });
    if (!validateEmail(email)) return res.status(400).json({ message: 'Enter a valid store email.' });
    if (!validateAddress(address)) return res.status(400).json({ message: 'Store address is required and must be less than 400 characters.' });
    if (!owner_id) return res.status(400).json({ message: 'Store owner is required.' });

    const [owners] = await pool.query('SELECT id FROM users WHERE id = ? AND role = "owner"', [owner_id]);
    if (!owners.length) return res.status(400).json({ message: 'Selected owner does not exist.' });

    const [existing] = await pool.query('SELECT id FROM stores WHERE email = ?', [email.trim()]);
    if (existing.length) return res.status(409).json({ message: 'Store email already exists.' });

    const [result] = await pool.query(
      'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
      [name.trim(), email.trim(), address.trim(), owner_id]
    );

    res.status(201).json({ message: 'Store added successfully.', id: result.insertId });
  } catch (error) {
    res.status(500).json({ message: 'Could not add store.', error: error.message });
  }
}

async function listStores(req, res) {
  try {
    const { name = '', email = '', address = '', sortBy = 'name', order = 'ASC' } = req.query;
    const allowedSort = ['name', 'email', 'address', 'averageRating'];
    const safeSort = allowedSort.includes(sortBy) ? sortBy : 'name';
    const safeOrder = order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    const query = `
      SELECT s.id, s.name, s.email, s.address, s.owner_id,
             COALESCE(ROUND(AVG(r.rating), 1), 0) AS averageRating
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      WHERE s.name LIKE ? AND s.email LIKE ? AND s.address LIKE ?
      GROUP BY s.id
      ORDER BY ${safeSort} ${safeOrder}
    `;

    const [stores] = await pool.query(query, [`%${name}%`, `%${email}%`, `%${address}%`]);
    res.json(stores);
  } catch (error) {
    res.status(500).json({ message: 'Could not load stores.', error: error.message });
  }
}

async function listUsers(req, res) {
  try {
    const { name = '', email = '', address = '', role = '', sortBy = 'name', order = 'ASC' } = req.query;
    const allowedSort = ['name', 'email', 'address', 'role'];
    const safeSort = allowedSort.includes(sortBy) ? sortBy : 'name';
    const safeOrder = order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    const [users] = await pool.query(
      `SELECT id, name, email, address, role
       FROM users
       WHERE name LIKE ? AND email LIKE ? AND address LIKE ? AND role LIKE ?
       ORDER BY ${safeSort} ${safeOrder}`,
      [`%${name}%`, `%${email}%`, `%${address}%`, `%${role}%`]
    );

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Could not load users.', error: error.message });
  }
}

async function userDetails(req, res) {
  try {
    const [rows] = await pool.query('SELECT id, name, email, address, role FROM users WHERE id = ?', [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'User not found.' });

    const user = rows[0];
    if (user.role === 'owner') {
      const [[rating]] = await pool.query(
        `SELECT COALESCE(ROUND(AVG(r.rating), 1), 0) AS averageRating
         FROM stores s
         LEFT JOIN ratings r ON s.id = r.store_id
         WHERE s.owner_id = ?`,
        [user.id]
      );
      user.averageRating = rating.averageRating;
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Could not load user details.', error: error.message });
  }
}

async function owners(req, res) {
  try {
    const [rows] = await pool.query('SELECT id, name, email FROM users WHERE role = "owner" ORDER BY name');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Could not load owners.', error: error.message });
  }
}

module.exports = { dashboard, addUser, addStore, listStores, listUsers, userDetails, owners };
