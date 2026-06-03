const express = require('express');
const { dashboard } = require('../controllers/ownerController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authenticateToken, authorizeRoles('owner'));
router.get('/dashboard', dashboard);

module.exports = router;
