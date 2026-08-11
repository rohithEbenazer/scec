const express = require('express');
const router = express.Router();
const {
  getPatients,
  getAppointments,
  getPatientTimeline,
  getPharmacyInventory,
  getBillingInvoices
} = require('../controllers/hisController');
const { initiateBreakGlassAccess } = require('../controllers/breakGlassController');

router.get('/patients', getPatients);
router.get('/appointments', getAppointments);
router.get('/timeline/:mrn', getPatientTimeline);
router.get('/pharmacy', getPharmacyInventory);
router.get('/billing', getBillingInvoices);
router.post('/break-glass', initiateBreakGlassAccess);

module.exports = router;
