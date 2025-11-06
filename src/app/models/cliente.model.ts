export interface Endereco {
  id?: number;
  cep: string;
  logradouro: string;
  numero: string;
  complemento?: string;
  bairro: string;
  cidade: string;
  estado: string;
}

export interface Cliente {
  id?: number;
  nome: string;
  telefone: string;
  endereco: Endereco;
  agendamentos?: Agendamento[];
}

export interface Agendamento {
  id?: number;
  dataAgendamento: string;
  itens?: ItemAgendamento[];
  observacao?: string;
  valorTotal: number;
  sobConsulta?: boolean;
  criadoEm?: string;
}

export interface ItemAgendamento {
  idServico: number;
  quantidade: number;
  nome?: string;
  variante?: string;
  preco?: number;
  precoPraticado?: number;
}
