import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Location } from '@angular/common';
import { RecensioneService } from '../../services/recensione.service';
import { Recensione} from '../../models/recensione.model';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-recensione',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recensione.component.html',
  styleUrls: ['./recensione.component.scss']
})

export class RecensioneClienteComponent implements OnInit {
  commento: string = '';
  valutazione: number | null = null;
  id_cliente!: number;
  id_menu!: number;

  constructor(
    private route: ActivatedRoute,
    private location: Location,
    private recensioneService: RecensioneService
  ) {}

  ngOnInit(): void {
    this.id_menu = Number(this.route.snapshot.paramMap.get('id_menu'));
    this.id_cliente = Number(this.route.snapshot.paramMap.get('id_cliente'));
  }

  inviaRecensione() {
    if (this.valutazione === null || this.commento.trim() === '') {
      alert('Compila tutti i campi prima di inviare la recensione.');
      return;
    }

    const recensione: Recensione = {
      id_cliente: this.id_cliente,
      id_menu: this.id_menu,
      valutazione: this.valutazione,
      commento: this.commento,
    };

    console.log('Recensione da inviare:', recensione);

    this.recensioneService.aggiungiRecensione(recensione).subscribe({
      next: () => {
        alert('Recensione inviata con successo!');
        this.location.back();
      },
      error: (err) => {
        console.error('Errore durante l\'invio:', err);
        alert('Errore durante l\'invio della recensione.');
      }
    });
  }
}