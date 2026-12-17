import express from "express";
import {
  getAllOrders,
  createNewOrder,
} from "../Controllers/ordersController.js";
import { protect, allowedTo } from "../Services/authService.js";

const router = express.Router();
router
  .route("/")
  .post(protect, allowedTo("user", "admin"), createNewOrder)
  .get(protect, allowedTo("user", "admin"), getAllOrders);

export default router;
