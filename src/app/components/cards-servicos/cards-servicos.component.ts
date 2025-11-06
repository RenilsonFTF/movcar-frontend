import { Component, OnInit, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ServicoService } from '../../services/servico.service';
import { CarrinhoService } from '../../services/carrinho.service';
import { Servico, TipoServico } from '../../models/servico.model';
import { LucideAngularModule } from 'lucide-angular';
import * as LucideIcons from 'lucide-angular';

@Component({
  selector: 'app-cards-servicos',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './cards-servicos.component.html',
  styleUrls: ['./cards-servicos.component.scss']
})
export class CardsServicosComponent implements OnInit, OnChanges {
  @Input() tipo: TipoServico = TipoServico.ESTETICA_AUTOMOTIVA;
  @Input() tipoVeiculo?: 'pequeno' | 'grande';

  readonly ShoppingCart = LucideIcons.ShoppingCart;

  private allServicos: Servico[] = [];
  servicos: Servico[] = [];
  loading = true;

  constructor(
    private servicoService: ServicoService,
    private carrinhoService: CarrinhoService
  ) {}

  ngOnInit(): void {
    this.carregarServicos();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['tipo'] && !changes['tipo'].firstChange) {
      this.carregarServicos();
      return;
    }

    if (changes['tipoVeiculo'] && !changes['tipoVeiculo'].firstChange) {
      this.aplicarFiltro();
    }
  }

  private carregarServicos(): void {
    this.loading = true;
    this.servicoService.listByTipo(this.tipo).subscribe({
      next: (servicos) => {
        this.allServicos = servicos.filter(s => s.ativo);
        this.aplicarFiltro();
        this.loading = false;
      },
      error: () => {
        this.allServicos = [];
        this.servicos = [];
        this.loading = false;
      }
    });
  }

  private aplicarFiltro(): void {
    if (this.tipo === TipoServico.ESTETICA_AUTOMOTIVA && this.tipoVeiculo) {
      const varianteSelecionada = this.tipoVeiculo.toLowerCase();
      this.servicos = this.allServicos.filter((servico) => {
        if (!servico.variante) {
          return false;
        }

        return servico.variante.trim().toLowerCase().includes(varianteSelecionada);
      });
      return;
    }

    this.servicos = [...this.allServicos];
  }

  adicionarAoCarrinho(servico: Servico): void {
    if (this.tipoVeiculo && this.tipo === TipoServico.ESTETICA_AUTOMOTIVA) {
      this.carrinhoService.setTipoVeiculo(this.tipoVeiculo);
    }

    this.carrinhoService.adicionarItem({
      idServico: servico.id,
      nome: servico.nome,
      variante: servico.variante || (this.tipoVeiculo ? `(${this.tipoVeiculo})` : ''),
      preco: servico.preco,
      quantidade: 1,
      tipoServico: this.tipo
    });
  }

  formatarPreco(preco?: number): string {
    if (!preco) return 'Sob consulta';
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(preco);
  }
}
