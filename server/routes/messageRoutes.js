const express = require("express");
const router = express.Router();
const { getThreads, getThread, sendMessage } = require("../controllers/messageController");
router.get("/threads", getThreads);
router.get("/threads/:threadId", getThread);
router.post("/send", sendMessage);
module.exports = router;
