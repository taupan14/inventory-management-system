// src/app/services/auth.service.ts
import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Role, AuthResponse } from '../models/user.model';
import { environment } from '../../environments/environment';

const TOKEN_KEY = 'inventory_token';
const ROLE_KEY = 'inventory_role';
const NAMA_KEY = 'inventory_nama';
const USER_ID_KEY = 'inventory_user_id';
const API_URL = `${environment.apiUrl}/auth`;

interface RegisterPayload {
  nama: string;
  email: string;
  password: string;
}

interface LoginPayload {
  email: string;
  password: string;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);

  isLoggedIn = signal<boolean>(!!localStorage.getItem(TOKEN_KEY));
  currentRole = signal<Role | null>(this.getStoredRole());
  currentUserId = signal<number | null>(this.getStoredUserId());

  private getStoredRole(): Role | null {
    const role = localStorage.getItem(ROLE_KEY);
    return role ? (role as Role) : null;
  }

  login(payload: LoginPayload): Observable<ApiResponse<AuthResponse>> {
    return this.http
      .post<ApiResponse<AuthResponse>>(`${API_URL}/login`, payload)
      .pipe(tap((res) => this.persistSession(res.data)));
  }

  register(payload: RegisterPayload): Observable<ApiResponse<AuthResponse>> {
    return this.http
      .post<ApiResponse<AuthResponse>>(`${API_URL}/register`, payload)
      .pipe(tap((res) => this.persistSession(res.data)));
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ROLE_KEY);
    localStorage.removeItem(NAMA_KEY);
    localStorage.removeItem(USER_ID_KEY); // baris baru
    this.isLoggedIn.set(false);
    this.currentRole.set(null);
    this.currentUserId.set(null); // baris baru
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  getNama(): string | null {
    return localStorage.getItem(NAMA_KEY);
  }

  getUserId(): number | null {
    return this.currentUserId();
  }

  private persistSession(data: AuthResponse): void {
    localStorage.setItem(TOKEN_KEY, data.token);
    localStorage.setItem(ROLE_KEY, data.role);
    localStorage.setItem(NAMA_KEY, data.nama);
    localStorage.setItem(USER_ID_KEY, String(data.id)); // baris baru
    this.isLoggedIn.set(true);
    this.currentRole.set(data.role);
    this.currentUserId.set(data.id); // baris baru
  }

  private getStoredUserId(): number | null {
    const id = localStorage.getItem(USER_ID_KEY);
    return id ? Number(id) : null;
  }
}
