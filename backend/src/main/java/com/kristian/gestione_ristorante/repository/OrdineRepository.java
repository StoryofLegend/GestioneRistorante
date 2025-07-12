package com.kristian.gestione_ristorante.repository;

import com.kristian.gestione_ristorante.model.Ordine;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
import java.util.Optional;
import java.time.LocalDate;
import java.sql.Timestamp;

public interface OrdineRepository extends JpaRepository<Ordine, Long> {
    
    // Trova tutti gli ordini di un determinato cliente
    List<Ordine> findByClienteId(Long clienteId);

    // Trova tutti gli ordini con uno stato specifico
    List<Ordine> findByStatoOrdine(String statoOrdine);

    @Query("SELECT o FROM Ordine o WHERE o.cliente.id = :clienteId ORDER BY o.dataCreazione DESC")
    Optional<Ordine> findUltimoOrdineByClienteId(Long clienteId);

    Optional<Ordine> findById(Long id);

    List<Ordine> findByDataCreazioneBetween(Timestamp start, Timestamp end);


}