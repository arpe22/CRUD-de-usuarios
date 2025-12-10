export interface User {
  id?: number;
  name: string;
  email: string;
  created?: Date;
}

// Estructura de respuesta del backend
export interface ApiResponse {
  user?: User;
  error?: string;
}
