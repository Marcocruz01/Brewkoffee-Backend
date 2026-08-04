// Importamos las librerias
import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { errorResponse, successResponse } from "../utils/response";
import { createOrderService, getAllOrdersService, getOrderByIdService, updateOrderStatusService, deleteOrderService, getOrdersByTableService } from "../services/orders";

// Controlador POST para crear una orden
export const createOrder = async (req: AuthRequest, res: Response) => {
    try {
        if (!req.user) return errorResponse(res, "Not authenticated", 401);

        const data = await createOrderService(req.user.id, req.body);
        successResponse(res, data, "Order created successfully");
    } catch (error) {
        const message = error instanceof Error ? error.message : "Error creating order";
        errorResponse(res, message, 400);
    }
}

// Controlador GET para obtener todas las órdenes (soporta ?status=PENDING)
export const getAllOrders = async (req: AuthRequest, res: Response) => {
    try {
        const { status } = req.query;
        const data = await getAllOrdersService(status as string | undefined);
        successResponse(res, data, "Orders retrieved successfully");
    } catch (error) {
        const message = error instanceof Error ? error.message : "Error getting orders";
        errorResponse(res, message, 400);
    }
}

// Controlador GET para obtener una orden por ID
export const getOrderById = async (req: AuthRequest & { params: { id: string } }, res: Response) => {
    try {
        const { id } = req.params;
        const data = await getOrderByIdService(id);
        successResponse(res, data, "Order retrieved successfully");
    } catch (error) {
        const message = error instanceof Error ? error.message : "Error getting order";
        errorResponse(res, message, 404);
    }
}

// Controlador GET para obtener las órdenes activas de una mesa
export const getOrdersByTable = async (req: AuthRequest & { params: { tableId: string } }, res: Response) => {
    try {
        const { tableId } = req.params;
        const data = await getOrdersByTableService(tableId);
        successResponse(res, data, "Table orders retrieved successfully");
    } catch (error) {
        const message = error instanceof Error ? error.message : "Error getting table orders";
        errorResponse(res, message, 400);
    }
}

// Controlador PUT para actualizar el status de una orden
export const updateOrderStatus = async (req: AuthRequest & { params: { id: string } }, res: Response) => {
    try {
        const { id } = req.params;
        const data = await updateOrderStatusService(id, req.body);
        successResponse(res, data, "Order status updated successfully");
    } catch (error) {
        const message = error instanceof Error ? error.message : "Error updating order status";
        errorResponse(res, message, 400);
    }
}

// Controlador DELETE para eliminar una orden del historial
export const deleteOrder = async (req: AuthRequest & { params: { id: string } }, res: Response) => {
    try {
        const { id } = req.params;
        const data = await deleteOrderService(id);
        successResponse(res, data, "Order deleted successfully");
    } catch (error) {
        const message = error instanceof Error ? error.message : "Error deleting order";
        errorResponse(res, message, 400);
    }
}