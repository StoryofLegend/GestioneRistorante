import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DettaglioOrdineService } from '../../services/dettaglio-ordine.service';
import { MenuService } from '../../services/menu.service';
import { DettaglioOrdine } from '../../models/dettaglio-ordine.model';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Menu } from '../../models/menu.model';
import { OrdineService } from '../../services/ordine.service';
import { Ordine } from '../../models/ordine.model';

@Component({
  selector: 'app-ordini',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ordini.component.html',
  styleUrls: ['./ordini.component.scss']
})

export class OrdiniComponent implements OnInit {
  ordineId!: number;
  ordine!: Ordine;
  ordineDetails: DettaglioOrdine[] = [];
  menuMap: Map<number | undefined, Menu> = new Map();

  menuMapLoaded: boolean = false;
  eventSource: EventSource | null = null;
  constructor(
    private route: ActivatedRoute,
    private dettaglioOrdineService: DettaglioOrdineService,
    private router: Router,
    private authService: AuthService,
    private menuService: MenuService,
    private ordineService: OrdineService
  ) {}

   ngOnInit(): void {
    this.ordineId = Number(this.route.snapshot.paramMap.get('id'));

    // Step 1: Carico tutti i menu in menuMap
    this.menuService.getAllPiatti().subscribe({
      next: (menuList: Menu[]) => {
        this.menuMap = new Map(menuList.map(menu => [menu.id, menu]));
        this.menuMapLoaded = true;

        // Step 2: Carico i dettagli ordine
        this.loadDettagliOrdine();
      },
      error: (err) => {
        console.error('Errore nel caricamento dei menu:', err);
      }
    });

    this.ordineService.getOrdineById(this.ordineId).subscribe({
      next: (ordineData: Ordine) => {
        this.ordine = ordineData;
      },
      error: (err) => {
        console.error('Errore nel caricamento dell\'ordine:', err);
      }
    });

   
  }
 



  private loadDettagliOrdine(): void {
    this.dettaglioOrdineService.getDettagliByOrdineId(this.ordineId).subscribe({
      next: (data) => {
        // Mappo ogni dettaglio per salvare solo l'ID del menu
        this.ordineDetails = data.map((d: any) => ({
          ...d,
          menu: d.menu.id // conservo solo l'id
        }));

        // Debug: nomi dei piatti
        const nomiPiatti = this.ordineDetails.map(d => this.getNomePiatto(d.menu));
        console.log('Nomi dei piatti ordinati:', nomiPiatti);
      },
      error: (err) => {
        console.error('Errore nel recuperare i dettagli ordine:', err);
      }
    });
  }

  getNomePiatto(idMenu: number): string {
    return this.menuMap.get(idMenu)?.nomePiatto ?? 'Piatto sconosciuto';
  }

  get prezzoTotale(): number {
    return this.ordineDetails.reduce((total, d) => total + d.prezzo * d.quantita, 0);
  }

  getStatoLeggibile(stato: string): string {
    switch(stato) {
      case 'IN_ATTESA': return 'In attesa';
      case 'COMPLETATO': return 'Completato';
      default: return stato;
    }
  }


  vaiAllaRecensione(menu: number | any) {
    const id_menu = typeof menu === 'number' ? menu : menu.id;
    const id_cliente = this.authService.getUtenteId();
    this.router.navigate(['/cliente/recensione', id_menu, id_cliente]);
  }
}


