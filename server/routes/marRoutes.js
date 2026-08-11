const express = require("express");
const router = express.Router();
const { getMAR, scheduleMAR, administerMAR } = require("../controllers/marController");
router.get("/:mrn", getMAR);
router.post("/", scheduleMAR);
router.patch("/:id/administer", administerMAR);
module.exports = router;
