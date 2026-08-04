// Importamos las librerias
import { Router } from "express";
import { validate } from "../middleware/validation";
import { authMiddleware, roleMiddleware } from "../middleware/auth";
import { employeeSchema, updateEmployeeSchema } from "../validators/employees";
import { createEmployee, deleteEmployee, getAllEmployees, getEmployeeById, updateEmployee } from "../controllers/EmployeesController";

// Iniciamos la instancia de router
const router = Router();

// Middleware de auth
router.use(authMiddleware);

// Middleware de rol, solo ADMIN puede administrar mesas
router.use(roleMiddleware("ADMIN"));

// Ruta POST para registrar el empleado
router.post("/", validate(employeeSchema), createEmployee);

// Ruta GET para obtener todos los empleados
router.get("/", getAllEmployees);

// Ruta GET para obtener un empleado por ID
router.get('/:id', getEmployeeById);

// Ruta PUT para actualizar un empleado
router.put('/:id', validate(updateEmployeeSchema), updateEmployee);

// Ruta DELETE para eliminar un empleado
router.delete('/:id', deleteEmployee);

// Exportamos
export default router;