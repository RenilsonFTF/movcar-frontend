import { Component, OnInit, Output, EventEmitter, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClienteService } from '../../services/cliente.service';
import { ViaCepService } from '../../services/viacep.service';
import { AgendamentoService, AgendamentoCreateDTO } from '../../services/agendamento.service';
import { CarrinhoService } from '../../services/carrinho.service';
import { TipoServico } from '../../models/servico.model';
import { Cliente, Agendamento } from '../../models/cliente.model';
import { Subscription } from 'rxjs';
import { LucideAngularModule } from 'lucide-angular';
import * as LucideIcons from 'lucide-angular';

type TipoServicoControlValue = TipoServico | 'AMBOS' | '';

@Component({
  selector: 'app-form-agendamento',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LucideAngularModule],
  templateUrl: './form-agendamento.component.html',
  styleUrls: ['./form-agendamento.component.scss']
})
export class FormAgendamentoComponent implements OnInit, OnDestroy {
  readonly AlertCircle = LucideIcons.AlertCircle;
  readonly Check = LucideIcons.Check;

  @Output() tipoServicoChange = new EventEmitter<TipoServico | 'AMBOS' | null>();

  form!: FormGroup;
  carregandoCEP = false;
  carregandoCliente = false;
  enviando = false;
  sucesso = false;
  erro = '';
  tipoServico = TipoServico;
  clienteExistente: Cliente | null = null;
  agendamentosHistorico: Agendamento[] = [];
  private tipoServicoSub?: Subscription;

  constructor(
    private fb: FormBuilder,
    private clienteService: ClienteService,
    private viaCepService: ViaCepService,
    private agendamentoService: AgendamentoService,
    private carrinhoService: CarrinhoService
  ) {
    this.criarForm();
  }

  ngOnInit(): void {
    this.carrinhoService.carrinho$.subscribe();

    const tipoServicoControl = this.form.get('tipoServico');
    this.tipoServicoChange.emit(this.mapTipoServicoValue(tipoServicoControl?.value));
    this.tipoServicoSub = tipoServicoControl?.valueChanges.subscribe((value: TipoServicoControlValue) => {
      this.tipoServicoChange.emit(this.mapTipoServicoValue(value));
    });
  }

  ngOnDestroy(): void {
    this.tipoServicoSub?.unsubscribe();
  }

  private criarForm(): void {
    this.form = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3)]],
      telefone: ['', [Validators.required, Validators.pattern(/^\d{10,11}$/)]],
      tipoServico: ['', Validators.required],
      cep: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
      logradouro: ['', Validators.required],
      numero: ['', Validators.required],
      complemento: [''],
      bairro: ['', Validators.required],
      cidade: ['', Validators.required],
      estado: ['', Validators.required],
      observacao: ['']
    });
  }

  consultarCliente(): void {
    const telefone = this.form.get('telefone')?.value;
    if (!telefone) return;

    this.carregandoCliente = true;
    this.clienteService.getByTelefone(telefone).subscribe({
      next: (cliente) => {
        this.clienteExistente = cliente;
        this.preencherFormCliente(cliente);
        this.carregarHistorico(telefone);
        this.carregandoCliente = false;
      },
      error: () => {
        this.clienteExistente = null;
        this.agendamentosHistorico = [];
        this.carregandoCliente = false;
      }
    });
  }

  private preencherFormCliente(cliente: Cliente): void {
    this.form.patchValue({
      nome: cliente.nome,
      logradouro: cliente.endereco.logradouro,
      numero: cliente.endereco.numero,
      complemento: cliente.endereco.complemento,
      bairro: cliente.endereco.bairro,
      cidade: cliente.endereco.cidade,
      estado: cliente.endereco.estado,
      cep: cliente.endereco.cep
    });
  }

  private carregarHistorico(telefone: string): void {
    this.agendamentoService.listByCliente(telefone).subscribe({
      next: (agendamentos) => {
        this.agendamentosHistorico = agendamentos || [];
      }
    });
  }

  consultarCEP(): void {
    const cep = this.form.get('cep')?.value;
    if (!cep || cep.length !== 8) return;

    this.carregandoCEP = true;
    this.viaCepService.consultaCEP(cep).subscribe({
      next: (dados) => {
        if (dados.erro) {
          this.erro = 'CEP não encontrado';
        } else {
          this.form.patchValue({
            logradouro: dados.logradouro,
            bairro: dados.bairro,
            cidade: dados.localidade,
            estado: dados.uf
          });
          this.erro = '';
        }
        this.carregandoCEP = false;
      },
      error: () => {
        this.erro = 'Erro ao consultar CEP';
        this.carregandoCEP = false;
      }
    });
  }

  agendar(): void {
    if (!this.form.valid) {
      this.erro = 'Preencha todos os campos obrigatórios';
      return;
    }

    const carrinho = this.carrinhoService['carrinho'];
    if (!carrinho || carrinho.itens.length === 0) {
      this.erro = 'Adicione pelo menos um serviço ao carrinho';
      return;
    }

    this.enviando = true;
    const payload: AgendamentoCreateDTO = {
      telefone: this.form.get('telefone')!.value,
      itens: carrinho.itens.map(item => ({
        idServico: item.idServico,
        quantidade: item.quantidade
      })),
      observacao: this.form.get('observacao')?.value
    };

    this.agendamentoService.create(payload).subscribe({
      next: (response) => {
        this.sucesso = true;
        this.enviando = false;
        this.abrirWhatsApp(response);
        setTimeout(() => {
          this.form.reset();
          this.form.get('tipoServico')?.setValue('', { emitEvent: true });
          this.carrinhoService.limparCarrinho();
          this.sucesso = false;
        }, 3000);
      },
      error: () => {
        this.erro = 'Erro ao processar agendamento';
        this.enviando = false;
      }
    });
  }

  private abrirWhatsApp(response: any): void {
    const telefone = this.form.get('telefone')?.value;
    const endereço = `${this.form.get('logradouro')?.value}, ${this.form.get('numero')?.value} - ${this.form.get('bairro')?.value} - ${this.form.get('cidade')?.value}/${this.form.get('estado')?.value}`;

    let mensagem = `Olá! Gostaria de confirmar meu agendamento:\n\n`;
    mensagem += `Itens:\n`;
    response.itensDetalhados.forEach((item: any) => {
      mensagem += `• ${item.nome} ${item.variante ? `(${item.variante})` : ''} — ${item.quantidade}x R$ ${item.preco?.toFixed(2) || '0,00'}\n`;
    });
    mensagem += `\nTotal: R$ ${response.valorTotal.toFixed(2)}\n`;
    mensagem += `Telefone: ${telefone}\n`;
    mensagem += `Endereço: ${endereço}\n`;
    if (this.form.get('complemento')?.value) {
      mensagem += `Complemento: ${this.form.get('complemento')?.value}\n`;
    }
    if (this.form.get('observacao')?.value) {
      mensagem += `Observações: ${this.form.get('observacao')?.value}\n`;
    }

    const url = `https://wa.me/5582988038867?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank');
  }

  private mapTipoServicoValue(value: TipoServicoControlValue | null): TipoServico | 'AMBOS' | null {
    if (!value) {
      return null;
    }

    return value === 'AMBOS' ? 'AMBOS' : value;
  }
}
