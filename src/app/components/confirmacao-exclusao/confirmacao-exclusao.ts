import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-confirmacao-exclusao',
  templateUrl: './confirmacao-exclusao.html',
  styleUrl: './confirmacao-exclusao.scss'
})
export class ConfirmacaoExclusao {
  @Input() visivel = false;
  @Input() endereco: any = null;
  @Output() confirmar = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  onConfirmar(): void {
    this.confirmar.emit();
  }

  onCancelar(): void {
    this.cancelar.emit();
  }
}

