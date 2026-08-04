// Importamos las librerias
import prisma from "../lib/prisma";
import { Table, UpdateTable } from "../validators/tables";

// Servicio para crear una mesa
export const createTableService = async (data: Table) => {
    // Realizamos el destructuring
    const { number, capacity, zone, status } = data;

    // Verificamos que el numero de mesa no este en uso
    const existingTable = await prisma.table.findUnique({ where: { number } });
    
    // Entramos a la validacion
    if (existingTable) {
        throw new Error("The table number is already in use, please try another one");
    }

    // Creamos la mesa con los datos
    const table = await prisma.table.create({
        data: {
            number,
            capacity,
            zone,
            status: status ?? "AVAILABLE"
        }
    });

    // Retornamos la mesa
    return table;
}

// Servicio para obtener todas las mesas
export const getAllTablesService = async () => {
    // Obtenemos todas las mesas
    const tables = await prisma.table.findMany({
        orderBy: { number: "asc" }
    });

    // Retornamos las mesas
    return tables;
}

// Servicio para obtener una mesa por ID
export const getTableByIdService = async (id: string) => {
    // Buscamos la mesa por ID
    const table = await prisma.table.findUnique({ where: { id } });

    // Si no se encuentra la mesa mandamos error
    if (!table) throw new Error("Table not found");

    // Retornamos la mesa
    return table;
}

// Servicio para actualizar una mesa
export const updateTableService = async (id: string, data: UpdateTable) => {
    // Verificamos que la mesa exista
    const existingTable = await prisma.table.findUnique({ where: { id } });
    // Entramos a la validacion
    if (!existingTable) {
        throw new Error("Table not found");
    }

    // Realizamos el destructuring
    const { number, capacity, zone, status } = data;

    // Si se quiere actualizar el numero, verificamos que no este en uso por otra mesa
    if (number && number !== existingTable.number) {
        const numberInUse = await prisma.table.findUnique({ where: { number } });
        // Entramos a la validacion
        if (numberInUse) {
            throw new Error("The table number is already in use, please try another one");
        }
    }

    // Actualizamos la mesa con los datos recibidos
    const table = await prisma.table.update({
        where: { id },
        data: {
            number,
            capacity,
            zone,
            status
        }
    });

    // Retornamos la mesa actualizada
    return table;
}

// Servicio para eliminar una mesa
export const deleteTableService = async (id: string) => {
    // Verificamos que la mesa exista
    const existingTable = await prisma.table.findUnique({ where: { id } });
    // Entramos a la validacion
    if (!existingTable) {
        throw new Error("Table not found");
    }

    // Eliminamos la mesa
    await prisma.table.delete({ where: { id } });

    // Retornamos confirmacion
    return { id };
}