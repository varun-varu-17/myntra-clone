import express from "express";
import {
  getWishlist,
  toggleWishlist,
} from "../controllers/wishlist.controller.js";
import { protect, authorize } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", protect, authorize("USER"), getWishlist);
router.post("/", protect, authorize("USER"), toggleWishlist);

export default router;
