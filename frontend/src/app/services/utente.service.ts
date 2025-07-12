import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Utente } from '../models/utente.model';

@Injectable({
  providedIn: 'root'
})
export class UtenteService {
  private apiUrl = 'http://localhost:8080/utenti';

  constructor(private http: HttpClient) {}

  getUtenteByEmail(email: string): Observable<Utente | null> {
    return this.http.get<Utente>(`${this.apiUrl}/email/${email}`);
  }

  getUtentiByRuolo(ruolo: string): Observable<Utente[]> {
    return this.http.get<Utente[]>(`${this.apiUrl}/ruolo/${ruolo}`);
  }

  registraUtente(utente: Utente): Observable<void> {
    return this.http.post<void>(this.apiUrl, utente);
  }

  login(utente: { nomeUtente: string; password: string }): Observable<string> {
    return this.http.post(`${this.apiUrl}/login`, utente, { responseType: 'text' });
  }

  getTuttiGliUtenti(): Observable<Utente[]> {
    return this.http.get<Utente[]>(this.apiUrl);
  }

  rimuoviUtente(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }


}
