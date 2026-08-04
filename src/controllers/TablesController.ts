// Importamos las librerias
import { Request, Response } from "express";
import { createTableSchema, updateTableSchema } from "../validators/tables";
import { errorResponse, successResponse } from "../utils/response";
import { createTableService, getAllTablesService, getTableByIdService, updateTableService, deleteTableService } from "../services/tables";

// Controlador POST para registrar una mesa
export const createTable = async (req: Request, res: Response) => {
    try {
        // Validamos el req con zod
        const validatedData = createTableSchema.parse({ body: req.body });
        // Hacemos la peticion al servicio
        const data = await createTableService(validatedData.body);
        // Enviamos respuesta de exito
        successResponse(res, data, "Table registered successfully");
    } catch (error) {
        // Mostramos respuesta de error si falla la peticion
        errorResponse(res, error.message, 400);
    }
}

// Controlador GET para obtener todas las mesas
export const getAllTables = async (req: Request, res: Response) => {
    try {
        // Hacemos la peticion al servicio
        const data = await getAllTablesService();
        // Enviamos respuesta de exito
        successResponse(res, data, "Tables retrieved successfully");
    } catch (error) {
        // Mostramos respuesta de error si falla la peticion
        errorResponse(res, error.message, 400);
    }
}

// Controlador GET para obtener una mesa por ID
export const getTableById = async (req: Request<{ id: string }>, res: Response) => {
    try {
        // Obtenemos el ID de req.params
        const { id } = req.params;
        // Llamamos al servicio para obtener la mesa por su ID
        const data = await getTableByIdService(id);
        // Enviamos respuesta de exito
        successResponse(res, data, "Table retrieved successfully");
    } catch (error) {
        // Mostramos respuesta de error si falla la peticion
        errorResponse(res, error.message, 404);
    }
}

// Controlador PUT para actualizar una mesa
export const updateTable = async (req: Request<{ id: string }>, res: Response) => {
    try {
        // Obtenemos el ID de req.params
        const { id } = req.params;
        // Validamos el req
        const validatedData = updateTableSchema.parse({ body: req.body });
        // Llamamos al servicio para actualizar la mesa
        const data = await updateTableService(id, validatedData.body);
        // Enviamos respuesta de exito
        successResponse(res, data, "Table updated successfully");
    } catch (error) {
        // Mostramos respuesta de error si falla la peticion
        errorResponse(res, error.message, 400);
    }
}

// Controlador DELETE para eliminar una mesa
export const deleteTable = async (req: Request<{ id: string }>, res: Response) => {
    try {
        // Obtenemos el ID de req.params
        const { id } = req.params;
        // Llamamos al servicio para eliminar la mesa
        const data = await deleteTableService(id);
        // Enviamos respuesta de exito
        successResponse(res, data, "Table deleted successfully");
    } catch (error) {
        // Mostramos respuesta de error si falla la peticion
        errorResponse(res, error.message, 400);
    }
}