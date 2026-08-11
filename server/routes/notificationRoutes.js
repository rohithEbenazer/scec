const express = require("express");
const router = express.Router();
const { getNotifications, markRead, markAllRead } = require("../controllers/notificationController");
router.get("/", getNotifications);
router.patch("/:id/read", markRead);
router.post("/mark-all-read", markAllRead);
module.exports = router;
