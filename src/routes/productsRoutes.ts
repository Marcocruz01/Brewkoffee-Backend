// Importamos las librerias
import { Router } from "express";
import { validate } from "../middleware/validation";
import { authMiddleware, roleMiddleware } from "../middleware/auth";
import { productSchema, updateProductSchema } from "../validators/products";
import { productVariantSchema, updateProductVariantSchema } from "../validators/productVariants";
import { createProduct, deleteProduct, getAllProducts, getProductById, updateProduct } from "../controllers/ProductsController";
import { createProductVariant, deleteProductVariant, updateProductVariant } from "../controllers/ProductVariantsController";

// Inicializamos el router
const router = Router();

// Middleware de auth
router.use(authMiddleware);

// Ruta POST para crear un producto
router.post("/", roleMiddleware("ADMIN"), validate(productSchema), createProduct);

// Ruta GET para obtener todos los productos
router.get("/", roleMiddleware("ADMIN", "WAITER"), getAllProducts);

// Ruta GET para obtener un producto por su ID
router.get('/:id', roleMiddleware("ADMIN", "WAITER"), getProductById);

// Ruta PUT para actualizar un producto
router.put('/:id', roleMiddleware("ADMIN"), validate(updateProductSchema), updateProduct);

// Ruta DELETE para eliminar un producto
router.delete('/:id', roleMiddleware("ADMIN"), deleteProduct);

//----- Rutas de variantes, anidadas bajo un producto para crear, sueltas para editar/eliminar -----//

// Ruta POST para crear una variante
router.post('/:productId/variants', roleMiddleware("ADMIN"), validate(productVariantSchema), createProductVariant);

// ruta PUT para actualizar una variante
router.put('/variants/:id', roleMiddleware("ADMIN"), validate(updateProductVariantSchema), updateProductVariant);

// Ruta DELETE para eliminar una variante
router.delete('/variants/:id', roleMiddleware("ADMIN"), deleteProductVariant);

export default router;