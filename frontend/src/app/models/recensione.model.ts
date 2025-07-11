import { Utente } from './utente.model';

export interface Recensione {
  id?: number;
  id_cliente: number;
  id_menu: number,
  valutazione: number;
  commento: string;
  dataCreazione?: string; // ISO 8601 (es. "2025-06-28T12:34:56")
}
