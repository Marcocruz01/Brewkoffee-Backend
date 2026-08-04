// Importamos las librerias
import { PrismaClient } from "../../generated/prisma";
import { PrismaPg } from "@prisma/adapter-pg";

// Creamos el adapter de PostgreSQL usando la URL de la conexion a la DB
const adapter = new PrismaPg({ 
    connectionString: process.env.DATABASE_URL as string
});

// Iniciamos el cliente Prisma con el adapter de pg
const prisma = new PrismaClient({ adapter });

// Exportamos la instanca
export default prisma;