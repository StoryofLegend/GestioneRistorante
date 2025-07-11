package com.kristian.gestione_ristorante.repository;

import com.kristian.gestione_ristorante.model.Menu;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface MenuRepository extends JpaRepository<Menu, Long> {
    List<Menu> findByNomePiatto(String nomePiatto);

    List<Menu> findByDisponibileTrue(); // Trova solo i piatti disponibili
    Optional<Menu> findById(Long idMenu);

}
