// Importamos zod
import { z } from "zod";

// Schema para crear/actualizar una variante individual
export const productVariantSchema = z.object({
    body: z.object({
        name: z.string().min(1, "Variant name is required").trim(),
        price: z.coerce.number().positive("Price must be greater than 0"),
    })
});

// Schema para actualizar (todos los campos opcionales)
export const updateProductVariantSchema = z.object({
    body: productVariantSchema.shape.body.partial()
});

// Tipos
export type ProductVariantInput = z.infer<typeof productVariantSchema.shape.body>;
export type UpdateProductVariantInput = z.infer<typeof updateProductVariantSchema.shape.body>;