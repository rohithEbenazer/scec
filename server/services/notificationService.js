const Notification = require("../models/Notification");
const createNotification = async (userId, type, title, body, options = {}) => {
  try {
    const notif = new Notification({ userId, type, title, body, ...options });
    await notif.save();
    return notif;
  } catch (err) {
    console.error("[NotificationService] Failed to create notification:", err.message);
  }
};
module.exports = { createNotification };
