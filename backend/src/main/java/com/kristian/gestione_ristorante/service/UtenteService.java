package com.kristian.gestione_ristorante.service;

import com.kristian.gestione_ristorante.model.Utente;
import com.kristian.gestione_ristorante.repository.UtenteRepository;
import org.springframework.stereotype.Service;
import java.util.Optional;
import java.util.List;

@Service
public class UtenteService {
    private final UtenteRepository utenteRepository;

    public UtenteService(UtenteRepository utenteRepository) {
        this.utenteRepository = utenteRepository;
    }

    public Optional<Utente> getUtenteByEmail(String email) {
        return utenteRepository.findByEmail(email);
    }

    public List<Utente> getUtentiByRuolo(String ruolo) {
        return utenteRepository.findByRuolo(ruolo);
    }

    public void registraUtente(Utente utente) {
        utenteRepository.save(utente);
    }

    public boolean checkUtente(String nomeUtente, String password) {
        return utenteRepository.existsByNomeUtenteAndPassword(nomeUtente, password);
    }

    public Optional<Utente> getUtenteById(String nomeUtente, String password) {
        return utenteRepository.findByNomeUtenteAndPassword(nomeUtente, password);
    }

    public Optional<Utente> getRuolobyNomePassword(String nomeUtente, String password) {
        return utenteRepository.findByNomeUtenteAndPassword(nomeUtente, password);
    }

    public List<Utente> getAllUtenti() {
        return utenteRepository.findAll();
    }

    public boolean eliminaUtente(Long id) {
        if (utenteRepository.existsById(id)) {
            utenteRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
