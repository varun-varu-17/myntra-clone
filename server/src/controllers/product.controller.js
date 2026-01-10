import Product from "../models/product.model.js";
import mongoose from "mongoose";

/* 📦 GET ALL PRODUCTS */
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ❌ GET UNAPPROVED PRODUCTS */
export const getUnapprovedProducts = async (req, res) => {
  try {
    const products = await Product.find({ isApproved: false });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ✅ GET APPROVED PRODUCTS */
export const getApprovedProducts = async (req, res) => {
  try {
    const products = await Product.find({ isApproved: true });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* 🔍 SEARCH PRODUCTS */
export const searchProducts = async (req, res) => {
  const { q } = req.query;

  if (!q) return res.json([]);

  try {
    const products = await Product.find({
      isApproved: true,
      $or: [
        { title: { $regex: q, $options: "i" } },
        { brand: { $regex: q, $options: "i" } },
        { category: { $regex: q, $options: "i" } },
      ],
    });

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* 📄 GET PRODUCT BY ID */
export const getProductById = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid product id" });
  }

  try {
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ✅ APPROVE SINGLE PRODUCT */
export const approveProduct = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid product id" });
  }

  try {
    const product = await Product.findByIdAndUpdate(
      id,
      { isApproved: true },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({
      message: "Product approved successfully",
      product,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ✅ APPROVE ALL UNAPPROVED PRODUCTS */
export const approveAllProducts = async (req, res) => {
  try {
    const result = await Product.updateMany(
      { isApproved: false },
      { $set: { isApproved: true } }
    );

    res.json({
      message: "All products approved successfully",
      modifiedCount: result.modifiedCount,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
