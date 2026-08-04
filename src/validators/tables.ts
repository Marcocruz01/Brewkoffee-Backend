// Importamos las librerias
import { z } from "zod";

// Zonas y estados validos
export const validZones = ["INDOOR", "OUTDOOR", "TERRACE", "BAR"] as const;
export const validStatus = ["AVAILABLE", "OCCUPIED", "RESERVED"] as const; 

// Schema para validar la creacion de la mesa
export const createTableSchema = z.object({
    body: z.object({
        // Si no se envía el valor, se dispara el error de tipo
        number: z.number({
            error: "Table number is required and must be a valid number"
        })
        .int("Table number must be an integer")
        .positive("Table number must be greater than 0"),

        // Lo mismo para la capacidad de la mesa
        capacity: z.number({
            error: "Capacity is required and must be a valid number"
        })
        .int("Capacity must be an integer")
        .positive("Capacity must be at least 1 person"),

        status: z.enum(validStatus, {
            message: "Invalid table status selection"
        }).optional(),

        // La zona es obligatoria y estricta según tu enum TableZone
        zone: z.enum(validZones, {
            message: "Table zone is required and must be a valid selection"
        })
    })
});

// Schema para actualizar las mesas
export const updateTableSchema = z.object({
    body: createTableSchema.shape.body.partial()
});

// Tipos inferidos listos para usar en tus rutas o componentes
export type Table = z.infer<typeof createTableSchema.shape.body>;
export type UpdateTable = z.infer<typeof updateTableSchema.shape.body>;