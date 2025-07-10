import { Utente } from './utente.model';

export interface Ordine {
  id?: number;
  id_cliente: number;
  statoOrdine: string;
  dataCreazione?: string;      // ISO string (da Timestamp)
  dataAggiornamento?: string;  // ISO string (da Timestamp)
}
