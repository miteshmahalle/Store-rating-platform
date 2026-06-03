const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const path = require('path');
const pool = require('./db');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

async function initDatabase() {
  const dbName = process.env.DB_NAME || 'store_rating_platform';

  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || ''
  });

  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\``);
  await connection.end();

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(60) NOT NULL,
      email VARCHAR(120) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      address VARCHAR(400) NOT NULL,
      role ENUM('admin', 'user', 'owner') NOT NULL DEFAULT 'user'
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS stores (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(60) NOT NULL,
      email VARCHAR(120) NOT NULL UNIQUE,
      address VARCHAR(400) NOT NULL,
      owner_id INT NOT NULL,
      FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS ratings (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      store_id INT NOT NULL,
      rating INT NOT NULL CHECK (rating BETWEEN 1 AND 5),
      UNIQUE KEY unique_user_store (user_id, store_id),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE
    )
  `);

  const [[count]] = await pool.query('SELECT COUNT(*) AS total FROM users');
  if (count.total > 0) return;

  const password = await bcrypt.hash('Password@123', 10);
  const [admin] = await pool.query(
    'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
    ['College Project Admin User', 'admin@store.com', password, 'Admin Block, Main College Road, Pune', 'admin']
  );
  const [normalUser] = await pool.query(
    'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
    ['Normal Student Customer One', 'user@store.com', password, 'Hostel Road, Near City Library, Pune', 'user']
  );
  const [owner] = await pool.query(
    'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
    ['Store Owner Account First', 'owner@store.com', password, 'Market Area, Shop Lane Number Five, Pune', 'owner']
  );
  const [secondUser] = await pool.query(
    'INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)',
    ['Another Normal Customer User', 'customer2@store.com', password, 'Civil Lines, Near Bus Stand, Pune', 'user']
  );

  const adminId = admin.insertId;
  if (!adminId) throw new Error('Admin seed failed.');

  const [storeOne] = await pool.query(
    'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
    ['Fresh Mart Grocery Store', 'freshmart@store.com', 'Shop 12, Main Market Road, Pune', owner.insertId]
  );
  const [storeTwo] = await pool.query(
    'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
    ['Campus Stationery Store', 'stationery@store.com', 'Opposite Engineering College Gate, Pune', owner.insertId]
  );
  const [storeThree] = await pool.query(
    'INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)',
    ['Daily Needs Super Store', 'dailyneeds@store.com', 'Ground Floor, City Center, Pune', owner.insertId]
  );

  await pool.query(
    'INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?), (?, ?, ?), (?, ?, ?), (?, ?, ?)',
    [
      normalUser.insertId, storeOne.insertId, 5,
      normalUser.insertId, storeTwo.insertId, 4,
      secondUser.insertId, storeOne.insertId, 3,
      secondUser.insertId, storeThree.insertId, 5
    ]
  );
}

module.exports = initDatabase;
