import express from "express";
import {
  getAllProducts,
  getApprovedProducts,
  getUnapprovedProducts,
  searchProducts,
  getProductById,
  approveProduct,
  approveAllProducts,
} from "../controllers/product.controller.js";

const router = express.Router();

router.get("/", getAllProducts);
router.get("/approved", getApprovedProducts);
router.get("/unapproved", getUnapprovedProducts);
router.get("/search", searchProducts);
router.get("/:id", getProductById);

router.put("/approve/:id", approveProduct);
router.put("/approve-all", approveAllProducts);

export default router;
