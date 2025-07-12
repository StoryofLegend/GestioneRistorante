import { Routes } from '@angular/router';
import { GestionePiattiComponent } from './gestione-piatti/gestione-piatti.component';
import { UtentiComponent } from './utenti/utenti.component';
import { StatisticheAdminComponent } from './statistiche/statistiche.component';
import { DashboardComponent } from './dashboard/dashboard.component';

export const routes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    pathMatch: 'full'
  },
  {
    path: 'gestione-piatti',
    component: GestionePiattiComponent
  },
  {
    path: 'utenti',
    component: UtentiComponent
  },
  { path: 'statistiche', 
    component: StatisticheAdminComponent }
];
