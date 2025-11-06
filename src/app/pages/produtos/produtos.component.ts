import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Produto {
  nome: string;
  brand: string;
  descricao: string;
  imagem?: string;
}

@Component({
  selector: 'app-produtos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './produtos.component.html',
  styleUrls: ['./produtos.component.scss']
})
export class ProdutosComponent {
  public readonly imagemPadrao = 'assets/produtos/DETERG--LIQ-500ML-YPE-NEUTRO_IMG1.webp';
  
  produtos: Produto[] = [
    { nome: 'Shampoo Premium', brand: 'Meguiars', descricao: 'Limpeza profunda do acabado' },
    { nome: 'Cera Líquida Hydro', brand: 'Turtle Wax', descricao: 'Proteção superior contra UV' },
    { nome: 'Detergente Neutro', brand: 'Chemical Guys', descricao: 'Limpeza sem resíduos' },
    { nome: 'Protetor Plástico', brand: '303', descricao: 'Restaura plasticos internos e externos' },
    { nome: 'Cristalizador de Vidros', brand: 'Sonax', descricao: 'Proteção contra chuva ácida' },
    { nome: 'Limpador de Estofados', brand: 'Chemtech', descricao: 'Remove manchas profundas' }
  ];
}
