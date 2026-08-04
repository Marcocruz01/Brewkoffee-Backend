// Importamos las librerias
import prisma from "../lib/prisma";
import { ProductVariantInput, UpdateProductVariantInput } from "../validators/productVariants";

// Servicio para agregar una variante a un producto existente
export const createProductVariantService = async (productId: string, data: ProductVariantInput) => {
    // Verificamos que el producto exista
    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) {
        throw new Error("Product not found");
    }

    const variant = await prisma.productVariant.create({
        data: {
            name: data.name,
            price: data.price,
            productId,
        },
        select: { id: true, name: true, price: true, productId: true, createdAt: true }
    });

    return variant;
}

// Servicio para actualizar una variante
export const updateProductVariantService = async (id: string, data: Partial<UpdateProductVariantInput>) => {
    const existingVariant = await prisma.productVariant.findUnique({ where: { id } });
    if (!existingVariant) {
        throw new Error("Variant not found");
    }

    const variant = await prisma.productVariant.update({
        where: { id },
        data: { name: data.name, price: data.price },
        select: { id: true, name: true, price: true, productId: true, updatedAt: true }
    });

    return variant;
}

// Servicio para eliminar una variante
export const deleteProductVariantService = async (id: string) => {
    const existingVariant = await prisma.productVariant.findUnique({
        where: { id },
        include: { product: { include: { _count: { select: { variants: true } } } } }
    });

    if (!existingVariant) {
        throw new Error("Variant not found");
    }

    // Evitamos que un producto se quede sin ninguna variante
    if (existingVariant.product._count.variants <= 1) {
        throw new Error("A product must have at least one variant. Add another variant before deleting this one");
    }

    await prisma.productVariant.delete({ where: { id } });

    return { id };
}