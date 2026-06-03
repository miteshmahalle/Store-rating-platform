const express = require('express');
const { stores, submitRating } = require('../controllers/userController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authenticateToken, authorizeRoles('user'));

router.get('/stores', stores);
router.post('/ratings', submitRating);

module.exports = router;
