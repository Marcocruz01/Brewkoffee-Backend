// Funcion que genera un token aleatorio 
export const generateResetToken = (): string => {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

// Generar la fecha de expiracion del token (15 minutos en milisegundos)
export const generateTokenExpiry = (): Date => {
    return new Date(Date.now() + 15 * 60 * 1000); 
}

// Verifica que un token siga activo
export const isTokenExpired = (expiry: Date): boolean => {
    // Si ni siquiera hay fecha asumimos que ha expirado
    if(!expiry) return true;
    
    return new Date().getTime() > new Date(expiry).getTime();
}