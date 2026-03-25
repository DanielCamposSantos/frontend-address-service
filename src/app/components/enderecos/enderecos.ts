import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-enderecos',
  templateUrl: './enderecos.html',
  styleUrl: './enderecos.scss'
})
export class Enderecos {
  @Input() enderecos: any[] = [];
  @Input() paginaAtual: number = 0;
  @Input() totalPaginas: number = 0;
  @Output() editarEndereco = new EventEmitter<any>();
  @Output() excluirEndereco = new EventEmitter<any>();
  @Output() confirmarExclusao = new EventEmitter<any>();
  @Output() proximaPagina = new EventEmitter<void>();
  @Output() paginaAnterior = new EventEmitter<void>();
  
  onEditar(endereco: any): void {
    this.editarEndereco.emit(endereco);
  }
  
  onExcluir(endereco: any): void {
    this.confirmarExclusao.emit(endereco);
  }

  formatarCep(cep: string): string {
    if (!cep) return '';
    return cep.replace(/^(\d{5})(\d{3})$/, '$1-$2');
  }

  avancarPagina(): void {
    this.proximaPagina.emit();
  }

  voltarPagina(): void {
    this.paginaAnterior.emit();
  }

  temProxima(): boolean {
    return this.paginaAtual < this.totalPaginas - 1;
  }

  temAnterior(): boolean {
    return this.paginaAtual > 0;
  }
}