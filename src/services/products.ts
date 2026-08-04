// Importamos las librerias
import prisma from "../lib/prisma";
import { Product } from "../types/products";
import { ProductInput, UpdateProductInput } from "../validators/products";

// Select reutilizable para no repetirlo en cada método
const productSelect = {
    id: true,
    name: true,
    description: true,
    image: true,
    active: true,
    categoryId: true,
    category: {
        select: { id: true, name: true }
    },
    variants: {
        select: { id: true, name: true, price: true },
        orderBy: { price: "asc" as const }
    },
    createdAt: true,
    updatedAt: true,
}

// Servicio para registrar el producto (con sus variantes)
export const createProductService = async (data: ProductInput) => {
    const { name, description, image, active, categoryId, variants } = data;

    // Verificamos que la categoría exista
    const category = await prisma.category.findUnique({ where: { id: categoryId } });
    if (!category) {
        throw new Error("Category not found");
    }

    // Creamos el producto junto con sus variantes en una sola operación
    const product = await prisma.product.create({
        data: {
            name,
            description,
            image,
            active: active ?? true,
            categoryId,
            variants: {
                create: variants.map((v) => ({ name: v.name, price: v.price }))
            }
        },
        select: productSelect
    });

    return product;
}

// Servicio para obtener todos los productos
export const getAllProductsService = async () => {
    const products = await prisma.product.findMany({
        select: productSelect,
        orderBy: { createdAt: "desc" }
    });

    return products;
}

// Servicio para obtener un producto por ID
export const getProductByIdService = async (id: string) => {
    const product = await prisma.product.findUnique({
        where: { id },
        select: productSelect
    });

    if (!product) throw new Error('Product not found');

    return product;
}

// Servicio para actualizar los datos base del producto (sin variantes)
export const updateProductService = async (id: string, data: Partial<UpdateProductInput>) => {
    const existingProduct = await prisma.product.findUnique({ where: { id } });
    if (!existingProduct) {
        throw new Error("Product not found");
    }

    const { name, description, image, active, categoryId } = data;

    // Si se quiere cambiar la categoría, verificamos que exista
    if (categoryId) {
        const category = await prisma.category.findUnique({ where: { id: categoryId } });
        if (!category) {
            throw new Error("Category not found");
        }
    }

    const product = await prisma.product.update({
        where: { id },
        data: { name, description, image, active, categoryId },
        select: productSelect
    });

    return product;
}

// Servicio para eliminar un producto (sus variantes se eliminan en cascada)
export const deleteProductService = async (id: string) => {
    const existingProduct = await prisma.product.findUnique({ where: { id } });
    if (!existingProduct) {
        throw new Error("Product not found");
    }

    await prisma.product.delete({ where: { id } });

    return { id };
}