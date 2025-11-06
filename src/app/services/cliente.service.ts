import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cliente, Agendamento } from '../models/cliente.model';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  private apiUrl = 'http://localhost:8080/clientes';

  constructor(private http: HttpClient) { }

  getByTelefone(telefone: string): Observable<Cliente> {
    return this.http.get<Cliente>(`${this.apiUrl}/${telefone}`);
  }

  create(cliente: Cliente): Observable<Cliente> {
    return this.http.post<Cliente>(this.apiUrl, cliente);
  }

  getAgendamentos(telefone: string): Observable<Agendamento[]> {
    return this.http.get<Agendamento[]>(`http://localhost:8080/agendamentos?telefone=${telefone}`);
  }
}
