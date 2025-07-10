import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { OrdiniCuocoComponent } from './ordini/ordini.component';
export const routes: Routes = [
  {
    path: '',
    component: DashboardComponent
  },
   { path: 'ordini', component: OrdiniCuocoComponent }
];
