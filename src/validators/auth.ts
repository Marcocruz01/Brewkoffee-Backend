// Importamos las librerias
import { z } from "zod";

// Schema del login
export const loginSchema = z.object({
    body: z.object({
        email: z.string({ error: "Email is required" })
            .trim()
            .min(1, { message: "Email cannot be empty" })
            .email({ message: "Incorrect credentials. Please check your information and try again." }),

        password: z.string({ error: "Password is required" })
            .min(1, { message: "Password cannot be empty" })
    })
});

// Schema del forgot password
export const forgotPasswordSchema = z.object({
    body: z.object({
        email: z.string({ error: "Email is required" })
            .trim()
            // Validamos que no esté vacío
            .min(1, { message: "Email cannot be empty" })
            // SOLO SI pasa la primera, valida el formato de email
            .pipe(
                z.string().email({ message: "Invalid email format" })
            )
    })
});

// Schema para validar el reset password
export const resetPasswordSchema = z.object({
  body: z.object({
    email: z.string().email("Invalid email address"),
    token: z.string().min(6, "Invalid token"),
    
    password: z
      .string()
      .trim()
      .min(1, "Password cannot be empty")
      .min(8, "The password is too weak and short")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[0-9]/, "Password must contain at least one number"),
      
    repeatPassword: z
      .string()
      .trim()
      .min(1, "Confirm password cannot be empty"),
  }),
})
.refine(
  (data) => {
    // Si alguna está vacía, dejamos que los .min(1) de arriba actúen solos
    if (!data.body.password || !data.body.repeatPassword) return true;
    
    // Si ambas tienen contenido, validamos que coincidan
    return data.body.password === data.body.repeatPassword;
  },
  {
    message: "Passwords do not match",
    path: ["body", "repeatPassword"], // Apunta directo al campo del body
  }
);

// Schema para validar el PIN que introduce el usuario en Chakra
export const validateTokenSchema = z.object({
    body: z.object({
        email: z.string({ error: "Email is required" })
            .email({ message: "Invalid email format" }),
        token: z.string({ error: "Token is required" })
            .min(6, { message: "The token must be 6 digits" })
    })
});