import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Agendamento, ItemAgendamento } from '../models/cliente.model';

export interface AgendamentoCreateDTO {
  telefone: string;
  itens: ItemAgendamento[];
  observacao?: string;
}

export interface AgendamentoResponseDTO {
  id: number;
  cliente: { nome: string; telefone: string };
  itensDetalhados: any[];
  valorTotal: number;
  criadoEm: string;
  sobConsulta: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AgendamentoService {
  private apiUrl = 'http://localhost:8080/agendamentos';

  constructor(private http: HttpClient) { }

  create(agendamento: AgendamentoCreateDTO): Observable<AgendamentoResponseDTO> {
    return this.http.post<AgendamentoResponseDTO>(this.apiUrl, agendamento);
  }

  listByCliente(telefone: string): Observable<Agendamento[]> {
    return this.http.get<Agendamento[]>(`${this.apiUrl}?telefone=${telefone}`);
  }
}
