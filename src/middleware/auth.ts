// Importamos las librerias
import jwt from 'jsonwebtoken';
import { JwtPayload } from '../types/auth';
import { errorResponse } from '../utils/response';
import { Request, Response, NextFunction } from 'express';

// Extendemos el tipo Request de Express para agregar el usuario autenticado
export interface AuthRequest extends Request {
  user?: JwtPayload;
}

// Middleware que verifica que la petición tenga un JWT válido
export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
    // Extrae el token del header Authorization ("Bearer <token>")
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.split(' ')[1] : undefined;

    // Si no hay token rechaza la petición con 401
    if (!token) return errorResponse(res, 'Token is required', 401);

    // Validamos que el secreto exista en el entorno antes de usarlo
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
        return errorResponse(res, 'Internal server error', 500);
    }

    try {
        // Verifica y decodifica el token con la clave secreta
        const payload = jwt.verify(token, jwtSecret) as JwtPayload;

        // Adjunta el payload del usuario al objeto request para usarlo después
        req.user = payload;

        // Continúa al siguiente middleware o controlador
        next();

    } catch (error) {
        // Si el token es inválido o expiró rechaza con 401
        errorResponse(res, 'Invalid token', 401);
    }
}

// Middleware que valida que el usuario tenga uno de los roles permitidos
export const roleMiddleware = (...roles: string[]) => {
    // Retorna un middleware que verifica el rol del usuario
    return (req: AuthRequest, res: Response, next: NextFunction) => {

        // Si el rol del usuario no está en la lista de roles permitidos rechaza con 403
        if (!roles.includes(req.user?.role ?? '')) {
            return errorResponse(res, 'You don`t have permissions', 403);
        }

        // Si el rol es válido continúa al controlador
        next();
    }
}