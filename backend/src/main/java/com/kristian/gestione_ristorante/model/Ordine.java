package com.kristian.gestione_ristorante.model;

import jakarta.persistence.*;
import java.sql.Timestamp;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import java.util.List;
import java.util.ArrayList;


@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Entity
@Table(name = "ordini")
public class Ordine {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "id_cliente", referencedColumnName = "id")
    private Utente cliente;

    @Column(name = "stato_ordine", length = 50, nullable = false)
    private String statoOrdine = "In Attesa";

    @Column(name = "data_creazione", nullable = false, updatable = false)
    @CreationTimestamp
    private Timestamp dataCreazione;

    @Column(name = "data_aggiornamento", nullable = false)
    @UpdateTimestamp
    private Timestamp dataAggiornamento;
    /* 
    @OneToMany(mappedBy = "ordine", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<DettaglioOrdine> dettagliOrdine = new ArrayList<>();
    */
    public void setStato(String nuovoStato) {
        this.statoOrdine = nuovoStato;
    }

    public Long getId(){
        return id;
    }


}