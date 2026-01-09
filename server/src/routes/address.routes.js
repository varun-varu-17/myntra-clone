import express from "express";
import {
    saveAddress,
    getMyAddresses,
    setDefaultAddress,
} from "../controllers/address.controller.js";
import { protect, authorize } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/",  protect, authorize("USER"), saveAddress);
router.get("/my",  protect, authorize("USER"), getMyAddresses);
router.put("/default/:addressId",  protect, authorize("USER"), setDefaultAddress);

export default router;
