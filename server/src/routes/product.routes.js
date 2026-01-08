import express from "express";
import {
  getAllProducts,
  getProductById,
  searchProducts,
} from "../controllers/product.controller.js";

const router = express.Router();

/* 🔍 SEARCH — MUST BE FIRST */
router.get("/search", searchProducts);

/* 📦 ALL PRODUCTS */
router.get("/", getAllProducts);

/* 📄 PRODUCT BY ID — MUST BE LAST */
router.get("/:id", getProductById);

export default router;
