// Importamos las librerias
import prisma from "../lib/prisma";
import { UpdateProfileInput } from "../validators/profile";

// Shape para el usuario 
const profileSelect = {
    id: true,
    name: true,
    lastname: true,
    email: true,
    role: true,
    age: true,
    schedule: true,
    createdAt: true,
} as const;

// Servicio para obtener los datos del usuario
export const getProfileService = async (userId: string) => {
    // Consultamos al usuario logeado 
    const user = await prisma.user.findUnique({
        where: {
            id: userId
        },
        select: profileSelect
    });

    // Validamos si no encontramos al usuario 
    if(!user) {
        throw new Error('User not found, try again later');
    }

    // Retornamos al usuario
    return user;
}

// Servicio para actualizar el perfil del usuario logueado
export const updateProfileService = async (userId: string, data: Partial<UpdateProfileInput>) => {
    // Si viene email nuevo, verificamos que no esté en uso por otro usuario
    if (data.email) {
        const existingUser = await prisma.user.findUnique({ where: { email: data.email } });
        if (existingUser && existingUser.id !== userId) {
            throw new Error("Email is already in use");
        }
    }

    const user = await prisma.user.update({
        where: { id: userId },
        data,
        select: profileSelect
    });

    return user;
}