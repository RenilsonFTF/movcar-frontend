import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormAgendamentoComponent } from '../../components/form-agendamento/form-agendamento.component';
import { CardsServicosComponent } from '../../components/cards-servicos/cards-servicos.component';
import { CarrinhoComponent } from '../../components/carrinho/carrinho.component';
import { TipoServico } from '../../models/servico.model';

type TipoServicoSelecionado = TipoServico | 'AMBOS' | null;

@Component({
  selector: 'app-agendamento',
  standalone: true,
  imports: [CommonModule, FormAgendamentoComponent, CardsServicosComponent, CarrinhoComponent],
  templateUrl: './agendamento.component.html',
  styleUrls: ['./agendamento.component.scss']
})
export class AgendamentoComponent {
  tipoServico = TipoServico;
  selectedServiceType = signal<TipoServicoSelecionado>(null);
  selectedVehicleSize = signal<'pequeno' | 'grande'>('pequeno');

  onTipoServicoChange(tipo: TipoServicoSelecionado): void {
    this.selectedServiceType.set(tipo);
  }

  shouldShowEstetica(): boolean {
    const tipoSelecionado = this.selectedServiceType();
    return tipoSelecionado === TipoServico.ESTETICA_AUTOMOTIVA || tipoSelecionado === 'AMBOS';
  }

  shouldShowEstofados(): boolean {
    const tipoSelecionado = this.selectedServiceType();
    return tipoSelecionado === TipoServico.LAVAGEM_ESTOFADOS || tipoSelecionado === 'AMBOS';
  }
}
