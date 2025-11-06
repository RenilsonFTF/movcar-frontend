import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import * as LucideIcons from 'lucide-angular';

@Component({
  selector: 'app-notas',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './notas.component.html',
  styleUrls: ['./notas.component.scss']
})
export class NotasComponent {
  readonly Star = LucideIcons.Star;
  avaliacoes = [
    {
      nome: 'João Silva',
      nota: 5,
      texto: 'Serviço excelente! Meu carro ficou impecável. Recomendo muito!',
      data: '2025-10-15'
    },
    {
      nome: 'Maria Santos',
      nota: 5,
      texto: 'Profissionais muito atenciosos. Entregaram no prazo combinado.',
      data: '2025-10-10'
    },
    {
      nome: 'Pedro Costa',
      nota: 4,
      texto: 'Ótimo trabalho com a limpeza dos estofados. Ficaram como novos!',
      data: '2025-10-05'
    },
    {
      nome: 'Ana Oliveira',
      nota: 5,
      texto: 'Melhor serviço de estética que já contratei. Vale cada centavo!',
      data: '2025-09-28'
    }
  ];

  gerarEstrelas(nota: number): number[] {
    return Array(nota).fill(0);
  }
}
