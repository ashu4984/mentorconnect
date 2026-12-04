import express from "express";
import {
  createOrder,
  verifyPayment,
  getPaymentBySession,
  getMyPayments,
  processRefund,
  handleWebhook,
  simulatePayment,
} from "../controllers/paymentController.js";
import { protect, authorize } from "../middlewares/auth.js";

const paymentRoutes = express.Router();

// Webhook (no auth - Razorpay calls this)
paymentRoutes.post("/webhook", handleWebhook);

// Authenticated routes
paymentRoutes.post("/create-order", protect, authorize("mentee", "admin"), createOrder);
paymentRoutes.post("/verify", protect, authorize("mentee", "admin"), verifyPayment);
paymentRoutes.post("/mock-success", protect, authorize("mentee", "admin"), simulatePayment);
paymentRoutes.get("/session/:sessionId", protect, getPaymentBySession);
paymentRoutes.get("/my", protect, getMyPayments);
paymentRoutes.post(
  "/refund",
  protect,
  authorize("mentor", "admin"),
  processRefund,
);

export default paymentRoutes;
