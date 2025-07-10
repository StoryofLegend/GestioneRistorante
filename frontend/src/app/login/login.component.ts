import { Component } from '@angular/core';
import { UtenteService } from '../services/utente.service';
import { AuthService } from '../services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ]
})
export class LoginComponent {
  nomeUtente = '';
  password = '';
  messaggio = '';

  constructor(private utenteService: UtenteService, private router: Router, private authService : AuthService) {}

  onLogin(): void {
    const utente = {
      nomeUtente: this.nomeUtente,
      password: this.password
    };

    this.utenteService.login(utente).subscribe({
      next: (risposta) => {
        const [id, ruolo] = risposta.split(" ");
        //this.messaggio = `Accesso effettuato come ${ruolo}`;
        this.authService.setUtenteId(Number(id));
        switch (ruolo) {
        case 'Amministratore':
          this.router.navigate(['/admin/gestione-piatti']);
          break;
        case 'Cuoco':
          this.router.navigate(['/cuoco/ordini']);
          break;
        case 'Cliente':
          this.router.navigate(['/cliente/menu']);
          break;
        default:
          this.messaggio = 'Ruolo non riconosciuto.';
      }
      },
      error: () => this.messaggio = 'Errore di login. Controlla le credenziali.'
    });
  }
}
