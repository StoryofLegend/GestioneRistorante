package com.kristian.gestione_ristorante.model;

import jakarta.persistence.*;
import lombok.*;
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "dettagli_ordini")
public class DettaglioOrdine {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "id_ordine", nullable = false)
    private Ordine ordine;

    @ManyToOne
    @JoinColumn(name = "id_menu", nullable = false)
    private Menu menu;

    @Column(nullable = false)
    private int quantita;

    @Column(nullable = false)
    private double prezzo;

    public int getQuantita(){
        return quantita;
    }

    public double getPrezzo(){
        return prezzo;
    }
    public void setOrdine(Ordine ordine){
        this.ordine = ordine;
    }

    public void setMenu(Menu menu){
        this.menu = menu;
    }

    public void setQuantita(int qty){
        this.quantita = qty;
    }

    public void setPrezzo(double przz){
        this.prezzo = przz;
    }
}