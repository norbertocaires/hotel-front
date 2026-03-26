import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';

// Defina o que vem dentro do seu Token (Payload)
interface TokenPayload {
  sub: number;    // Geralmente o NestJS usa 'sub' para o ID do usuário
  email: string;
  iat: number;
  exp: number;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:3000';

  login(credentials: { email: string; password: string }): Observable<any> {
    return this.http.post(`${this.API_URL}/auth/login`, credentials).pipe(
      tap((res: any) => {
        // Salva o Token e o nome do usuário para usar na Navbar
        localStorage.setItem('access_token', res.access_token);
        localStorage.setItem('user_name', res.user.name);
      })
    );
  }

  logout() {
    localStorage.clear();
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('access_token');
  }

  getToken(): string | null {
    return localStorage.getItem('access_token');
  }

  getUserName(): string | null {
    return localStorage.getItem('user_name');
  }

  getUserData(): TokenPayload | null {
    const token = this.getToken();
    if (!token) return null;

    try {
      return jwtDecode<TokenPayload>(token);
    } catch (error) {
      console.error('Token inválido', error);
      return null;
    }
  }

  getUserId(): number | null {
    const user = this.getUserData();
    return user ? user.sub : null; // Retorna o ID (sub)
  }
}