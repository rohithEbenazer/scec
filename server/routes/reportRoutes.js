const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

const {
  uploadReport,
  getReportById,
  verifyReportResults,
  analyzeReport,
  getTrendData,
  exportFHIRReport
} = require('../controllers/reportController');

router.post('/upload', upload.single('file'), uploadReport);
router.get('/trends', getTrendData);
router.get('/:id/fhir', exportFHIRReport);
router.get('/:id', getReportById);
router.post('/:id/verify', verifyReportResults);
router.post('/:id/analyze', analyzeReport);

module.exports = router;
