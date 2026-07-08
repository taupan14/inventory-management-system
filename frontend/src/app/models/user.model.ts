// src/app/models/user.model.ts
export enum Role {
  ADMIN = 'ADMIN',
  STAFF = 'STAFF',
}

export interface User {
  id: number;
  nama: string;
  email: string;
  role: Role;
}

export interface AuthResponse {
  id: number;
  token: string;
  nama: string;
  role: Role;
}
