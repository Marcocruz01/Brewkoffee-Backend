// Importamos las librerias
import { Request, Response } from "express";
import { errorResponse, successResponse } from "../utils/response";
import { createProductService, deleteProductService, getAllProductsService, getProductByIdService, updateProductService } from "../services/products";

// Controlador POST para registrar el producto
export const createProduct = async (req: Request, res: Response) => {
    try {
        const data = await createProductService(req.body);
        successResponse(res, data, "Product created successfully");
    } catch (error) {
        errorResponse(res, error.message, 400);
    }
}

// Controlador GET para obtener todos los productos
export const getAllProducts = async (req: Request, res: Response) => {
    try {
        const data = await getAllProductsService();
        successResponse(res, data, "Products retrieved successfully");
    } catch (error) {
        errorResponse(res, error.message, 400);
    }
}

// Controlador GET para obtener un producto por ID
export const getProductById = async (req: Request<{ id: string }>, res: Response) => {
    try {
        const { id } = req.params;
        const data = await getProductByIdService(id);
        successResponse(res, data, 'Product obtained successfully');
    } catch (error) {
        errorResponse(res, error.message, 404);
    }
}

// Controlador PUT para actualizar un producto
export const updateProduct = async (req: Request<{ id: string }>, res: Response) => {
    try {
        const { id } = req.params;
        const data = await updateProductService(id, req.body);
        successResponse(res, data, "Product updated successfully");
    } catch (error) {
        errorResponse(res, error.message, 400);
    }
}

// Controlador DELETE para eliminar un producto
export const deleteProduct = async (req: Request<{ id: string }>, res: Response) => {
    try {
        const { id } = req.params;
        const data = await deleteProductService(id);
        successResponse(res, data, "Product deleted successfully");
    } catch (error) {
        errorResponse(res, error.message, 400);
    }
}