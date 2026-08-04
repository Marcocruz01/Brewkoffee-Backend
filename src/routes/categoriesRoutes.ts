// Importamos las librerias
import { Router } from "express";
import { validate } from "../middleware/validation";
import { authMiddleware, roleMiddleware } from "../middleware/auth";
import { categorySchema, updateCategorySchema } from "../validators/categories";
import { createCategory, deleteCategory, getAllCategories, getCategoryById, updateCategory } from "../controllers/CategoriesController";

// Instanciamos el router
const router = Router();

// Middleware de autenticacion
router.use(authMiddleware);

// Ruta POST para crear la categoria
router.post("/", roleMiddleware("ADMIN"), validate(categorySchema), createCategory);

// Ruta GET para obtener todas las categorias
router.get("/", roleMiddleware("ADMIN", "WAITER"), getAllCategories);

// Ruta GET para obtener una categoria por su ID
router.get('/:id', roleMiddleware("ADMIN", "WAITER"), getCategoryById);

// Ruta PUT para actualizar la categoria
router.put('/:id', roleMiddleware("ADMIN"), validate(updateCategorySchema), updateCategory);

// Ruta DELETE para eliminar una categoria
router.delete('/:id', roleMiddleware("ADMIN"), deleteCategory);

// Exportamos
export default router;