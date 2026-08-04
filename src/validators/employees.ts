// Importamos zod
import { z } from "zod";

// Roles 
const roles = ["ADMIN", "WAITER", "KITCHEN"] as const;
// Turnos
const turnos = ["MORNING", "EVENING", "FULL"] as const;

// Schema para validar el formualrio
export const employeeSchema = z.object({
    body: z.object({
        name: z.string().min(1, "First name is required").trim(),
        lastname: z.string().min(1, "Last name is required").trim(),
        email: z.string().email("Invalid email address").trim(),
        password: z.string().min(8, "Password must be at least 8 characters long"),

        // Role enum validation
        role: z.enum(roles, {
            message: "Role is required and must be a valid selection"
        }),

        // Age validation and string-to-number transformation
        age: z.coerce.number()
            .int("Age must be a whole number")
            .min(18, "Employee must be at least 18 years old"),
            
        // Schedule enum validation
        schedule: z.enum(turnos, {
            message: "Schedule shift is required and must be a valid selection"
        })
    })
});

// Schema para actualizar (Todos los campos del body se vuelven opcionales)
export const updateEmployeeSchema = z.object({
    body: employeeSchema.shape.body.partial()
});

// Tipos adaptados para extraer correctamente la forma del body
export type EmployeeInput = z.infer<typeof employeeSchema.shape.body>;
export type UpdateEmployeeInput = z.infer<typeof updateEmployeeSchema.shape.body>;
