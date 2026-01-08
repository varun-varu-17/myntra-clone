import express from "express";
import {
  placeOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
  createOrder,
} from "../controllers/order.controller.js";
import { protect, authorize } from "../middlewares/auth.middleware.js";

const router = express.Router();

/* USER */
router.post("/", protect, authorize("USER"), placeOrder);
router.get("/my", protect, authorize("USER"), getMyOrders);

/* ADMIN */
router.get("/", protect, authorize("ADMIN"), getAllOrders);
router.put(
  "/:id/status",
  protect,
  authorize("ADMIN"),
  updateOrderStatus
);
router.post("/", protect, authorize("USER"), createOrder);


export default router;
