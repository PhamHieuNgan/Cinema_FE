import { Router } from "express";
import {
  createPaymentLink,
  handleWebhook,
  getPaymentStatus,
  simulateMockSuccess,
} from "../controllers/payment/paymentController";
import { authenticateToken } from "../middlewares/authMiddleware";
import { validate } from "../middlewares/validateMiddleware";
import { createPaymentLinkSchema } from "../validators/paymentValidator";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Payments
 *   description: API tích hợp thanh toán PayOS
 */

// Tạo liên kết thanh toán (Cần đăng nhập)
router.post("/create", authenticateToken, validate(createPaymentLinkSchema), createPaymentLink);

// Nhận thông tin thanh toán từ PayOS qua Webhook (Công khai)
router.post("/webhook", handleWebhook);

// Lấy trạng thái giao dịch (Cần đăng nhập)
router.get("/status/:orderCode", authenticateToken, getPaymentStatus);

// Giả lập thanh toán thành công (Chế độ Mock)
router.post("/mock-success/:orderCode", simulateMockSuccess);

export default router;
