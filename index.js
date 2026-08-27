const express = require("express");
const app = express();

const mongoose = require("mongoose");
const http = require("http");
const { Server } = require("socket.io");

const httpTextMessages = require("./utils/httpTextMessages");

require("dotenv").config({ path: "./utils/.env" });

const cookieparser = require("cookie-parser");
const jwt = require("jsonwebtoken");

const PORT = process.env.PORT;
const URL = process.env.URL;

// Routes
const authrouter = require("./routes/Auth.route");
const verifyRoute = require("./routes/verfiyEmail.route");
const ForgetPasswordRoute = require("./routes/ForgetPassword.route");
const VendorRoute = require("./routes/Vendor.route");
const UserRouter = require("./routes/User.route");
const AdminApproveRoute = require("./routes/Admin.ApprovalRoute");
const productRoute = require("./routes/products.route");
const ReviewsRoute = require("./routes/Reviews.route");
const CartRoute = require("./routes/Cart.route");
const OrdersRoute = require("./routes/Orders.route");

// Utils / Middleware
const genrateToken = require("./utils/genrateToken");
const path = require("path");

// Socket
const setupSocket = require("./sockets/sockets");

// 🌟 التعديل الأول: قمنا بإزالة require("./events/Order.events"); من هنا 
// لكي لا يتم استدعاؤه قبل أن يكون io جاهزاً.

// ========================================
// Express Middleware
// ========================================

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieparser());

// ========================================
// HTTP Server
// ========================================

const server = http.createServer(app);

// ========================================
// Socket.io
// ========================================

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

// 🌟 التعديل الثاني: تصدير كائن io بمجرد تعريفه حتى تتمكن ملفات الأحداث من استخدامه
module.exports = { io };

setupSocket(io);

// 🌟 التعديل الثالث: استدعاء ملف الأحداث هنا، بعد أن تم تصدير io بنجاح
require("./events/Order.events");

// ========================================
// MongoDB
// ========================================

mongoose
  .connect(URL)
  .then(() => {
    console.log("MongoDB connected successfully");
  })
  .catch((error) => {
    console.log(error.message);
  });

// ========================================
// Routes
// ========================================

app.use("/api/Auth", authrouter);
app.use("/", verifyRoute);
app.use("/", ForgetPasswordRoute);

app.use("/api/users", UserRouter);

app.use("/api/vendors", VendorRoute);
app.use("/api/vendors", AdminApproveRoute);

app.use("/api/products", productRoute);

app.use(
  "/api/uploads",
  express.static(path.join(__dirname, "uploads"))
);

app.use("/api/orders", OrdersRoute);
app.use("/api/cart", CartRoute);
app.use("/api/reviews", ReviewsRoute);

// ========================================
// Refresh Token
// ========================================

app.use("/refresh", (req, res) => {
  if (!req.cookies?.jwt) {
    return res.status(406).json({
      message: "Unauthorized",
    });
  }

  const refreshToken = req.cookies.jwt;

  jwt.verify(
    refreshToken,
    process.env.REFRESH_TOKEN_SECRET,
    (error, decode) => {
      if (error) {
        return res.status(406).json({
          message: "Unauthorized",
        });
      }

      const newAccessToken = genrateToken({
        Email: decode.Email,
        role: decode.role,
      }).AccessToken;

      return res.json({
        newAccessToken,
      });
    }
  );
});

// ========================================
// Error Handler
// ========================================

// app.use(errorHandler);

// ========================================
// Start Server
// ========================================

server.listen(PORT, () => {
  console.log(`Server running on Port ${PORT}`);
});