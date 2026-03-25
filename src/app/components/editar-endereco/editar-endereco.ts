import { Component, Input, Output, EventEmitter, signal } from '@angular/core';

@Component({
  selector: 'app-editar-endereco',
  templateUrl: './editar-endereco.html',
  styleUrl: './editar-endereco.scss'
})
export class EditarEndereco {
  @Input() visivel: boolean = false;
  @Input() endereco: any = {};
  @Output() salvarEvent = new EventEmitter<any>();
  @Output() cancelarEvent = new EventEmitter<void>();

  enderecoEditado = signal<any>({});

  ngOnChanges(): void {
    if (this.endereco) {
      this.enderecoEditado.set({...this.endereco});
    }
  }

  salvar(): void {
    this.salvarEvent.emit(this.enderecoEditado());
  }

  cancelar(): void {
    this.cancelarEvent.emit();
  }

  atualizarCampo(campo: string, valor: any): void {
    this.enderecoEditado.update(end => ({...end, [campo]: valor}));
  }
}
