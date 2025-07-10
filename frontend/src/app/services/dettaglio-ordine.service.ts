import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DettaglioOrdine } from '../models/dettaglio-ordine.model';

@Injectable({
  providedIn: 'root'
})
export class DettaglioOrdineService {
  private apiUrl = 'http://localhost:8080/dettaglio-ordine';

  constructor(private http: HttpClient) {}

  getDettagliByOrdineId(ordineId: number): Observable<DettaglioOrdine[]> {
    return this.http.get<DettaglioOrdine[]>(`${this.apiUrl}/${ordineId}`);
  }

  creaDettaglioOrdine(ordineId: number, menuId: number, qty:number, przz:number): Observable<void> {
      const dettOrd:DettaglioOrdine = {
        ordine: ordineId,
        menu: menuId,
        quantita: qty,
        prezzo:przz
      };
      return this.http.post<void>(this.apiUrl, dettOrd);
    }
}
