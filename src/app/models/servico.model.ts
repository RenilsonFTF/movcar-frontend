export enum TipoServico {
  LAVAGEM_ESTOFADOS = 'LAVAGEM_ESTOFADOS',
  ESTETICA_AUTOMOTIVA = 'ESTETICA_AUTOMOTIVA'
}

export interface Servico {
  id: number;
  tipo: TipoServico;
  nome: string;
  variante?: string;
  preco?: number;
  ativo: boolean;
}

export interface CarrinhoItem {
  idServico: number;
  nome: string;
  variante?: string;
  preco?: number;
  quantidade: number;
  tipoServico: TipoServico;
}

export interface Carrinho {
  itens: CarrinhoItem[];
  total: number;
  tipoVeiculo?: 'pequeno' | 'grande';
}
