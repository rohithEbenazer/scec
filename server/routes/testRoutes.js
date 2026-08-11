const express = require('express');
const router = express.Router();
const {
  getTests,
  searchTestsController,
  getTestBySlug,
  compareTests,
  getCategories
} = require('../controllers/testController');

router.get('/', getTests);
router.get('/search', searchTestsController);
router.get('/categories', getCategories);
router.post('/compare', compareTests);
router.get('/:slug', getTestBySlug);

module.exports = router;
