import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Ordine } from '../../models/ordine.model';
import { OrdineService } from '../../services/ordine.service';
@Component({
  selector: 'app-ordini-cuoco',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ordini.component.html',
  styleUrls: ['./ordini.component.scss']
})
export class OrdiniCuocoComponent implements OnInit {
  ordiniInAttesa: Ordine[] = [];
  ordiniSelezionati: Set<number> = new Set();

  constructor(private ordineService: OrdineService) {}

  ngOnInit(): void {
    this.caricaOrdini();
  }

  caricaOrdini(): void {
    this.ordineService.getOrdiniByStato('IN_ATTESA').subscribe({
      next: data => {
        this.ordiniInAttesa =  data.filter(o => o.id !== undefined) as Ordine[];
      },
      error: err => console.error('Errore caricamento ordini in attesa', err)
    });
  }

  toggleSelezione(id: number): void {
    if (this.ordiniSelezionati.has(id)) {
      this.ordiniSelezionati.delete(id);
    } else {
      this.ordiniSelezionati.add(id);
    }
  }

  confermaEvasione(): void {
    const aggiornamenti = Array.from(this.ordiniSelezionati).map(id =>
      this.ordineService.aggiornaStatoOrdine(id, 'COMPLETATO').toPromise()
    );

    Promise.all(aggiornamenti)
      .then(() => {
        alert('Ordini aggiornati con successo!');
        this.ordiniSelezionati.clear();
        this.caricaOrdini();
      })
      .catch(() => alert('Errore durante l\'aggiornamento degli ordini'));
  }
}
