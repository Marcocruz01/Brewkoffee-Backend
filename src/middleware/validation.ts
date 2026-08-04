// Importamos las librerias
import { Request, Response, NextFunction } from 'express';
import { ZodError, ZodTypeAny } from 'zod';

export const validate = (schema: ZodTypeAny) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            // Validamos todo el contexto de la petición Express con Zod
            schema.parse({
                body: req.body,
                query: req.query,
                params: req.params,
            });

            // Si no hay errores, avanzamos al controlador
            return next();
        } catch (error) {
            // Si el error fue causado por una validación fallida de Zod
            if (error instanceof ZodError) {
                return res.status(400).json({
                    ok: false,
                    errors: error.issues.map(e => ({
                        field: e.path[e.path.length - 1],
                        message: e.message
                    }))
                });
            }

            // Error inesperado en el servidor
            return res.status(500).json({
                ok: false,
                message: 'Internal server error'
            });
        }
    };
};