const jwt = require("jsonwebtoken");

require("dotenv").config({
  path: "./utils/.env",
});

const setupSocket = (io) => {
  // Socket Authentication
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth.token;

      if (!token) {
        return next(new Error("Authentication required"));
      }

      const decoded = jwt.verify(
        token,
        process.env.SECRET_KEY
      );

      socket.user = decoded;

      next();
    } catch (error) {
      next(new Error("Invalid or expired token"));
    }
  });

  // Connection
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    console.log("User data:", socket.user);

    socket.join(`user:${socket.user._id}`);

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
};

module.exports = setupSocket;