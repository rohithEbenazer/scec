const express = require('express');
const router = express.Router();
const { getPanels, getPanelBySlug } = require('../controllers/panelController');

router.get('/', getPanels);
router.get('/:slug', getPanelBySlug);

module.exports = router;
