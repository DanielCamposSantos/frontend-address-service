import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule, NgForOf, NgIf } from '@angular/common';
import { RegistryService, LookupRegistryGetResponse } from '../../services/registry-service';
import { ConfirmacaoExclusao } from '../confirmacao-exclusao/confirmacao-exclusao';

@Component({
  selector: 'app-historico',
  standalone: true,
  imports: [CommonModule, NgForOf, NgIf, ConfirmacaoExclusao],
  templateUrl: './historico.html',
  styleUrl: './historico.scss'
})
export class Historico implements OnInit {
  private registryService = inject(RegistryService);

  historico = signal<LookupRegistryGetResponse[]>([]);
  paginaAtual = signal<number>(0);
  totalPaginas = signal<number>(0);
  readonly tamanhoPagina = 5;

  filtroCep = signal<string>('');
  carregando = signal<boolean>(false);
  mensagemErro = signal<string | null>(null);

  registroParaExcluir = signal<LookupRegistryGetResponse | null>(null);
  confirmacaoVisivel = signal<boolean>(false);

  ngOnInit(): void {
    this.carregarHistorico();
  }

  carregarHistorico(page: number = this.paginaAtual()): void {
    this.carregando.set(true);
    this.mensagemErro.set(null);

    this.registryService.getAllRegistries(page, this.tamanhoPagina)
      .subscribe({
        next: (response: any) => {
          this.historico.set(response.content || []);
          this.totalPaginas.set(response.totalPages || 0);
          this.paginaAtual.set(page);
          this.carregando.set(false);
        },
        error: (err: any) => {
          this.mensagemErro.set('Falha ao carregar histórico de registros');
          this.carregando.set(false);
          console.error('Erro ao carregar histórico', err);
        }
      });
  }

  buscarPorCep(): void {
    const cep = this.filtroCep().trim();
    if (!cep) {
      this.carregarHistorico(0);
      return;
    }

    this.carregando.set(true);
    this.mensagemErro.set(null);

    this.registryService.getRegistriesByCep(cep, 0, this.tamanhoPagina)
      .subscribe({
        next: (response: any) => {
          this.historico.set(response.content || []);
          this.totalPaginas.set(response.totalPages || 0);
          this.paginaAtual.set(0);
          this.carregando.set(false);
        },
        error: (err: any) => {
          this.mensagemErro.set('Falha ao buscar histórico por CEP');
          this.carregando.set(false);
          console.error('Erro ao buscar por CEP', err);
        }
      });
  }

  limparFiltro(): void {
    this.filtroCep.set('');
    this.carregarHistorico(0);
  }

  avancarPagina(): void {
    if (this.paginaAtual() < this.totalPaginas() - 1) {
      const proxima = this.paginaAtual() + 1;
      this.carregarHistorico(proxima);
    }
  }

  voltarPagina(): void {
    if (this.paginaAtual() > 0) {
      const anterior = this.paginaAtual() - 1;
      this.carregarHistorico(anterior);
    }
  }

  solicitarExclusao(registro: LookupRegistryGetResponse): void {
    this.registroParaExcluir.set(registro);
    this.confirmacaoVisivel.set(true);
  }

  confirmarExclusao(): void {
    const paraExcluir = this.registroParaExcluir();
    if (!paraExcluir) {
      return;
    }

    this.registryService.deleteRegistry(paraExcluir.id)
      .subscribe({
        next: () => {
          this.confirmacaoVisivel.set(false);
          this.registroParaExcluir.set(null);
          this.carregarHistorico(this.paginaAtual());
        },
        error: (err: any) => {
          this.mensagemErro.set('Falha ao excluir registro');
          this.confirmacaoVisivel.set(false);
          console.error('Erro ao excluir registro', err);
        }
      });
  }

  cancelarExclusao(): void {
    this.confirmacaoVisivel.set(false);
    this.registroParaExcluir.set(null);
  }
}