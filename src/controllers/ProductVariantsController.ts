// Importamos las librerias
import { Request, Response } from "express";
import { errorResponse, successResponse } from "../utils/response";
import { createProductVariantService, deleteProductVariantService, updateProductVariantService } from "../services/productVariants";

// Controlador POST para agregar una variante a un producto
export const createProductVariant = async (req: Request<{ productId: string }>, res: Response) => {
    try {
        const { productId } = req.params;
        const data = await createProductVariantService(productId, req.body);
        successResponse(res, data, "Variant added successfully");
    } catch (error) {
        errorResponse(res, error.message, 400);
    }
}

// Controlador PUT para actualizar una variante
export const updateProductVariant = async (req: Request<{ id: string }>, res: Response) => {
    try {
        const { id } = req.params;
        const data = await updateProductVariantService(id, req.body);
        successResponse(res, data, "Variant updated successfully");
    } catch (error) {
        errorResponse(res, error.message, 400);
    }
}

// Controlador DELETE para eliminar una variante
export const deleteProductVariant = async (req: Request<{ id: string }>, res: Response) => {
    try {
        const { id } = req.params;
        const data = await deleteProductVariantService(id);
        successResponse(res, data, "Variant deleted successfully");
    } catch (error) {
        errorResponse(res, error.message, 400);
    }
}