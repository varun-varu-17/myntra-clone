import express from "express";
import {
  addToCart,
  getCart,
  removeFromCart,
  updateQty
} from "../controllers/cart.controller.js";
import { protect, authorize } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", protect, authorize("USER"), addToCart);
router.get("/", protect, authorize("USER"), getCart);
router.delete(
  "/:productId",
  protect,
  authorize("USER"),
  removeFromCart
);

router.put(
  "/qty",
  protect,
  authorize("USER"),
  updateQty
);


export default router;
