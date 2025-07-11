package com.kristian.gestione_ristorante.service;

import com.kristian.gestione_ristorante.model.Menu;
import com.kristian.gestione_ristorante.repository.MenuRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;


@Service
public class MenuService {
    private final MenuRepository menuRepository;

    public MenuService(MenuRepository menuRepository) {
        this.menuRepository = menuRepository;
    }

    public List<Menu> getAllPiatti() {
        return menuRepository.findAll();
    }

    public List<Menu> getNomePiatto(String nomePiatto) {
        return menuRepository.findByNomePiatto(nomePiatto);
    }

    public void aggiungiPiatto(Menu piatto) {
        menuRepository.save(piatto);
    }

    public Optional<Menu> getPiattoById(Long id) {
        return menuRepository.findById(id);
    }   


    public void rimuoviPiatto(Long id) {
        menuRepository.deleteById(id);
    }
}
