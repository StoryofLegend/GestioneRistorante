import { Ordine } from './ordine.model';
import { Menu } from './menu.model';

export interface DettaglioOrdine {
  id?: number;
  ordine: number;
  menu: number;
  quantita: number;
  prezzo: number;
}
