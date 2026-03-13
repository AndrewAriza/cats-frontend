export interface User {
  _id?: string;
  name: string;
  lastName: string;
  email: string;
}

export interface LoginRequest    { email: string; password: string; }
export interface RegisterRequest { name: string; lastName: string; email: string; password: string; }
export interface AuthResponse    { user: User; token: string; }
