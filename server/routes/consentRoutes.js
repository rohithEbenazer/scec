const express = require("express");
const router = express.Router();
const { getConsents, recordConsent, withdrawConsent } = require("../controllers/consentController");
router.get("/:mrn", getConsents);
router.post("/:mrn", recordConsent);
router.patch("/:mrn/:type/withdraw", withdrawConsent);
module.exports = router;
