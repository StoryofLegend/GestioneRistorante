export interface Utente {
  id: number;
  nomeUtente: string;
  email: string;
  password: string;
  ruolo: string;
  dataCreazione: string; // ISO string, puoi usare Date se parsato
}
