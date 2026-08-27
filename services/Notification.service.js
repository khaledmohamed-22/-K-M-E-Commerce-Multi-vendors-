const Notification = require("../models/Notification.model");

const createNotification = async ({
  recipient,
  title,
  message,
  type,
}) => {
  const notification = await Notification.create({
    recipient,
    title,
    message,
    type,
  });

  return notification;
};

module.exports = {
  createNotification,
};