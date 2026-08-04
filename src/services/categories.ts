// Importamos las librerias
import prisma from "../lib/prisma";
import { CategoryInput } from "../validators/categories";

// Servicio para crear la categoria
export const createCategoryService = async (data: CategoryInput) => {
    const { name } = data;

    const existingCategory = await prisma.category.findUnique({ where: { name } });
    if (existingCategory) {
        throw new Error("A category with this name already exists, please try another one");
    }

    const category = await prisma.category.create({
        data: { name },
        select: { id: true, name: true, createdAt: true }
    });

    return category;
}

// Servicio para obtener todas las categorias
export const getAllCategoriesService = async () => {
    const categories = await prisma.category.findMany({
        select: {
            id: true,
            name: true,
            createdAt: true,
            _count: { select: { products: true } }
        },
        orderBy: { createdAt: "desc" }
    });

    return categories;
}

// Servicio para traernos una categoria
export const getCategoryByIdService = async (id: string) => {
    const category = await prisma.category.findUnique({
        where: { id },
        select: {
            id: true,
            name: true,
            createdAt: true,
            _count: { select: { products: true } }
        }
    });

    if (!category) throw new Error('Category not found');

    return category;
}

// Servicio para actualizar una categoria
export const updateCategoryService = async (id: string, data: Partial<CategoryInput>) => {
    const existingCategory = await prisma.category.findUnique({ where: { id } });
    if (!existingCategory) {
        throw new Error("Category not found");
    }

    const { name } = data;

    if (name && name !== existingCategory.name) {
        const nameInUse = await prisma.category.findUnique({ where: { name } });
        if (nameInUse) {
            throw new Error("A category with this name already exists, please try another one");
        }
    }

    const category = await prisma.category.update({
        where: { id },
        data: { name },
        select: { id: true, name: true, createdAt: true }
    });

    return category;
}

// Servicio para eliminar alguna categoria
export const deleteCategoryService = async (id: string) => {
    const existingCategory = await prisma.category.findUnique({
        where: { id },
        include: { _count: { select: { products: true } } }
    });

    if (!existingCategory) {
        throw new Error("Category not found");
    }

    if (existingCategory._count.products > 0) {
        throw new Error("This category has products assigned, please reassign or delete them first");
    }

    await prisma.category.delete({ where: { id } });

    return { id };
}