import { Component, inject, OnInit, signal, effect } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from "./components/navbar/navbar";
import { NavbarLogout } from "./components/navbar-logout/navbar-logout";
import { AuthService } from './auth-login/auth-login';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, NavbarLogout],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  authService = inject(AuthService);

  get isLogin(): boolean {
    return this.authService.isLoggedIn();
  }

  protected readonly title = signal('hotel-front');
}