const express = require('express');
const router = express.Router();
const { getActiveAlerts, acknowledgeAlert } = require('../controllers/criticalAlertController');

router.get('/active', getActiveAlerts);
router.post('/:alertId/acknowledge', acknowledgeAlert);

module.exports = router;
