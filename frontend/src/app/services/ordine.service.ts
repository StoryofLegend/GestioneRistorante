import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Ordine } from '../models/ordine.model';

@Injectable({
  providedIn: 'root'
})
export class OrdineService {
  private apiUrl = 'http://localhost:8080/ordini';

  constructor(private http: HttpClient) {}

  getOrdiniByStato(stato: string): Observable<Ordine[]> {
    return this.http.get<Ordine[]>(`${this.apiUrl}/stato/${stato}`);
  }

  getOrdiniByCliente(clienteId: number): Observable<Ordine[]> {
    return this.http.get<Ordine[]>(`${this.apiUrl}/cliente/${clienteId}`);
  }

  getOrdineById(ordineId: number): Observable<Ordine> {
    return this.http.get<Ordine>(`${this.apiUrl}/id/${ordineId}`);
  }

  creaOrdine(clienteId: number, statoOrdine: string): Observable<string> {
    const ordineDTO:Ordine = {
      id_cliente: clienteId,
      statoOrdine: statoOrdine
    };
    return this.http.post<string>(this.apiUrl, ordineDTO);
  }


  aggiornaStatoOrdine(ordineId: number, nuovoStato: string): Observable<void> {
    const params = new HttpParams().set('nuovoStato', nuovoStato);
    return this.http.put<void>(`${this.apiUrl}/${ordineId}/stato`, {}, { params });
  }
  
  getOrderUpdates(): EventSource {
    return new EventSource('http://localhost:8080/ordini/subscribe');
  }

  getStatisticheMensili(): Observable<{ piattiTotali: number; guadagnoTotale: number }> {
    return this.http.get<{ piattiTotali: number; guadagnoTotale: number }>('http://localhost:8080/ordini/statistiche/mensili');
  }


}
