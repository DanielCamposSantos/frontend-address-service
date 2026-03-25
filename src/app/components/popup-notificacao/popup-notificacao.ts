import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-popup-notificacao',
  templateUrl: './popup-notificacao.html',
  styleUrl: './popup-notificacao.scss'
})
export class PopupNotificacao {
  @Input() visivel: boolean = false;
  @Input() cep: string = '';
  @Input() logradouro: string = '';
  @Input() bairro: string = '';
  @Input() localidade: string = '';
  @Input() uf: string = '';
  @Input() mensagem: string = '';
  @Output() fecharEvent = new EventEmitter<void>();
  
  fechar() {
    this.fecharEvent.emit();
  }

  formatarCep(cep: string): string {
    if (!cep) return '';
    return cep.replace(/^(\d{5})(\d{3})$/, '$1-$2');
  }
}