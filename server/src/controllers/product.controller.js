import Product from "../models/product.model.js";
import mongoose from "mongoose";

/* 📦 GET ALL PRODUCTS */
export const getAllProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

/* 🔍 SEARCH PRODUCTS */
export const searchProducts = async (req, res) => {
  const { q } = req.query;

  if (!q) return res.json([]);

  const products = await Product.find({
    $or: [
      { title: { $regex: q, $options: "i" } },
      { brand: { $regex: q, $options: "i" } },
      { category: { $regex: q, $options: "i" } },
    ],
  });

  res.json(products);
};

/* 📄 GET PRODUCT BY ID */
export const getProductById = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid product id" });
  }

  const product = await Product.findById(id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
};
