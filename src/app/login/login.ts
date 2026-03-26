import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { SHARED_IMPORTS } from '../shared-imports';
import { AuthService } from '../auth-login/auth-login';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [SHARED_IMPORTS],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginComponent {
  authService = inject(AuthService);
  private router = inject(Router);

  loginData = {
    email: '',
    password: ''
  };

  ngOnInit() {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
    }
  }

onLogin() {
    if (this.loginData.email && this.loginData.password) {
      this.authService.login(this.loginData).subscribe({
        next: () => {
          console.log('Bem-vindo ao SkyNet, Norberto!');
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          alert(err.error?.message || 'E-mail ou senha incorretos.');
        }
      });
    }
  }
}
