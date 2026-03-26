import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-checkin-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkin-modal.html',
  styleUrl: './checkin-modal.scss'
})
export class CheckinModalComponent {
  @Input() room: any; // Recebe o quarto selecionado
  @Output() close = new EventEmitter<void>(); // Evento para fechar
  @Output() confirm = new EventEmitter<any>(); // Evento para confirmar o check-in

  checkinData = {
    guestName: '',
    days: 1
  };

  onConfirm() {
    this.confirm.emit({ 
      roomId: this.room.id, 
      ...this.checkinData 
    });
  }
}