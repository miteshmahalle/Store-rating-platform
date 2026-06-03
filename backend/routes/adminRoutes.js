const express = require('express');
const {
  dashboard,
  addUser,
  addStore,
  listStores,
  listUsers,
  userDetails,
  owners
} = require('../controllers/adminController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authenticateToken, authorizeRoles('admin'));

router.get('/dashboard', dashboard);
router.post('/users', addUser);
router.post('/stores', addStore);
router.get('/stores', listStores);
router.get('/users', listUsers);
router.get('/users/:id', userDetails);
router.get('/owners', owners);

module.exports = router;
