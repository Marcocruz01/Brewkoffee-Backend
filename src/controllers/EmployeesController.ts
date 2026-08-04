// Importamos las librerias
import { Request, Response } from "express";
import { errorResponse, successResponse } from "../utils/response";
import { createEmployeeService, deleteEmployeeService, getAllEmployeesService, getEmployeeByIdService, updateEmployeeService } from "../services/employees";

// Controlador POST para registrar al empleado 
export const createEmployee = async (req: Request, res: Response) => {
    try {
        // Hacemos la peticion al servicio
        const data = await createEmployeeService(req.body);
        // Enviamos respuesta de exito
        successResponse(res, data, "Employee registered successfully");
    } catch (error) {
        // Mostramos respuesta de error si falla la peticion
        errorResponse(res, error.message, 400);
    }
}

// Controlador GET para obtener todos los empleados
export const getAllEmployees = async (req: Request, res: Response) => {
    try {
        // Hacemos la peticion al servicio
        const data = await getAllEmployeesService();
        // Enviamos respuesta de exito
        successResponse(res, data, "Employees retrieved successfully");
    } catch (error) {
        // Mostramos respuesta de error si falla la peticion
        errorResponse(res, error.message, 400);
    }
}

// Controlador GET para obtener un empleado por ID
export const getEmployeeById = async (req: Request<{ id: string }>, res: Response) => {
    try {
        // Obtenemos el ID de req.params
        const { id } = req.params;
        // Llamamos al servicio para obtener un empleado por su ID
        const data = await getEmployeeByIdService(id);
        // Enviamos una respuesta de exito si todo sale bien
        successResponse(res, data, 'Employee obtained successfully');
    } catch (error) {
        // Mostrasmos mensaje de error si falla la peticion
        errorResponse(res, error.message, 404);
    }
}

// Controlador PUT para actualizar un empleado
export const updateEmployee = async (req: Request<{ id: string }>, res: Response) => {
    try {
        // Obtenemos el ID de req.params
        const { id } = req.params;
        // Llamamos al servicio para actualizar el empleado
        const data = await updateEmployeeService(id, req.body);
        // Enviamos respuesta de exito
        successResponse(res, data, "Employee updated successfully");
    } catch (error) {
        // Mostramos respuesta de error si falla la peticion
        errorResponse(res, error.message, 400);
    }
}

// Controlador DELETE para eliminar un empleado
export const deleteEmployee = async (req: Request<{ id: string }>, res: Response) => {
    try {
        // Obtenemos el ID de req.params
        const { id } = req.params;
        // Llamamos al servicio para eliminar el empleado
        const data = await deleteEmployeeService(id);
        // Enviamos respuesta de exito
        successResponse(res, data, "Employee deleted successfully");
    } catch (error) {
        // Mostramos respuesta de error si falla la peticion
        errorResponse(res, error.message, 400);
    }
}