import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UtenteService } from '../../services/utente.service';
import { Utente } from '../../models/utente.model';
import { OrdineService } from '../../services/ordine.service';

@Component({
  selector: 'app-statistiche-admin',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './statistiche.component.html',
  styleUrls: ['./statistiche.component.scss']
})
export class StatisticheAdminComponent implements OnInit {
  utenti: Utente[] = [];
  totaleUtenti = 0;
  utentiPerRuolo: { [ruolo: string]: number } = {};
  utentePiuRecente?: Utente;
  piattiTotaliMese: number = 0;
  guadagnoTotaleMese: number = 0;

  constructor(
    private utenteService: UtenteService,
    private ordineService: OrdineService) {}

  ngOnInit(): void {
    this.utenteService.getTuttiGliUtenti().subscribe({
      next: utenti => {
        this.utenti = utenti;
        this.totaleUtenti = utenti.length;

        this.utentiPerRuolo = utenti.reduce((acc, utente) => {
          acc[utente.ruolo] = (acc[utente.ruolo] || 0) + 1;
          return acc;
        }, {} as { [ruolo: string]: number });

        this.utentePiuRecente = utenti.reduce((piuRecente, corrente) =>
          new Date(corrente.dataCreazione) > new Date(piuRecente.dataCreazione)
            ? corrente
            : piuRecente
        );
      },
      error: err => console.error("Errore nel caricamento utenti", err)
    });

    // Statistiche ordini
    this.ordineService.getStatisticheMensili().subscribe({
      next: stats => {
        this.piattiTotaliMese = stats.piattiTotali;
        this.guadagnoTotaleMese = stats.guadagnoTotale;
      },
      error: err => console.error("Errore nel caricamento statistiche ordini", err)
    });
  }
}