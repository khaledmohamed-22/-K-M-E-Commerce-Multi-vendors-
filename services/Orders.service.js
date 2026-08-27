const Order = require("../models/Orders.model");
const cart = require("../models/cart.model");
const ApplyCoupon = require("../middlewares/ApplyCoupon");
const Coupon = require("../models/coupons.model");
const product = require("../models/Products.model");
const user = require("../models/User.model");
const eventEmitter = require("../events/Order.events");
const ShowAllOrders = async (req, res) => {
  try {
    const orders = await Order.find();

    return orders;
  } catch (error) {
    throw new Error(error.message);
  }
};
const CreateOrder = async (Data, req, res, next) => {
  try {
    const OrderData = Data;

    const userId = OrderData.user;
    const cartData = await cart.findOne({ userId }).populate("items.productId");

    if (!cartData) {
      throw new Error("Cart is empty");
    }

    for (const item of cartData.items) {
      if (!item.productId) {
        throw new Error(`Product ${item._id} no longer exists`);
      }
    }

    if (!cartData) {
      throw new Error("Cart is empty");
    }

    if (cartData.items.length === 0) {
      throw new Error("Cart is empty");
    }
    for (const item of cartData.items) {
      if (item.productId.Stock < item.Quantity) {
        throw new Error(`${item.productId.name} is out of stock`);
      }
    }
    // console.log("==>",item.productId.Price);

    const totalPrice = cartData.items.reduce((acc, item) => {
      if (!item.productId) {
        throw new Error("Product not found");
      }
      if (!item.productId.Price) {
        throw new Error(`${item.productId.name} has no price`);
      }
      return acc + item.productId.Price * item.Quantity;
    }, 0);

    if (OrderData.coupon) {
      const coupon = await Coupon.findOne({
        code: OrderData.coupon,
      });
      if (!coupon) {
        throw new Error("Coupon not found");
      }
      const couponResult = await ApplyCoupon(coupon, cartData, totalPrice);

      finalPrice = couponResult.finalPrice;
      couponId = couponResult.couponId;
    }
    const orderItems = cartData.items.map((item) => ({
      product: item.productId._id,
      quantity: item.Quantity,
      price: item.productId.Price,
    }));
    const newOrder = new Order({
      user: userId,
      items: orderItems,
      shippingAddress: OrderData.shippingAddress,
      paymentMethod: OrderData.paymentMethod,
      totalPrice: finalPrice,
      coupon: couponId,
    });
    await newOrder.save();
    await cart.findOneAndUpdate({ userId: userId }, { items: [] });
    await product.updateMany(
      { _id: { $in: cartData.items.map((item) => item.productId._id) } },
      { $inc: { stock: -1 } },
    );
 eventEmitter.emit("order.created", {
    orderId: order._id,
    userId: order.user,
  });

    return newOrder;
  } catch (error) {
    throw new Error(error.message);
  }
};

const getOrderById = async (orderId) => {
  try {
    const order = await Order.findById(orderId);

    return order;
  } catch (error) {
    throw new Error(error.message);
  }
};

const UpdateOrderStatus = async (orderId, status) => {
  const order = await Order.findById(orderId);
  if (!order) {
    throw new Error("Order not found");
  }
  if (order.orderStatus === "Cancelled") {
    throw new Error("Cannot update status of a cancelled order");
  }if (order.orderStatus === "Delivered") {
    throw new Error("Cannot update status of a delivered order");
  }
  order.orderStatus = status;
  await order.save();
  return order;
};
const CancelOrder = async (orderId, status) => {
  const order = await Order.findById(orderId);

  if (!order) {
    throw new Error("Order not found");
  }

  if (order.orderStatus === "Shipped") {
    throw new Error("Cannot cancel an order that has already been shipped");
  }

  for (const item of order.items) {
    console.log("ORDER ITEM:", item);
    console.log("Quantity:", item.quantity);
    console.log("Product:", item.product);

    const productItem = await product.findById(item.product);

    if (productItem) {
      const quantity = Number(item.quantity);

      if (!Number.isFinite(quantity)) {
        throw new Error(`Invalid quantity: ${item.quantity}`);
      }

      console.log("Current Stock:", productItem.Stock);
      console.log("Quantity to return:", quantity);

      productItem.Stock += quantity;

      await productItem.save();
    }
  }

  order.orderStatus = status;

  await order.save();

  return order;
};

module.exports = {
  ShowAllOrders,
  CreateOrder,
  getOrderById,
  UpdateOrderStatus,
  CancelOrder,
};
