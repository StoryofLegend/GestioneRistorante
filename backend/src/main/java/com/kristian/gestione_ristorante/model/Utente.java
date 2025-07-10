package com.kristian.gestione_ristorante.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import lombok.*;
// Genera automaticamente i metodi getter e setter per tutti i campi della classe e i metodi equals, toString
@Data
// Genera un costruttore senza argomenti
@NoArgsConstructor
// Genera un costruttore con un argomento per ciascun campo della classe
@AllArgsConstructor
// Genera un costruttore con un argomento per ciascun campo della classe
@Builder
// Indica che la classe è un'entità.
@Entity
// Indica il nome della tabella nel database
@Table(name = "utenti")
public class Utente {
    // Indica che il campo è una chiave primaria
    @Id
    // Indica che il campo è una chiave primaria e che il valore è generato automaticamente dal database in modo incrementale
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "nome_utente", length = 50, nullable = false, unique = true)
    private String nomeUtente;
    @Column(name = "email", length = 100, nullable = false, unique = true)
    private String email;
    @Column(name = "password", length = 255, nullable = false)
    private String password;

    @Column(name = "ruolo", length = 50, nullable = false)
    private String ruolo;
    @Column(name = "data_creazione", nullable = false, updatable = false)
    private LocalDateTime dataCreazione;

    public String getNomeUtente(){
        return nomeUtente;
    }

    public String getPassword(){
        return password;
    }

    public String getRuolo(){
        return ruolo;
    }

    public String getEmail(){
        return email;
    }

    public Long getId(){
        return id;
    }
}