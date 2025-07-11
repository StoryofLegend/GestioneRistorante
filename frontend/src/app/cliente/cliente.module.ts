// src/app/cliente/cliente.module.ts
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { routes } from './cliente-routing.module';

import { MenuComponent } from './menu/menu.component';
import { OrdiniComponent } from './ordini/ordini.component';
import { RecensioneClienteComponent } from './recensione/recensione.component';

@NgModule({
  imports: [
    RouterModule.forChild(routes),
    MenuComponent,
    OrdiniComponent,
    RecensioneClienteComponent
  ]
})
export class ClienteModule {}
