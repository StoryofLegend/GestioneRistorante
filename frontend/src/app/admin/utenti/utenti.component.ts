import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Utente } from '../../models/utente.model';
import { UtenteService } from '../../services/utente.service';
import { OrdineService } from '../../services/ordine.service';

@Component({
  selector: 'app-utenti',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './utenti.component.html',
  styleUrls: ['./utenti.component.scss']
})
export class UtentiComponent implements OnInit{

  utenti: Utente[] = [];
  piattiTotaliMese: number = 0;
  guadagnoTotaleMese: number = 0;

  nuovoUtente: Omit<Utente, 'id' | 'dataCreazione'> = {
    nomeUtente: '',
    email: '',
    password: '',
    ruolo: ''
  };

  constructor(private utenteService: UtenteService,
    private ordineService: OrdineService
  ) {}

  ngOnInit(): void {
    this.caricaUtenti();

    this.ordineService.getStatisticheMensili().subscribe({
      next: stats => {
        this.piattiTotaliMese = stats.piattiTotali;
        this.guadagnoTotaleMese = stats.guadagnoTotale;
      },
      error: err => console.error('Errore nel caricamento statistiche ordini', err)
    });
  }

  caricaUtenti(): void {
    this.utenteService.getTuttiGliUtenti().subscribe({
      next: utenti => this.utenti = utenti,
      error: err => console.error('Errore caricamento utenti', err)
    });
  }

  aggiungiUtente(): void {
    const utenteDaRegistrare = {
      ...this.nuovoUtente,
      dataCreazione: new Date().toISOString()
    };

    this.utenteService.registraUtente(utenteDaRegistrare as Utente).subscribe({
      next: () => {
        alert('Utente aggiunto con successo!');
        this.nuovoUtente = {
          nomeUtente: '',
          email: '',
          password: '',
          ruolo: ''
        };
        this.caricaUtenti();
      },
      error: err => {
        console.error('Errore durante registrazione utente', err);
        alert('Errore nell\'aggiunta dell\'utente');
      }
    });
  }

  rimuoviUtente(id: number): void {
    this.utenteService.rimuoviUtente(id).subscribe({
      next: () => this.caricaUtenti(),
      error: err => console.error('Errore durante la rimozione', err)
    });
  }

}
