const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const {
  validateName,
  validateAddress,
  validateEmail,
  validatePassword
} = require('../utils/validators');

function createToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role, name: user.name },
    process.env.JWT_SECRET || 'college_project_secret_key',
    { expiresIn: '1d' }
  );
}

async function register(req, res) {
  try {
    const { name, email, password, address } = req.body;

    if (!validateName(name)) return res.status(400).json({ message: 'Name must be 20 to 60 characters.' });
    if (!validateEmail(email)) return res.status(400).json({ message: 'Enter a valid email address.' });
    if (!validatePassword(password)) return res.status(400).json({ message: 'Password must be 8-16 characters with one uppercase and one special character.' });
    if (!validateAddress(address)) return res.status(400).json({ message: 'Address is required and must be less than 400 characters.' });

    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length) return res.status(409).json({ message: 'Email already registered.' });

    const hashedPassword = await bcrypt.hash(password, 10);
    await pool.query(
      'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
      [name.trim(), email.trim(), hashedPassword, address.trim(), 'user']
    );

    res.status(201).json({ message: 'Registration successful. Please login.' });
  } catch (error) {
    res.status(500).json({ message: 'Registration failed.', error: error.message });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!validateEmail(email) || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email.trim()]);
    if (!rows.length) return res.status(401).json({ message: 'Invalid email or password.' });

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid email or password.' });

    const token = createToken(user);
    res.json({
      message: 'Login successful.',
      token,
      user: { id: user.id, name: user.name, email: user.email, address: user.address, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ message: 'Login failed.', error: error.message });
  }
}

async function changePassword(req, res) {
  try {
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !validatePassword(newPassword)) {
      return res.status(400).json({ message: 'Enter old password and a valid new password.' });
    }

    const [rows] = await pool.query('SELECT password FROM users WHERE id = ?', [req.user.id]);
    if (!rows.length) return res.status(404).json({ message: 'User not found.' });

    const isMatch = await bcrypt.compare(oldPassword, rows[0].password);
    if (!isMatch) return res.status(401).json({ message: 'Old password is incorrect.' });

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await pool.query('UPDATE users SET password = ? WHERE id = ?', [hashedPassword, req.user.id]);
    res.json({ message: 'Password changed successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Password change failed.', error: error.message });
  }
}

module.exports = { register, login, changePassword };
