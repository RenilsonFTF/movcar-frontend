import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CarrinhoService } from '../../services/carrinho.service';
import { Carrinho, CarrinhoItem } from '../../models/servico.model';
import { LucideAngularModule } from 'lucide-angular';
import * as LucideIcons from 'lucide-angular';

@Component({
  selector: 'app-carrinho',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  templateUrl: './carrinho.component.html',
  styleUrls: ['./carrinho.component.scss']
})
export class CarrinhoComponent implements OnInit {
  readonly Trash2 = LucideIcons.Trash2;
  readonly Minus = LucideIcons.Minus;
  readonly Plus = LucideIcons.Plus;

  carrinho: Carrinho = { itens: [], total: 0 };

  constructor(private carrinhoService: CarrinhoService) {}

  ngOnInit(): void {
    this.carrinhoService.carrinho$.subscribe(carrinho => {
      this.carrinho = carrinho;
    });
  }

  removerItem(idServico: number): void {
    this.carrinhoService.removerItem(idServico);
  }

  atualizarQuantidade(idServico: number, quantidade: number): void {
    this.carrinhoService.atualizarQuantidade(idServico, quantidade);
  }

  formatarPreco(valor: number): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(valor);
  }

  subtotalItem(item: CarrinhoItem): number {
    return (item.preco || 0) * item.quantidade;
  }

  limparCarrinho(): void {
    this.carrinhoService.limparCarrinho();
  }
}
