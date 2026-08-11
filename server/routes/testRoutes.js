const express = require('express');
const router = express.Router();
const {
  getTests,
  searchTestsController,
  getTestBySlug,
  compareTests,
  getCategories,
  convertUnitTest
} = require('../controllers/testController');

router.get('/', getTests);
router.get('/search', searchTestsController);
router.get('/categories', getCategories);
router.post('/compare', compareTests);
router.post('/convert-unit', convertUnitTest);
router.get('/:slug', getTestBySlug);

module.exports = router;
