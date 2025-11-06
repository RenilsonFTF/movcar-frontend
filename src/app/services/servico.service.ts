import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Servico, TipoServico } from '../models/servico.model';

@Injectable({
  providedIn: 'root'
})
export class ServicoService {
  private apiUrl = 'http://localhost:8080/servicos';

  constructor(private http: HttpClient) { }

  listAll(): Observable<Servico[]> {
    return this.http.get<Servico[]>(this.apiUrl);
  }

  listByTipo(tipo: TipoServico): Observable<Servico[]> {
    return this.http.get<Servico[]>(`${this.apiUrl}/${tipo}`);
  }
}
