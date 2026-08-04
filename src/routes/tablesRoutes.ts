// Importamos las librerias
import { Router } from "express";
import { validate } from "../middleware/validation";
import { authMiddleware, roleMiddleware } from "../middleware/auth";
import { createTableSchema, updateTableSchema } from "../validators/tables";
import { createTable, getAllTables, getTableById, updateTable, deleteTable } from "../controllers/TablesController";

// Iniciamos la instancia de router
const router = Router();

// Middleware de auth
router.use(authMiddleware);

// GET disponible para ADMIN y WAITER (el mesero necesita ver el estado de las mesas)
router.get("/", roleMiddleware("ADMIN", "WAITER"), getAllTables);
router.get("/:id", roleMiddleware("ADMIN", "WAITER"), getTableById);

// Solo ADMIN puede crear, editar o eliminar mesas
router.post("/", roleMiddleware("ADMIN"), validate(createTableSchema), createTable);
router.put("/:id", roleMiddleware("ADMIN"), validate(updateTableSchema), updateTable);
router.delete("/:id", roleMiddleware("ADMIN"), deleteTable);

// Exportamos
export default router;