const { MASTER_TESTS } = require('../data/masterTests');
const { MASTER_CATEGORIES } = require('../data/masterCategories');
const { searchTests } = require('../services/searchService');

const getTests = async (req, res) => {
  try {
    const { category, specimen, limit } = req.query;
    const tests = await searchTests('', category || '', specimen || '', parseInt(limit) || 100);
    res.json({ success: true, count: tests.length, data: tests });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const searchTestsController = async (req, res) => {
  try {
    const { q, category, specimen, limit } = req.query;
    const results = await searchTests(q || '', category || '', specimen || '', parseInt(limit) || 50);
    res.json({ success: true, count: results.length, query: q, data: results });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getTestBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const test = MASTER_TESTS.find((t) => t.slug === slug || t.slug.includes(slug));

    if (!test) {
      return res.status(404).json({ success: false, message: `Medical test with slug '${slug}' not found.` });
    }

    res.json({ success: true, data: test });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const compareTests = async (req, res) => {
  try {
    const { slugs } = req.body;
    if (!slugs || !Array.isArray(slugs) || slugs.length < 2) {
      return res.status(400).json({ success: false, message: 'Please provide at least 2 test slugs for side-by-side comparison.' });
    }

    const compared = slugs
      .map((slug) => MASTER_TESTS.find((t) => t.slug === slug || t.slug.includes(slug)))
      .filter(Boolean);

    res.json({ success: true, count: compared.length, data: compared });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const getCategories = async (req, res) => {
  try {
    res.json({ success: true, count: MASTER_CATEGORIES.length, data: MASTER_CATEGORIES });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

const convertUnitTest = async (req, res) => {
  try {
    const { analyteKey, value, fromUnit, toUnit } = req.body;
    const unitConversionService = require('../services/unitConversionService');
    const result = unitConversionService.convertUnit({ analyteKey, value, fromUnit, toUnit });
    res.json({ success: true, data: result });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

module.exports = {
  getTests,
  searchTestsController,
  getTestBySlug,
  compareTests,
  getCategories,
  convertUnitTest
};
