import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DettaglioOrdineService } from '../../services/dettaglio-ordine.service';
import { DettaglioOrdine } from '../../models/dettaglio-ordine.model';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-ordini',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ordini.component.html',
  styleUrls: ['./ordini.component.scss']
})

export class OrdiniComponent implements OnInit {
  ordineId!: number;
  ordineDetails: DettaglioOrdine[] = [];

  constructor(
    private route: ActivatedRoute,
    private dettaglioOrdineService: DettaglioOrdineService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Prendi l'id ordine dai parametri URL
    this.ordineId = Number(this.route.snapshot.paramMap.get('id'));

    // Chiedi al servizio i dettagli
    this.dettaglioOrdineService.getDettagliByOrdineId(this.ordineId).subscribe({
      next: (data) => {
        this.ordineDetails = data;
      },
      error: (err) => {
        console.error('Errore nel recuperare i dettagli ordine:', err);
      }
    });
  }

  get prezzoTotale(): number {
    return this.ordineDetails.reduce((total, dettaglio) => total + dettaglio.prezzo * dettaglio.quantita, 0);
  }

  vaiAllaRecensione() {
    this.router.navigate(['/recensione', this.ordineId]);
  }
}
