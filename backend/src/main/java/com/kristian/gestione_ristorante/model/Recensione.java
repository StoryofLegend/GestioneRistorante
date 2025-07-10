package com.kristian.gestione_ristorante.model;


import jakarta.persistence.*;
import java.time.LocalDateTime;
import lombok.*;

@Entity
@Table(name = "recensioni")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Recensione {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "id_cliente", referencedColumnName = "id")
    private Utente cliente;

    @ManyToOne
    @JoinColumn(name = "id_menu", referencedColumnName = "id")
    private Menu menu;

    @Column(nullable = false)
    private int valutazione;

    @Column(columnDefinition = "TEXT")
    private String commento;

    @Column(name = "data_creazione", columnDefinition = "TIMESTAMP DEFAULT CURRENT_TIMESTAMP")
    private LocalDateTime dataCreazione;
}