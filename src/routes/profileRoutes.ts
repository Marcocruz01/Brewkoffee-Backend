// Importamos las librerias
import { Router } from "express";
import { authMiddleware } from "../middleware/auth";
import { getProfile, updateProfile } from "../controllers/ProfileController";
import { validate } from "../middleware/validation";
import { updateProfileSchema } from "../validators/profile";

// Instanciamos el router de express
const router = Router();

// Middleware de auth
router.use(authMiddleware);

// Ruta para obtener al perfl 
router.get("/", getProfile);

// Ruta PUT para actualizar el perfil
router.put("/", validate(updateProfileSchema), updateProfile);

// Exportamos la instancia 
export default router;