// Importamos las librerias
import { z } from "zod";
import { createTableSchema, updateTableSchema } from "../validators/tables";

// Tipos para las entradas del formulario / peticiones HTTP
export type CreateTableInput = z.infer<typeof createTableSchema.shape.body>;
export type UpdateTableInput = z.infer<typeof updateTableSchema.shape.body>;

// Tipo completo de cómo luce una mesa en la Base de Datos (coincidiendo con Prisma)
export type TableResponse = {
  id: string;
  number: number;
  capacity: number;
  status: "AVAILABLE" | "OCCUPIED" | "RESERVED";
  zone: "INDOOR" | "OUTDOOR" | "TERRACE" | "BAR";
  createdAt: Date;
  updatedAt: Date;
};