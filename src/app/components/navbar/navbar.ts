import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../auth-login/auth-login';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class NavbarComponent {
  authService = inject(AuthService);
  router = inject(Router);
  menuAberto = false;

  userName: string | null = '';

  ngOnInit() {
    if (this.authService.isLoggedIn()) {
      this.userName = this.authService.getUserName();
    }
  }

  toggleMenu() {
    this.menuAberto = !this.menuAberto;
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}