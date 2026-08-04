// Importamos las librerias
import { Request, Response } from "express";
import { errorResponse, successResponse } from "../utils/response";
import { forgotPasswordService, loginService, resetPasswordService, validateTokenService } from "../services/auth";

// Controlador POST para el login
export const login = async (req: Request, res: Response) => {
    try {
        const { token, user } = await loginService(req.body);

        // Almacenamos el token en una Cookie HttpOnly Segura
        res.cookie("BREWKOFFEE_TOKEN", token, {
            httpOnly: true, // Bloquea que scripts maliciosos de JS lean el token 
            secure: process.env.NODE_ENV === "production", // Solo se envía por HTTPS en producción
            sameSite: "strict", // Evita ataques CSRF protegiendo el contexto de la cookie
            maxAge: 8 * 60 * 60 * 1000 // Expira en 8 horas
        });

        // Al frontend solo le regresamos los datos del usuario. El token viaja oculto en las cabeceras.
        successResponse(res, { token, user }, "Welcome to the system", 200);
    } catch (error: any) {
        errorResponse(res, error.message, 401);
    }
}

// Controlador POST para cerrar la sesion
export const logout = async (req: Request, res: Response) => {
    try {
        // Ahora sí, limpiamos la cookie real que creamos en el login
        res.clearCookie("BREWKOFFEE_TOKEN", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/"
        });

        successResponse(res, null, "Leaving the system");
    } catch (error: any) {
        errorResponse(res, error.message, 500);
    }
}

// Controlador para mandar email para restablecer password
export const forgotPassword = async (req: Request, res: Response) => {
    try {
        // Extraemos el email del body
        const { email } = req.body;
        
        // Mandamos llamar el servicio 
        await forgotPasswordService(email);

        // Mostramos mensaje de exito 
        successResponse(res, null, "If the email address is registered, you will receive a link in your email to reset it shortly");
    } catch (error: any) {
        // Mostramos un mensaje de error
        errorResponse(res, error.message, 500);
    }
}

// Controlador para validar el PIN antes de mostrar el formulario de passwords
export const validateToken = async (req: Request, res: Response) => {
    try {
        // Extraemos email y token
        const { email, token } = req.body;

        // LLamamos al servicio
        await validateTokenService(email, token);
        
        // Mostramos mensaje de exito 
        successResponse(res, null, "Valid token. You can now change your password.");
    } catch (error: any) {
        // Mostramos un mensaje de error
        errorResponse(res, error.message, 400);
    }
}

// Controlador POST para restablecer el password, validar password nuevo
export const resetPassword = async (req: Request, res: Response) => {
    try {
        // Extraemos el token, email y password
        const { email, token, password } = req.body;

        // Llamamos al servicio
        await resetPasswordService(email, token, password);

        // Mostramos mensaje de exito 
        successResponse(res, null, "Password successfully updated. You can now log in.");
    } catch (error: any) {
        // Mostramos un mensaje de error
        errorResponse(res, error.message, 400);
    }
}