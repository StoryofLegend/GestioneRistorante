import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { routes } from './admin-routing.module';

import { GestionePiattiComponent } from './gestione-piatti/gestione-piatti.component';
import { UtentiComponent } from './utenti/utenti.component';
import { StatisticheAdminComponent } from './statistiche/statistiche.component';
import { DashboardComponent } from './dashboard/dashboard.component';

@NgModule({
  imports: [
    RouterModule.forChild(routes),
    GestionePiattiComponent,
    UtentiComponent,
    StatisticheAdminComponent,
    DashboardComponent
  ]
})
export class AdminModule {}
