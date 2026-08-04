import { z } from "zod";

export const validPaymentMethods = ["CASH", "CARD"] as const;

export const createPaymentSchema = z.object({
    body: z.object({
        tableId: z.string().uuid("Invalid table").nullable().optional(),
        orderIds: z.array(z.string().uuid()).min(1, "At least one order is required"),
        method: z.enum(validPaymentMethods, { message: "Payment method is required" }),
    })
});

export type CreatePaymentInput = z.infer<typeof createPaymentSchema.shape.body>;