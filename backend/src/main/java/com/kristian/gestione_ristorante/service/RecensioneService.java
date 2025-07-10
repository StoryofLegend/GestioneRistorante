package com.kristian.gestione_ristorante.service;

import com.kristian.gestione_ristorante.model.Recensione;
import com.kristian.gestione_ristorante.repository.RecensioneRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class RecensioneService {
    private final RecensioneRepository recensioneRepository;

    public RecensioneService(RecensioneRepository recensioneRepository) {
        this.recensioneRepository = recensioneRepository;
    }

    public List<Recensione> getRecensioniByMenu(Long menuId) {
    return recensioneRepository.findByMenuId(menuId);
}


    public List<Recensione> getRecensioniByCliente(Long clienteId) {
        return recensioneRepository.findByClienteId(clienteId);
    }

    public void aggiungiRecensione(Recensione recensione) {
        recensioneRepository.save(recensione);
    }
}
