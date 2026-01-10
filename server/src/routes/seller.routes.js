import express from "express";
import {
  addProduct,
  getSellerProducts,
  getSellerOrders,
  updateProduct,
  deleteProduct,
  getSellerProductById
} from "../controllers/seller.controller.js";
import { protect, authorize } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post(
  "/products",
  protect,
  authorize("SELLER"),
  addProduct
);

router.get(
  "/products",
  protect,
  authorize("SELLER"),
  getSellerProducts
);

router.get(
  "/orders",
  protect,
  authorize("SELLER"),
  getSellerOrders
);

router.put(
  "/products/:id",
  protect,
  authorize("SELLER"),
  updateProduct
);

router.delete(
  "/products/:id",
  protect,
  authorize("SELLER"),
  deleteProduct
);

router.get("/products/:id", protect, authorize("SELLER"), getSellerProductById);


export default router;
