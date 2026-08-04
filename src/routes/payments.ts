import { Router } from "express";
import { validate } from "../middleware/validation";
import { authMiddleware, roleMiddleware } from "../middleware/auth";
import { createPaymentSchema } from "../validators/payments";
import { createPayment, getAllPayments } from "../controllers/PaymentsController";

const router = Router();

router.use(authMiddleware);

// Waiter cobra, Admin ve reportes
router.post("/", roleMiddleware("WAITER", "ADMIN"), validate(createPaymentSchema), createPayment);
router.get("/", roleMiddleware("ADMIN"), getAllPayments);

export default router;