// Importamos las librerias
import { Router } from "express";
import { validate } from "../middleware/validation";
import { forgotPassword, login, logout, resetPassword, validateToken } from "../controllers/AuthController";
import { loginSchema, forgotPasswordSchema, resetPasswordSchema, validateTokenSchema } from "../validators/auth";

// Instanciamos el router de express
const router = Router();

// Ruta para iniciar sesion
router.post('/login', validate(loginSchema), login);

// Ruta para cerrar sesion
router.post("/", logout);

// Ruta para solicitar el cambio de password
router.post("/forgot-password", validate(forgotPasswordSchema), forgotPassword);

// Ruta para validar el PIN que escribe en los inputs de Chakra
router.post('/validate-token', validate(validateTokenSchema), validateToken);

// Ruta final para cambiar la contraseña (usando el schema secuencial superRefine que hicimos)
router.post('/reset-password', validate(resetPasswordSchema), resetPassword);

// Exportamos la instancia 
export default router;