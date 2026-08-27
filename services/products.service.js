

const httpTextMessages = require("../utils/httpTextMessages");

const multer = require("multer");
const upload = multer({ dest: "uploads/" });
const redis = require("redis");
const Redis_Port = process.env.Redis_Port || 6379;
const RedisClient = require("../middlewares/Redis").redisClient;
const product = require("../models/Products.model");
const getAllProducts = async (req) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  const filter = {};
  const minPrice = Number(req.query.minPrice);
  const maxPrice = Number(req.query.maxPrice);

  if (!isNaN(minPrice) || !isNaN(maxPrice)) {
    filter.Price = {};

    if (!isNaN(minPrice)) {
      filter.Price.$gte = minPrice;
    }

    if (!isNaN(maxPrice)) {
      filter.Price.$lte = maxPrice;
    }
  }

  if (req.query.Quantity) {
    filter.Quantity = Number(req.query.Quantity);
  }

  const sort = req.query.sort || "createdAt";

  const cacheKey = `products:${page}:${limit}:${JSON.stringify(
    filter
  )}:${sort}`;

  // =========================
  // 1. Check Redis
  // =========================

  const cachedProducts = await RedisClient.get(cacheKey);

  if (cachedProducts) {
    console.log("Products from Redis");

    return {
      source: "redis",
      data: JSON.parse(cachedProducts),
    };
  }

  // =========================
  // 2. Get from MongoDB
  // =========================

  console.log("Products from MongoDB");

  const products = await product
    .find(filter)
    .skip(skip)
    .limit(limit)
    .sort(sort);

  if (!products || products.length === 0) {
    throw new Error("Products not found");
  }

  // =========================
  // 3. Store in Redis
  // =========================

  await RedisClient.set(
    cacheKey,
    JSON.stringify(products),
    {
      EX: 300,
    }
  );

  return {
    source: "mongodb",
    data: products,
  };
};

const getProductById = async (req, res, id) => {
  try {
    const productById = await product.findById(id);
    if (!productById) {
      throw new Error("product not found");
    }
    return productById;
  } catch (error) {
    throw new Error("Error fetching product");
  }
};
const createProduct = async (productData) => {
  try {
    const existingProduct = await product.findOne({ name: productData.name });

    if (existingProduct) {
      throw new Error("Product already exists");
    }

    const newProduct = new product(productData);

    await newProduct.save();

    return newProduct;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
const updateProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const productData = req.body;

    const updatedproduct = await product.findByIdAndUpdate(id, productData, {
      new: true,
    });

    await updatedproduct.save();
    return updatedproduct;
  } catch (error) {
    throw new Error("Error updating product");
  }
};

const deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedproduct = await product.findByIdAndDelete(id);
    return deletedproduct;
  } catch (error) {
    throw new Error("Error deleting product");
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
