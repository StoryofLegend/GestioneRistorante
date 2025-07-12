import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuService } from '../../services/menu.service';
import { Menu } from '../../models/menu.model';
import { Recensione } from '../../models/recensione.model';
import { OrdineService } from '../../services/ordine.service';
import { DettaglioOrdineService } from '../../services/dettaglio-ordine.service';
import { UtenteService } from '../../services/utente.service';
import { RecensioneService } from '../../services/recensione.service';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent implements OnInit {
  piatti: Menu[] = [];
  quantitaMap: { [piattoId: number]: number } = {};
  recensioniAperte = new Map<number, boolean>();
  recensioniMap = new Map<number, Recensione[]>();
  constructor(
    private menuService: MenuService, 
    private ordineService : OrdineService, 
    private utenteService: UtenteService, 
    private authService: AuthService, 
    private dettaglioOrdineService: DettaglioOrdineService,
    private router: Router,
    private recensioneService: RecensioneService
  ) {}

  ngOnInit(): void {
    this.menuService.getAllPiatti().subscribe({
      next: (data) => {
        this.piatti = data;
        this.inizializzaQuantita();
      },
      error: (err) => {
        console.error('Errore nel recuperare i piatti:', err);
      }
    });
  }

  private inizializzaQuantita(): void {
    this.piatti.filter(p => p.id !== undefined).forEach(p => {
      this.quantitaMap[p.id!] = 0;
    });
  }

  private getDettagliOrdine() {
    return this.piatti
      .filter(p => p.id !== undefined && this.quantitaMap[p.id] > 0) // filtro solo quelli con id definito
      .map(p => ({
        id_menu: p.id!,  // uso l'operatore ! perché ora so che p.id non è undefined
        quantita: this.quantitaMap[p.id!],
        prezzo: p.prezzo
      }));
  }

   private inviaDettagliOrdine(ordineId: number, dettagli: {id_menu: number, quantita: number, prezzo: number}[]): void {
    dettagli.forEach(piatto => {
      this.dettaglioOrdineService.creaDettaglioOrdine(
        ordineId,
        piatto.id_menu,
        piatto.quantita,
        piatto.prezzo
      ).subscribe({
        next: () => {
          console.log(`Dettaglio ordine per piatto ${piatto.id_menu} creato.`);
        },
        error: () => {
          alert(`Errore nel dettaglio ordine per piatto ${piatto.id_menu}`);
        }
      });
    });
  }

  private resetQuantita(): void {
    this.piatti.filter(p => p.id !== undefined).forEach(p => {
      this.quantitaMap[p.id!] = 0;
    });
  }

  confermaOrdine(): void {
    const dettagli = this.getDettagliOrdine();

    if (dettagli.length === 0) {
      alert("Seleziona almeno un piatto.");
      return;
    }
    
    const utenteId = this.authService.getUtenteId();
    if (!utenteId) {
      alert("Utente non autenticato.");
      return;
    }

    alert(utenteId);
    this.inviaOrdine(Number(utenteId), dettagli);

  }

  private inviaOrdine(utenteId: number, dettagli: {id_menu: number, quantita: number, prezzo: number}[]): void {
    this.ordineService.creaOrdine(utenteId, 'IN_ATTESA').subscribe({
      next: (idOrdine) => {
        const ordineId = Number(idOrdine);
        alert("Ordine inviato con successo!");
        this.inviaDettagliOrdine(ordineId, dettagli);
        this.resetQuantita();
        this.router.navigate(['/cliente/ordini', ordineId]);

      },
      error: () => {
        alert("Errore durante l'invio dell'ordine.");
      }
    });
  }

  getQuantita(piatto: any): number {
    return piatto?.id !== undefined ? this.quantitaMap[piatto.id] ?? 0 : 0;
  }

  setQuantita(piatto: any, value: number): void {
    if (piatto?.id !== undefined) {
      this.quantitaMap[piatto.id] = value;
    }
  }

  toggleRecensione(piattoId: number) {
    if (piattoId === undefined) return;
    const aperto = this.recensioniAperte.get(piattoId) || false;

    if (aperto) {
      // se già aperto, chiudo
      this.recensioniAperte.set(piattoId, false);
    } else {
      // apro e carico recensioni se non già caricate
      if (!this.recensioniMap.has(piattoId)) {
        this.recensioneService.getRecensioniByPiatto(piattoId).subscribe({
          next: (recensioni) => {
            this.recensioniMap.set(piattoId, recensioni);
            this.recensioniAperte.set(piattoId, true);
          },
          error: (err) => {
            console.error('Errore caricamento recensioni', err);
            this.recensioniMap.set(piattoId, []);
            this.recensioniAperte.set(piattoId, true);
          }
        });
      } else {
        this.recensioniAperte.set(piattoId, true);
      }
    }
  }
}

