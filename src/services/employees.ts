// Importamos las librerias
import bcrypt from "bcrypt";
import prisma from "../lib/prisma";
import { EmployeeInput } from "../validators/employees";

// Servicio para registrar al empleado
export const createEmployeeService = async (data: EmployeeInput) => {
    // Realizamos el destructuring
    const { name, lastname, email, password, role, age, schedule } = data;

    // Realizamos una consulta para verificar que el email no este en uso
    const existingUser = await prisma.user.findUnique({ where: { email }});
    // Entramos a la validacion
    if(existingUser) {
        throw new Error("The email address is already registered, please try another one");
    }
    
    // Si todo pasa encriptamos el password
    const hashPassword = await bcrypt.hash(password, 10);

    // Creamos el user con los datos
    const employee = await prisma.user.create({
        data: {
            name, 
            lastname,
            email,
            password: hashPassword,
            role,
            age,
            schedule
        },
        select: {
            id: true,
            name: true, 
            lastname: true,
            email: true,
            role: true,
            age: true,
            schedule: true,
            createdAt: true
        }
    });

    // retornamos el empleado
    return employee;
}

// Servicio para obtener todos los empleados
export const getAllEmployeesService = async () => {
    // Obtenemos todos los empleados
    const employees = await prisma.user.findMany({
        where: {
            role: { not: "ADMIN"}
        },
        select: {
            id: true,
            name: true,
            lastname: true,
            email: true,
            role: true,
            age: true,
            schedule: true,
            createdAt: true
        },
        orderBy: { createdAt: "desc"}
    });

    // Retornamos los empleados
    return employees;
}

// Servicio para obtener un empleado por ID
export const getEmployeeByIdService = async (id: string) => {
    const employee = await prisma.user.findUnique({
        where: { id },
        select: {
            id: true,
            name: true,
            lastname: true,
            email: true,
            role: true,
            age: true,
            schedule: true,
            createdAt: true,
        }
    });

    // Si no se encuentra al empleado mandar mensaje de error
    if (!employee) throw new Error('Employee not found');

    // Retornamos el empleado
    return employee;
}

// Servicio para actualizar un empleado
export const updateEmployeeService = async (id: string, data: Partial<EmployeeInput>) => {
    // Verificamos que el empleado exista
    const existingEmployee = await prisma.user.findUnique({ where: { id } });
    // Entramos a la validacion
    if (!existingEmployee) {
        throw new Error("Employee not found");
    }

    // Realizamos el destructuring
    const { name, lastname, email, password, role, age, schedule } = data;

    // Si se quiere actualizar el email, verificamos que no este en uso por otro usuario
    if (email && email !== existingEmployee.email) {
        const emailInUse = await prisma.user.findUnique({ where: { email } });
        // Entramos a la validacion
        if (emailInUse) {
            throw new Error("The email address is already registered, please try another one");
        }
    }

    // Si se quiere actualizar el password, lo encriptamos
    const hashPassword = password ? await bcrypt.hash(password, 10) : undefined;

    // Actualizamos el empleado con los datos recibidos
    const employee = await prisma.user.update({
        where: { id },
        data: {
            name,
            lastname,
            email,
            password: hashPassword,
            role,
            age,
            schedule
        },
        select: {
            id: true,
            name: true,
            lastname: true,
            email: true,
            role: true,
            age: true,
            schedule: true,
            createdAt: true
        }
    });

    // Retornamos el empleado actualizado
    return employee;
}

// Servicio para eliminar un empleado
export const deleteEmployeeService = async (id: string) => {
    // Verificamos que el empleado exista
    const existingEmployee = await prisma.user.findUnique({ where: { id } });
    // Entramos a la validacion
    if (!existingEmployee) {
        throw new Error("Employee not found");
    }

    // Eliminamos el empleado
    await prisma.user.delete({ where: { id } });

    // Retornamos confirmacion
    return { id };
}