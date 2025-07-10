import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private utenteId: number | null = null;

  setUtenteId(id: number): void {
    this.utenteId = id;
    localStorage.setItem('utenteId', id.toString()); // <--- Salvi nel localStorage
  }

  getUtenteId(): number | null {
    const id = localStorage.getItem('utenteId');
    return id ? Number(id) : null;
  }

  logout(): void {
    this.utenteId = null;
    localStorage.removeItem('utenteId');
  }

  isLoggedIn(): boolean {
    return this.getUtenteId() !== null;
  }
}
