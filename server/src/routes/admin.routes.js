import express from "express";
import { protect, authorize } from "../middlewares/auth.middleware.js";

/* EXISTING CONTROLLERS */
import {
  getAdminAnalytics,
  getSellers,
  approveSeller,
  getAllProducts,
  approveProduct,
  getAllOrders,
  updateOrderStatus
} from "../controllers/admin.controller.js";

const router = express.Router();

/* 📊 ANALYTICS */
router.get(
  "/analytics",
  protect,
  authorize("ADMIN"),
  getAdminAnalytics
);

/* 👤 SELLERS */
router.get(
  "/sellers",
  protect,
  authorize("ADMIN"),
  getSellers
);

router.put(
  "/sellers/:id/approve",
  protect,
  authorize("ADMIN"),
  approveSeller
);

/* 📦 PRODUCTS */
router.get(
  "/products",
  protect,
  authorize("ADMIN"),
  getAllProducts
);

router.put(
  "/products/:id/approve",
  protect,
  authorize("ADMIN"),
  approveProduct
);

/* 🧾 ORDERS (NEW — IMPORTANT) */
router.get(
  "/orders",
  protect,
  authorize("ADMIN"),
  getAllOrders
);

router.put(
  "/orders/:id",
  protect,
  authorize("ADMIN"),
  updateOrderStatus
);

export default router;