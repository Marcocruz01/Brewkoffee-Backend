// Importamos zod
import { z } from "zod";

// Schema para una variante individual (usado dentro de la creación del producto)
const variantSchema = z.object({
    name: z.string().min(1, "Variant name is required").trim(),
    price: z.coerce.number().positive("Price must be greater than 0"),
});

// Schema para validar el formulario de creación
export const productSchema = z.object({
    body: z.object({
        name: z.string().min(1, "Product name is required").trim(),
        description: z.string().trim().optional(),
        image: z.string().url("Image must be a valid URL").optional(),
        active: z.coerce.boolean().optional(),
        categoryId: z.string().uuid("Invalid category"),

        // Un producto debe tener al menos una variante con precio
        variants: z.array(variantSchema).min(1, "At least one variant with a price is required"),
    })
});

// Schema para actualizar 
export const updateProductSchema = z.object({
    body: productSchema.shape.body.omit({ variants: true }).partial()
});

// Tipos
export type ProductInput = z.infer<typeof productSchema.shape.body>;
export type UpdateProductInput = z.infer<typeof updateProductSchema.shape.body>;