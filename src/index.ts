// Importamos las librerias
import "dotenv/config";
import colors from "colors";
import server from "./server";
import prisma from "./lib/prisma";

// Inicializamos el puerto del servidor
const port = process.env.PORT || 4000;

// Funcion para escuchar el puerto 
server.listen(port, () => {
    console.log(colors.cyan.bold(`REST API corriendo en puerto: ${port}`));
});

// Verifica la conexión inicial con la base de datos
prisma.$connect()
    .then(() => console.log(colors.yellow.bold("Database enlazada correctamente...")))
    .catch((err) => console.log(colors.red.bold("Error al conectar a la Databse: "), err))