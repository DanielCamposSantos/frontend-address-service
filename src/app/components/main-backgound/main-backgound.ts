import { Component, inject, OnInit, signal, ViewChild } from '@angular/core';
import { Busca } from "../busca/busca";
import { Enderecos } from "../enderecos/enderecos";
import { Historico } from "../historico/historico";
import { PopupNotificacao } from "../popup-notificacao/popup-notificacao";
import { EditarEndereco } from "../editar-endereco/editar-endereco";
import { ConfirmacaoExclusao } from "../confirmacao-exclusao/confirmacao-exclusao";
import { AddressService } from '../../services/address-service';
import { RegistryService } from '../../services/registry-service';

@Component({
  selector: 'app-main-backgound',
  imports: [Busca, Enderecos, Historico, PopupNotificacao, EditarEndereco, ConfirmacaoExclusao],
  templateUrl: './main-backgound.html',
  styleUrl: './main-backgound.scss',
})
export class MainBackgound implements OnInit {
  @ViewChild(Historico) historicoComponent?: Historico;

  addressService = inject(AddressService);
  registryService = inject(RegistryService);

  enderecos = signal<any[]>([]);
  registros = signal<any[]>([]);
  historico = signal<any[]>([]);
  paginaAtual = signal<number>(0);
  totalPaginas = signal<number>(0);
  readonly tamanhoPagina = 5;

  popupVisivel = signal<boolean>(false);
  popupCep = signal<string>('');
  popupLogradouro = signal<string>('');
  popupBairro = signal<string>('');
  popupLocalidade = signal<string>('');
  popupUf = signal<string>('');
  popupMensagem = signal<string>('');

  modalEdicaoVisivel = signal<boolean>(false);
  enderecoEditando = signal<any>({});

  confirmacaoVisivel = signal<boolean>(false);
  enderecoParaExcluir = signal<any>(null);


  ngOnInit(): void {
    this.carregarEnderecos();
  }

  carregarEnderecos(): void {
    this.addressService.getAllAddresses(this.paginaAtual(), this.tamanhoPagina)
      .subscribe({
        next: (response: any) => {
          this.enderecos.set(response.content || []);
          this.totalPaginas.set(response.totalPages || 0);
        }
      });
  }

  proximaPagina(): void {
    if (this.paginaAtual() < this.totalPaginas() - 1) {
      this.paginaAtual.update(p => p + 1);
      this.carregarEnderecos();
    }
  }

  paginaAnterior(): void {
    if (this.paginaAtual() > 0) {
      this.paginaAtual.update(p => p - 1);
      this.carregarEnderecos();
    }
  }

  onEnderecoJaExiste(endereco: any): void {
    this.popupCep.set(endereco.cep);
    this.popupLogradouro.set(endereco.logradouro);
    this.popupBairro.set(endereco.bairro);
    this.popupLocalidade.set(endereco.localidade);
    this.popupUf.set(endereco.uf);
    this.popupMensagem.set('Este CEP já está cadastrado na base de dados:');
    this.popupVisivel.set(true);
    this.adicionarAoRegistro(endereco.cep, 'ERRO');
    this.historicoComponent?.carregarHistorico(0);
  }

  onEnderecoAdicionado(endereco: any): void {
    this.popupCep.set(endereco.cep);
    this.popupLogradouro.set(endereco.logradouro);
    this.popupBairro.set(endereco.bairro);
    this.popupLocalidade.set(endereco.localidade);
    this.popupUf.set(endereco.uf);
    this.popupMensagem.set('CEP adicionado com sucesso na base de dados:');
    this.popupVisivel.set(true);
    this.adicionarAoRegistro(endereco.cep, 'SUCESSO');
    this.historicoComponent?.carregarHistorico(0);
  }

  onRecarregarEnderecos(): void {
    this.carregarEnderecos();
  }

  

  fecharPopup(): void {
    this.popupVisivel.set(false);
  }

  onEditarEndereco(endereco: any): void {
    this.enderecoEditando.set(endereco);
    this.modalEdicaoVisivel.set(true);
  }

  onSalvarEdicao(enderecoEditado: any): void {
    this.addressService.updateAddress(enderecoEditado.id, enderecoEditado)
      .subscribe({
        next: () => {
          this.modalEdicaoVisivel.set(false);
          this.carregarEnderecos();
          this.adicionarAoRegistro(enderecoEditado.cep, 'SUCESSO');
        }
      });
  }

  onCancelarEdicao(): void {
    this.modalEdicaoVisivel.set(false);
  }

  onConfirmarExclusao(endereco: any): void {
    this.enderecoParaExcluir.set(endereco);
    this.confirmacaoVisivel.set(true);
  }

  onExcluirConfirmado(): void {
    const endereco = this.enderecoParaExcluir();
    if (!endereco) { return; }

    this.addressService.deleteAddress(endereco.id)
      .subscribe({
        next: () => {
          this.confirmacaoVisivel.set(false);
          this.enderecoParaExcluir.set(null);
          this.carregarEnderecos();
          this.adicionarAoRegistro(endereco.cep, 'SUCESSO');
        }
      });
  }

  onCancelarExclusao(): void {
    this.confirmacaoVisivel.set(false);
    this.enderecoParaExcluir.set(null);
  }


  private adicionarAoRegistro(cep: string, status: string): void {
    const novaConsulta = {
      id: Date.now(),
      cep: cep,
      status: status,
      data: new Date().toLocaleString()
    };
    this.historico.update(hist => [novaConsulta, ...hist]);
  }

  onRecarregarRegistro(): void {
    this.carregarRegistros();
  }

  carregarRegistros(): void {
    this.registryService.getAllRegistries(this.paginaAtual(), this.tamanhoPagina)
      .subscribe({
        next: (response: any) => {
          this.enderecos.set(response.content || []);
          this.totalPaginas.set(response.totalPages || 0);
        }
      });
  }
}
