import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { routes } from './cuoco-routing.module';

import { DashboardComponent } from './dashboard/dashboard.component';
import { OrdiniComponent } from '../cliente/ordini/ordini.component';

@NgModule({
  imports: [
    RouterModule.forChild(routes),
    DashboardComponent,
    OrdiniComponent
  ]
})
export class CuocoModule {}
