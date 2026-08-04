import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { errorResponse, successResponse } from "../utils/response";
import { createPaymentService, getAllPaymentsService } from "../services/payments";

export const createPayment = async (req: AuthRequest, res: Response) => {
    try {
        if (!req.user) return errorResponse(res, "Not authenticated", 401);

        const data = await createPaymentService(req.user.id, req.body);
        successResponse(res, data, "Payment registered successfully");
    } catch (error) {
        const message = error instanceof Error ? error.message : "Error registering payment";
        errorResponse(res, message, 400);
    }
}

export const getAllPayments = async (req: AuthRequest, res: Response) => {
    try {
        const data = await getAllPaymentsService();
        successResponse(res, data, "Payments retrieved successfully");
    } catch (error) {
        const message = error instanceof Error ? error.message : "Error getting payments";
        errorResponse(res, message, 400);
    }
}