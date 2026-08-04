// Type para el formulario del login
export type LoginInput = {
    email: string;
    password: string;
}

// Definimos los roles posibles del sistema 
export type UserRole = 'ADMIN' | 'WAITER' | 'KITCHEN';

// Definimos el payload que va dentro del JWT
export type JwtPayload = {
  id: string;
  email: string;
  role: UserRole;
  iat?: number;
  exp?: number;
}

