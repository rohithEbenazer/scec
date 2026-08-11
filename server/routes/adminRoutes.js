const express = require('express');
const router = express.Router();
const { getAuditLogs, createTest } = require('../controllers/adminController');
const { authenticateToken, requireRole } = require('../middleware/authMiddleware');

router.use(authenticateToken);
router.get('/audit-logs', getAuditLogs);
router.post('/tests', createTest);

module.exports = router;
