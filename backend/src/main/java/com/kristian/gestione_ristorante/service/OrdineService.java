package com.kristian.gestione_ristorante.service;

import com.kristian.gestione_ristorante.model.Ordine;
import com.kristian.gestione_ristorante.model.Utente;
import com.kristian.gestione_ristorante.dto.OrdineDTO;
import com.kristian.gestione_ristorante.repository.OrdineRepository;
import org.springframework.stereotype.Service;
import com.kristian.gestione_ristorante.repository.UtenteRepository;
import java.util.List;
import java.util.Optional;

@Service
public class OrdineService {
    private final OrdineRepository ordineRepository;
    private final UtenteRepository utenteRepository;
    public OrdineService(OrdineRepository ordineRepository, UtenteRepository utenteRepository) {
        this.ordineRepository = ordineRepository;
        this.utenteRepository = utenteRepository;
    }

    public List<Ordine> getOrdiniByStato(String statoOrdine) {
        return ordineRepository.findByStatoOrdine(statoOrdine);
    }


    public List<Ordine> getOrdiniByCliente(Long clienteId) {
        return ordineRepository.findByClienteId(clienteId);
    }

    public Optional<Ordine> getUltimoOrdineByClienteId(Long clienteId) {
        return ordineRepository.findUltimoOrdineByClienteId(clienteId);
    }

    public Long creaOrdineDaDTO(OrdineDTO dto) {
        Optional<Utente> clienteOpt = utenteRepository.findById(dto.id_cliente);
        if (clienteOpt.isEmpty()) {
            throw new RuntimeException("Utente non trovato con id: " + dto.id_cliente);
        }
        Ordine ordine = new Ordine();
        ordine.setCliente(clienteOpt.get());
        ordine.setStatoOrdine(dto.statoOrdine);
        // eventuali date sono gestite da @CreationTimestamp

        ordineRepository.save(ordine);

        Long nuovoId = ordine.getId();
        return nuovoId;
    }

    public void aggiornaStatoOrdine(Long ordineId, String nuovoStato) {
        Ordine ordine = ordineRepository.findById(ordineId).orElseThrow();
        ordine.setStato(nuovoStato);
        ordineRepository.save(ordine);
    }
}
