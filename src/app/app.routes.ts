import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AgendamentoComponent } from './pages/agendamento/agendamento.component';
import { ProdutosComponent } from './pages/produtos/produtos.component';
import { NotasComponent } from './pages/notas/notas.component';
import { ContatoComponent } from './pages/contato/contato.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'agendamento', component: AgendamentoComponent },
  { path: 'produtos', component: ProdutosComponent },
  { path: 'notas', component: NotasComponent },
  { path: 'contato', component: ContatoComponent },
  { path: '**', component: NotFoundComponent }
];
