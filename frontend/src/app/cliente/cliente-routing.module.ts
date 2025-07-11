import { Routes, RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { MenuComponent } from './menu/menu.component';
import { OrdiniComponent } from './ordini/ordini.component';
import { RecensioneClienteComponent } from './recensione/recensione.component';

export const routes: Routes = [
  { path: 'recensione/:id_menu/:id_cliente', component: RecensioneClienteComponent },
  { path: 'menu', component: MenuComponent },
  { path: 'ordini', component: OrdiniComponent },
  { path: 'ordini/:id', component: OrdiniComponent },
  { path: '', redirectTo: 'recensione', pathMatch: 'full' }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ClienteRoutingModule {}