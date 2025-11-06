import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CarrinhoItem, Carrinho } from '../models/servico.model';

@Injectable({
  providedIn: 'root'
})
export class CarrinhoService {
  private carrinho: Carrinho = {
    itens: [],
    total: 0
  };

  private carrinhoSubject = new BehaviorSubject<Carrinho>(this.carrinho);
  public carrinho$ = this.carrinhoSubject.asObservable();

  constructor() {
    this.loadFromLocalStorage();
  }

  adicionarItem(item: CarrinhoItem): void {
    const existente = this.carrinho.itens.find(i => i.idServico === item.idServico);
    if (existente) {
      existente.quantidade += item.quantidade;
    } else {
      this.carrinho.itens.push(item);
    }
    this.atualizarTotal();
    this.saveToLocalStorage();
  }

  removerItem(idServico: number): void {
    this.carrinho.itens = this.carrinho.itens.filter(i => i.idServico !== idServico);
    this.atualizarTotal();
    this.saveToLocalStorage();
  }

  atualizarQuantidade(idServico: number, quantidade: number): void {
    const item = this.carrinho.itens.find(i => i.idServico === idServico);
    if (item) {
      if (quantidade <= 0) {
        this.removerItem(idServico);
      } else {
        item.quantidade = quantidade;
        this.atualizarTotal();
        this.saveToLocalStorage();
      }
    }
  }

  private atualizarTotal(): void {
    this.carrinho.total = this.carrinho.itens.reduce((total, item) => {
      return total + (item.preco ? item.preco * item.quantidade : 0);
    }, 0);
    this.carrinhoSubject.next({ ...this.carrinho });
  }

  limparCarrinho(): void {
    this.carrinho = { itens: [], total: 0 };
    this.carrinhoSubject.next(this.carrinho);
    localStorage.removeItem('movcar_carrinho');
  }

  setTipoVeiculo(tipo: 'pequeno' | 'grande'): void {
    this.carrinho.tipoVeiculo = tipo;
    this.carrinhoSubject.next({ ...this.carrinho });
    this.saveToLocalStorage();
  }

  private saveToLocalStorage(): void {
    localStorage.setItem('movcar_carrinho', JSON.stringify(this.carrinho));
  }

  private loadFromLocalStorage(): void {
    const saved = localStorage.getItem('movcar_carrinho');
    if (saved) {
      try {
        this.carrinho = JSON.parse(saved);
        this.carrinhoSubject.next(this.carrinho);
      } catch {
        this.carrinho = { itens: [], total: 0 };
      }
    }
  }
}
