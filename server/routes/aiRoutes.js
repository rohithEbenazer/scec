const express = require('express');
const router = express.Router();
const { explainQuery } = require('../controllers/aiController');

router.post('/explain', explainQuery);
router.post('/chat', explainQuery);

module.exports = router;
