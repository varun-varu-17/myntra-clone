import Product from "../models/product.model.js";
import Order from "../models/order.model.js";
import mongoose from "mongoose";

/* ADD PRODUCT */
export const addProduct = async (req, res) => {
  const product = await Product.create({
    ...req.body,
    sellerId: req.user.id
  });
  res.json(product);
};

/* GET SELLER PRODUCTS */
export const getSellerProducts = async (req, res) => {
  const products = await Product.find({ sellerId: req.user.id });
  res.json(products);
};

/* SELLER ORDERS */
export const getSellerOrders = async (req, res) => {
  // 1️⃣ Get seller products
  const products = await Product.find({ sellerId: req.user.id });
  const productIds = products.map((p) => p._id);

  // 2️⃣ Find orders containing seller products
  const orders = await Order.find({
    "items.productId": { $in: productIds },
  })
    .populate("userId", "name email")
    .populate("items.productId");

  res.json(orders);
};

/* UPDATE PRODUCT */
export const updateProduct = async (req, res) => {
  const product = await Product.findOneAndUpdate(
    { _id: req.params.id, sellerId: req.user.id },
    req.body,
    { new: true }
  );

  res.json(product);
};

/* DELETE PRODUCT */
export const deleteProduct = async (req, res) => {
  await Product.findOneAndDelete({
    _id: req.params.id,
    sellerId: req.user.id,
  });

  res.json({ message: "Product deleted" });
};

export const getSellerProductById = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid product id" });
  }

  try {
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};