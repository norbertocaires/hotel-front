import { Component, inject } from '@angular/core';
import { SHARED_IMPORTS } from '../../shared-imports';
import { Router } from '@angular/router';
import { CheckinModalComponent } from '../../components/checkin-modal/checkin-modal';
import { AuthService } from '../../auth-login/auth-login';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [SHARED_IMPORTS, CheckinModalComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
  router = inject(Router);
  authService = inject(AuthService);
  
// No topo da classe
menuAberto = false;
selectedRoom: any = null;

  // Métodos
  toggleMenu() {
    this.menuAberto = !this.menuAberto;
  }

  openCheckin(room: any) {
    // Só abre o modal se o quarto estiver livre
    if (room.status === 'available') {
      this.selectedRoom = room;
    }
  }

  processCheckin(data: any) {
    console.log('Check-in realizado:', data);
    // Lógica para atualizar o status e fechar o modal
    const room = this.rooms.find(r => r.id === data.roomId);
    if (room) room.status = 'occupied';
    this.selectedRoom = null;
  }

  userName = localStorage.getItem('user_name') || 'Usuário';

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  // Dados simulados dos quartos
  rooms = [
    { id: 1, number: '101', status: 'available' },
    { id: 2, number: '102', status: 'occupied' },
    { id: 3, number: '103', status: 'available' }
  ];
}
