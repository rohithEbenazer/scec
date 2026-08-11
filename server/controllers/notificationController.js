const Notification = require("../models/Notification");
const getNotifications = async (req, res) => {
  try {
    const { userId, unreadOnly } = req.query;
    const query = userId ? { userId } : {};
    if (unreadOnly === "true") query.read = false;
    const notifications = await Notification.find(query).sort({ createdAt: -1 }).limit(50).lean();
    const unreadCount = await Notification.countDocuments({ ...query, read: false });
    res.json({ success: true, data: notifications, unreadCount });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
const markRead = async (req, res) => {
  try {
    await Notification.findByIdAndUpdate(req.params.id, { read: true });
    res.json({ success: true });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
const markAllRead = async (req, res) => {
  try {
    const { userId } = req.body;
    await Notification.updateMany({ userId, read: false }, { read: true });
    res.json({ success: true });
  } catch (err) { res.status(500).json({ success: false, message: err.message }); }
};
module.exports = { getNotifications, markRead, markAllRead };
