// Importamos las librerias
import { Response } from "express";

// Respuesta de exito
export const successResponse = (res: Response, data: any, message: string = 'Successfully', status = 200) => {
    return res.status(status).json({
        ok: true,
        message,
        data
    });
}

// Respuesta de error
export const errorResponse = (res: Response, message: string = 'An unexpected error occurred', status = 500) => {
    return res.status(status).json({
        ok: false,
        message
    });
}