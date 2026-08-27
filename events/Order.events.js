const eventEmitter = require('../events/Notification.events');
const { createNotification } = require("../services/Notification.service");
const { io } = require('../index'); 

eventEmitter.on("order.created", async (data) => {
  try {
    const notification = await createNotification({
      recipient: data.userId,
      title: "Order Created",
      message: `Your order ${data.orderId} has been created successfully.`,
      type: "ORDER_CREATED",
    });

    if (io) {
      io.to(`user:${data.userId}`).emit("new_notification", notification);
    }
  } catch (error) {
    console.error("Order created event error:", error);
  }
});