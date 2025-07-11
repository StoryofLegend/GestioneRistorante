import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Menu } from '../models/menu.model';

@Injectable({
  providedIn: 'root'
})
export class MenuService {
  private apiUrl = 'http://localhost:8080/menu';

  constructor(private http: HttpClient) {}

  getAllPiatti(): Observable<Menu[]> {
    return this.http.get<Menu[]>(this.apiUrl);
  }

  getPiattoById(id: number): Observable<Menu> {
  return this.http.get<Menu>(`${this.apiUrl}/${id}`);
  }

  getPiattiPerNome(nome: string): Observable<Menu[]> {
    return this.http.get<Menu[]>(`${this.apiUrl}/categoria/${nome}`);
  }

  aggiungiPiatto(piatto: Menu): Observable<void> {
    return this.http.post<void>(this.apiUrl, piatto);
  }

  rimuoviPiatto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
