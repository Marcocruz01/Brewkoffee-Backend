// Importamos las librerias
import { Request, Response } from "express";
import { errorResponse, successResponse } from "../utils/response";
import { createCategoryService, deleteCategoryService, getAllCategoriesService, getCategoryByIdService, updateCategoryService } from "../services/categories";

// Conttrolador POST para crear la categoria
export const createCategory = async (req: Request, res: Response) => {
    try {
        const data = await createCategoryService(req.body);
        successResponse(res, data, "Category created successfully");
    } catch (error) {
        errorResponse(res, error.message, 400);
    }
}

// COntrolador GET para obtener todas las categorias
export const getAllCategories = async (req: Request, res: Response) => {
    try {
        const data = await getAllCategoriesService();
        successResponse(res, data, "Categories retrieved successfully");
    } catch (error) {
        errorResponse(res, error.message, 400);
    }
}

// Controlador GET para obtener una categoria por su id
export const getCategoryById = async (req: Request<{ id: string }>, res: Response) => {
    try {
        const { id } = req.params;
        const data = await getCategoryByIdService(id);
        successResponse(res, data, 'Category obtained successfully');
    } catch (error) {
        errorResponse(res, error.message, 404);
    }
}

// Controlador PUT para actualizar una categoria
export const updateCategory = async (req: Request<{ id: string }>, res: Response) => {
    try {
        const { id } = req.params;
        const data = await updateCategoryService(id, req.body);
        successResponse(res, data, "Category updated successfully");
    } catch (error) {
        errorResponse(res, error.message, 400);
    }
}

// Controlador DELETE para eliminar una categoria
export const deleteCategory = async (req: Request<{ id: string }>, res: Response) => {
    try {
        const { id } = req.params;
        const data = await deleteCategoryService(id);
        successResponse(res, data, "Category deleted successfully");
    } catch (error) {
        errorResponse(res, error.message, 400);
    }
}