const Message = require("../models/Message");
const crypto = require("crypto");

const getThreads = async (req, res) => {
  try {
    const { patientMrn } = req.query;
    const query = patientMrn ? { patientMrn } : {};
    const threads = await Message.aggregate([
      { $match: query },
      { $sort: { createdAt: -1 } },
      { $group: { _id: "$threadId", lastMessage: { $first: "$$ROOT" }, messageCount: { $sum: 1 }, unreadCount: { $sum: { $cond: [{ $eq: ["$isRead", false] }, 1, 0] } } } },
      { $sort: { "lastMessage.createdAt": -1 } },
      { $limit: 20 }
    ]);
    res.json({ success: true, data: threads });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const getThread = async (req, res) => {
  try {
    const messages = await Message.find({ threadId: req.params.threadId }).sort({ createdAt: 1 }).lean();
    await Message.updateMany({ threadId: req.params.threadId, isRead: false }, { isRead: true, readAt: new Date() });
    res.json({ success: true, data: messages, count: messages.length });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

const sendMessage = async (req, res) => {
  try {
    const { patientMrn, senderId, senderName, senderRole, recipientId, recipientRole, body, threadId, appointmentContext } = req.body;
    const resolvedThreadId = threadId || `THREAD-${patientMrn}-${crypto.randomBytes(4).toString("hex")}`;
    const message = new Message({ threadId: resolvedThreadId, patientMrn, senderId, senderName, senderRole, recipientId, recipientRole, body, appointmentContext });
    await message.save();
    res.status(201).json({ success: true, data: message });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};

module.exports = { getThreads, getThread, sendMessage };
