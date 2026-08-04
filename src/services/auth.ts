// Importamos las librerias
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "../lib/prisma";
import { LoginInput } from "../types/auth";
import { generateResetToken, generateTokenExpiry, isTokenExpired } from "../utils/token";
import { sendResetPasswordEmail } from "../utils/email";

// Servicio del login 
export const loginService = async ({ email, password }: LoginInput) => {
    // Buscamos al usuario por su email en la base de datos
    const user = await prisma.user.findUnique({ where: { email } });
    // Hacemos la validacion 
    if (!user) throw new Error("Incorrect credentials. Please check your information and try again");

    // Validamos el password del form con el de la DB
    const validPassword = await bcrypt.compare(password, user.password);
    // Hacemos la validacion
    if (!validPassword) throw new Error("Incorrect credentials. Please check your information and try again");

    // Si todo pasa entonces generamos un JWT con un tiempo de expiracion
    const token = jwt.sign(
        // Payload del token
        { id: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET as string,
        { expiresIn: "8h" }
    );

    // Retornamos el token y los datos del usuario
    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            lastname: user.lastname,
            email: user.email,
            role: user.role
        }
    }
}

// Servicio para cambiar el password - manda email
export const forgotPasswordService = async (email: string) => {
    // Buscamos al usuario por su email en la base de datos
    const user = await prisma.user.findUnique({ where: { email } });

    // Si no existe, salimos de la función sin levantar sospechas
    if (!user) return;

    // Generamos un token seguro y su fecha de expiracion si existe el usuario 
    const resetToken = generateResetToken();
    const resetTokenExpiry = generateTokenExpiry();

    // Guardamos el token y la fecha de expiracion en la db
    await prisma.user.update({
        where: {
            email
        },
        data: {
            resetToken,
            resetTokenExpiry,
            resetAttempts: 0
        }
    });

    // Enviamos el email con el link para restablecer el password
    await sendResetPasswordEmail(email, resetToken);
    return true;
}

// Servicio para validar el PIN desde la pantalla de Chakra UI
export const validateTokenService = async (email: string, token: string) => {
    // Buscamos al usuario por su email
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new Error("Invalid token");

    // Si no hay token activo en la DB, rebotamos de inmediato
    if (!user.resetToken) {
        throw new Error("Invalid token"); 
    }

    // Si ya superó el límite de intentos, lo frenamos de inmediato
    if (user.resetAttempts >= 3) {
        throw new Error("Too many failed attempts. This code has been blocked.");
    }

    // Si el token no coincide, sumamos un intento fallido
    if (user.resetToken !== token) {
        const updatedUser = await prisma.user.update({
            where: { id: user.id },
            data: { resetAttempts: { increment: 1 } }
        });

        const maxAttempts = 3;
        const remainingAttempts = maxAttempts - updatedUser.resetAttempts;

        if (remainingAttempts <= 0) {
            // Quemamos el token definitivamente y reiniciamos el contador a 0
            await prisma.user.update({
                where: { id: user.id },
                data: { resetToken: null, resetTokenExpiry: null, resetAttempts: 0 }
            });
            throw new Error("Too many failed attempts. This code has been blocked.");
        }

        // Lanzar error de los intentos
        throw new Error(`Invalid token. Remaining attempts: ${remainingAttempts}`);
    }

    // Verificamos si ya pasaron los 15 minutos
    if (!user.resetTokenExpiry || isTokenExpired(user.resetTokenExpiry)) {
        await prisma.user.update({
            where: { id: user.id },
            data: { resetToken: null, resetTokenExpiry: null, resetAttempts: 0 }
        });
        throw new Error("The token has expired");
    }

    return true;
}

// Servicio definitivo para cambiar la contraseña (recibe email, token y el nuevo password)
export const resetPasswordService = async (email: string, token: string, password: string) => {
    // Buscamos al usuario en la DB
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new Error("Invalid token");

    // Validamos los intentos
    if (user.resetAttempts >= 3) {
        throw new Error("Too many failed attempts. This code has been blocked.");
    }

    // Doble verificación: que el token siga siendo el correcto
    if (user.resetToken !== token) {
        const updatedUser = await prisma.user.update({
            where: { id: user.id },
            data: { resetAttempts: { increment: 1 } }
        });

        if (updatedUser.resetAttempts >= 3) {
            await prisma.user.update({
                where: { id: user.id },
                data: { resetToken: null, resetTokenExpiry: null, resetAttempts: 0 }
            });
            throw new Error("Too many failed attempts. This code has been blocked.");
        }
        throw new Error("Invalid token");
    }

    if (!user.resetTokenExpiry || isTokenExpired(user.resetTokenExpiry)) {
        throw new Error("The token has expired");
    }

    // Todo OK: Encriptamos y actualizamos todo limpiando el token de la DB
    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.user.update({
        where: { id: user.id },
        data: {
            password: hashedPassword,
            resetToken: null,
            resetTokenExpiry: null,
            resetAttempts: 0
        }
    });

    return { email: user.email };
}