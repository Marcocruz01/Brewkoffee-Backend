// Importamos las librerias
import { z } from "zod";

// Definimos el schema de la categoria
export const categorySchema = z.object({
    body: z.object({
        name: z.string().min(1, "Category name is required").trim(),
    })
});

// Schema para la actualizacion
export const updateCategorySchema = z.object({
    body: categorySchema.shape.body.partial()
});

// Tipos
export type CategoryInput = z.infer<typeof categorySchema.shape.body>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema.shape.body>;