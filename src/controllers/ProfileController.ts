// Importamos las libreias
import { Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { errorResponse, successResponse } from "../utils/response";
import { getProfileService, updateProfileService } from "../services/profile";

// Controlador GET para obtener los datos del perfil de usuario
export const getProfile = async (req: AuthRequest, res: Response) => {
    try {
        if (!req.user) return errorResponse(res, 'Not authenticated', 401);

        const user = await getProfileService(req.user.id);
        successResponse(res, user, 'Successfully obtained profile', 200);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Error getting profile';
        errorResponse(res, message, 400);
    }
}

// Controlador PUT para actualizar el perfil del usuario logueado
export const updateProfile = async (req: AuthRequest, res: Response) => {
    try {
        if (!req.user) return errorResponse(res, 'Not authenticated', 401);

        const user = await updateProfileService(req.user.id, req.body);
        successResponse(res, user, 'Profile updated successfully', 200);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Error updating profile';
        errorResponse(res, message, 400);
    }
}