// Importamos zod
import { z } from "zod";

// Tipos y estados válidos
export const validOrderTypes = ["DINE_IN", "TAKEOUT"] as const;
export const validOrderStatus = ["PENDING", "IN_PROGRESS", "READY", "DELIVERED", "CANCELLED"] as const;

// Schema para un item individual dentro de la orden
const orderItemSchema = z.object({
    variantId: z.string().uuid("Invalid variant"),
    quantity: z.number({ error: "Quantity is required" })
        .int("Quantity must be an integer")
        .positive("Quantity must be at least 1"),
});

// Body base para crear una orden
const createOrderBodySchema = z.object({
    type: z.enum(validOrderTypes, { message: "Order type is required" }),
    tableId: z.string().uuid("Invalid table").optional(),
    customerName: z.string().trim().min(1).max(60).optional(),
    items: z.array(orderItemSchema).min(1, "At least one item is required"),
}).refine((data) => data.type !== "DINE_IN" || !!data.tableId, {
    message: "A table is required for dine-in orders",
    path: ["tableId"],
});

// Schema para crear una orden
export const createOrderSchema = z.object({
    body: createOrderBodySchema
});

// Schema para actualizar el status de una orden
export const updateOrderStatusSchema = z.object({
    body: z.object({
        status: z.enum(validOrderStatus, { message: "Invalid order status" }),
    })
});

// Tipos inferidos
export type CreateOrderInput = z.infer<typeof createOrderBodySchema>;
export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusSchema.shape.body>;