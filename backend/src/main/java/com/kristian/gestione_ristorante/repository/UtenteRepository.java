package com.kristian.gestione_ristorante.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.kristian.gestione_ristorante.model.Utente;

import java.util.List;

@Repository
public interface UtenteRepository extends JpaRepository<Utente, Long> {
    Optional<Utente> findByEmail(String email);
    Optional<Utente> findById(Long id);
    List<Utente> findByRuolo(String ruolo);
    boolean existsByNomeUtenteAndPassword(String nomeUtente, String password);
    Optional<Utente> findByNomeUtenteAndPassword(String nomeUtente, String password);
    
}
