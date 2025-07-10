import { Routes, RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { MenuComponent } from './menu/menu.component';
import { OrdiniComponent } from './ordini/ordini.component';
import { DashboardClienteComponent } from './dashboard/dashboard.component';

export const routes: Routes = [
  { path: 'dashboard', component: DashboardClienteComponent },
  { path: 'menu', component: MenuComponent },
  { path: 'ordini', component: OrdiniComponent },
  { path: 'ordini/:id', component: OrdiniComponent },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ClienteRoutingModule {}