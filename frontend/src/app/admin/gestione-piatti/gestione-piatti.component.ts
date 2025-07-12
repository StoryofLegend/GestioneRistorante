import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Menu } from '../../models/menu.model';
import { MenuService } from '../../services/menu.service';

@Component({
  selector: 'app-gestione-piatti',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gestione-piatti.component.html',
  styleUrls: ['./gestione-piatti.component.scss']
})
export class GestionePiattiComponent implements OnInit {
  nuovoPiatto: Omit<Menu, 'id'> = {
    nomePiatto: '',
    descrizione: '',
    prezzo: 0,
    disponibile: true
  };

  piatti: Menu[] = [];

  constructor(private menuService: MenuService) {}

  ngOnInit(): void {
    this.caricaPiatti();
  }

  caricaPiatti(): void {
    this.menuService.getAllPiatti().subscribe({
      next: data => this.piatti = data,
      error: err => console.error('Errore nel caricamento piatti', err)
    });
  }

  aggiungi(): void {
    this.menuService.aggiungiPiatto(this.nuovoPiatto).subscribe({
      next: () => {
        alert('Piatto aggiunto con successo!');
        // Reset form o aggiorna lista piatti
        this.nuovoPiatto = {
          nomePiatto: '',
          descrizione: '',
          prezzo: 0,
          disponibile: true
        };
        this.caricaPiatti();
      },
      error: err => {
        console.error('Errore durante aggiunta piatto', err);
        alert('Errore nell\'aggiunta del piatto');
      }
    });
  }
  rimuovi(id: number | undefined): void {
    if (id === undefined) {
      alert('ID del piatto non valido');
      return;
    }
    if (confirm('Sei sicuro di voler rimuovere questo piatto?')) {
      this.menuService.rimuoviPiatto(id).subscribe({
        next: () => {
          alert('Piatto rimosso con successo!');
          this.caricaPiatti();
        },
        error: err => {
          console.error('Errore durante la rimozione del piatto', err);
          alert('Errore nella rimozione del piatto');
        }
      });
    }
  }
}
