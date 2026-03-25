import { Component, inject, Output, EventEmitter, signal, Input, Inject } from '@angular/core';
import { AddressService } from '../../services/address-service';
import { RegistryService } from '../../services/registry-service';

@Component({
  selector: 'app-busca',
  imports: [],
  templateUrl: './busca.html',
  styleUrl: './busca.scss',
})
export class Busca {
  addressService = inject(AddressService);
  registryService = inject(RegistryService)
  cepBusca = signal<string>('');
  carregando = signal<boolean>(false);
  @Input() enderecos: any[] = [];
  @Output() enderecoJaExiste = new EventEmitter<any>();
  @Output() enderecoAdicionado = new EventEmitter<any>();
  @Output() recarregarEnderecos = new EventEmitter<void>();

  atualizarCep(value: string): void {
    this.cepBusca.set(value);
  }

  adicionarEndereco(): void {
    const cep = this.cepBusca().replace(/\D/g, '');

    if (cep.length !== 8) {
      alert("CEP inválido. Digite 8 números.");
      return;
    }

    const enderecoExistente = this.enderecos.find(e => e.cep === cep);

    if (enderecoExistente) {
      this.enderecoJaExiste.emit(enderecoExistente);
      this.cepBusca.set('');
      return;
    }

    this.carregando.set(true);

    this.addressService.getAddressByCep(cep).subscribe({
      next: (endereco: any) => {
        this.carregando.set(false);
        this.enderecoAdicionado.emit(endereco);
        this.cepBusca.set('');
        this.recarregarEnderecos.emit();
      },
      error: (error: any) => {
        this.carregando.set(false);
        
        if (error.status === 404) {
          alert("CEP não encontrado. Verifique o número digitado.");
        } else {
          alert("Erro ao consultar o CEP. Tente novamente mais tarde.");
        }
        
        this.recarregarEnderecos.emit();
      }
    });
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.adicionarEndereco();
    }
  }
}