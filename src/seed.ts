// Importamos las librerias
import "dotenv/config";
import colors from "colors";
import bcrypt from "bcrypt";
import prisma from "./lib/prisma";

// Funcion para insertar el admin a la DB
const seed = async () => {
    // Encriptamos el password
    const password = await bcrypt.hash('Marcocruz2001', 10);

    // Creamos el usuario en la DB
    await prisma.user.create({
        data: {
            name: "Marco",
            lastname: "Cruz",
            email: "marco.cruz@brewkoffee.com",
            password,
            role: "ADMIN",
            age: 24,
            schedule: "FULL"
        }
    });

    console.log(colors.green.bold("User created successfully"));
}

// Ejecua el seed y capturamos errores
seed().catch((err) => {
    console.error("An unexpected error occurred: ", err);
    process.exit(1);
})
