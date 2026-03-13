import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';
import { AuthResponse, LoginRequest, RegisterRequest, User } from '../models/user.model';
import { ApiResponse } from '../models/api-response.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly #http   = inject(HttpClient);
  readonly #apiUrl = `${environment.apiUrl}/users`;

  readonly #user = signal<User | null>(this.#loadUser());

  readonly currentUser = this.#user.asReadonly();
  readonly isLoggedIn  = computed(() => !!this.#user() && !!localStorage.getItem('token'));

  get token(): string | null { return localStorage.getItem('token'); }

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.#http
      .post<ApiResponse<AuthResponse>>(`${this.#apiUrl}/login`, credentials)
      .pipe(map((r) => r.data!), tap((a) => this.#setSession(a)));
  }

  register(data: RegisterRequest): Observable<AuthResponse> {
    return this.#http
      .post<ApiResponse<AuthResponse>>(`${this.#apiUrl}/register`, data)
      .pipe(map((r) => r.data!), tap((a) => this.#setSession(a)));
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.#user.set(null);
  }

  #setSession(auth: AuthResponse): void {
    localStorage.setItem('token', auth.token);
    localStorage.setItem('user', JSON.stringify(auth.user));
    this.#user.set(auth.user);
  }

  #loadUser(): User | null {
    const raw = localStorage.getItem('user');
    return raw ? (JSON.parse(raw) as User) : null;
  }
}
