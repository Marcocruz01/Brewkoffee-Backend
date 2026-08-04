// Importamos las librerias
import morgan from "morgan";
import express from "express";
import ordersRouter from "./routes/ordersRoutes";
import authRoutes from "./routes/authRoutes";
import tableRoutes from "./routes/tablesRoutes";
import paymentsRouter from "./routes/payments";
import profileRoutes from "./routes/profileRoutes";
import employeeRoutes from "./routes/employeesRoutes";
import categoryRoutes from "./routes/categoriesRoutes";
import productRoutes from "./routes/productsRoutes"; 

// Inicializamos la app con express
const app = express();

// Configuramos morgan en modo Dev
app.use(morgan("dev"));

// Middleware para que el servidor pueda entender el tipo json
app.use(express.json());

// Peticiones de las rutas para el auth
app.use("/api/auth", authRoutes)

// Peticiones de las rutas del perfil
app.use("/api/profile", profileRoutes);

// Peticiones de las rutas del empleado
app.use("/api/employees", employeeRoutes);

// Peticiones de las rutas de las mesas
app.use("/api/tables", tableRoutes);

// Peticiones de las rutas de las categorías
app.use("/api/categories", categoryRoutes);

// Peticiones de las rutas de los productos
app.use("/api/products", productRoutes);

// Peticiones de las rutas de las ordenes
app.use("/api/orders", ordersRouter);

// Peticiones para las rutas de pago
app.use("/api/payments", paymentsRouter);

// Exportamos la instancia
export default app;