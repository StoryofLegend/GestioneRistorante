import { Routes } from '@angular/router';
import { GestionePiattiComponent } from './gestione-piatti/gestione-piatti.component';
import { UtentiComponent } from './utenti/utenti.component';
import { StatisticheAdminComponent } from './statistiche/statistiche.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'gestione-piatti',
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
   { path: '', redirectTo: 'statistiche', pathMatch: 'full' },
  { path: 'statistiche', component: StatisticheAdminComponent }
];
