import { Component, inject } from '@angular/core';
import { SHARED_IMPORTS } from '../shared-imports';
import { RegisterService } from './services/register';
import { AuthService } from '../auth-login/auth-login';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [...SHARED_IMPORTS], // Adicionado o spread operator (...)
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class RegisterComponent {
  registerService = inject(RegisterService);
  authService = inject(AuthService);
  router = inject(Router);

  ngOnInit() {
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
    }
  }

  // Objeto que o ngModel preenche diretamente
  userData = { name: '', email: '', password: '' };

  onRegister() {
    // Validação simples antes de enviar
    if (this.userData.name && this.userData.email && this.userData.password) {
      
      this.registerService.register(this.userData).subscribe({
        next: (res) => {
          console.log('Usuário SkyNet criado!', res);
          alert('Cadastro realizado com sucesso!');
          this.router.navigate(['/login']);
        },
        error: (err) => {
          // O NestJS ConflictException cai aqui
          console.error(err);
          alert(err.error?.message || 'Erro ao cadastrar no SkyNet');
        }
      });

    } else {
      alert('Por favor, preencha todos os campos.');
    }
  }
}