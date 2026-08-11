const express = require('express');
const router = express.Router();
const { submitDoctorReview } = require('../controllers/aiReviewController');

router.post('/submit', submitDoctorReview);

module.exports = router;
