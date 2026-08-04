// Importamos las librerias
import { Router } from "express";
import { validate } from "../middleware/validation";
import { authMiddleware, roleMiddleware } from "../middleware/auth";
import { createOrderSchema, updateOrderStatusSchema } from "../validators/orders";
import { createOrder, getAllOrders, getOrderById, updateOrderStatus, deleteOrder, getOrdersByTable } from "../controllers/OrdersController";

// Inicializamos el router
const router = Router();

// Middleware de auth para todas las rutas
router.use(authMiddleware);

// Ruta POST para crear una orden — solo meseros y admin arman órdenes
router.post("/", roleMiddleware("WAITER", "ADMIN"), validate(createOrderSchema), createOrder);

// Rutas GET — cualquier rol autenticado puede consultar (waiter, kitchen, admin)
router.get("/", getAllOrders);
router.get("/:id", getOrderById);

// Ruta GET para obtener las ordenes totales de una mesa en especifica
router.get("/table/:tableId", getOrdersByTable);

// Ruta PUT para cambiar el status — cocina avanza el flujo, mesero puede marcar entregado
router.put("/:id/status", roleMiddleware("KITCHEN", "WAITER", "ADMIN"), validate(updateOrderStatusSchema), updateOrderStatus);

// Ruta DELETE — solo admin puede borrar del historial
router.delete("/:id", roleMiddleware("ADMIN"), deleteOrder);

export default router;