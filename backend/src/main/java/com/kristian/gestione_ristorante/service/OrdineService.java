package com.kristian.gestione_ristorante.service;

import com.kristian.gestione_ristorante.model.Ordine;
import com.kristian.gestione_ristorante.model.Utente;
import com.kristian.gestione_ristorante.dto.OrdineDTO;
import com.kristian.gestione_ristorante.repository.OrdineRepository;
import org.springframework.stereotype.Service;
import com.kristian.gestione_ristorante.repository.UtenteRepository;
import com.kristian.gestione_ristorante.repository.DettaglioOrdineRepository;
import java.util.List;
import java.util.Optional;
import java.sql.Timestamp;
import com.kristian.gestione_ristorante.model.DettaglioOrdine;

import java.time.LocalDate;
import java.util.Map;
import java.util.List;
import java.util.HashMap;

@Service
public class OrdineService {
    private final OrdineRepository ordineRepository;
    private final UtenteRepository utenteRepository;
    private final DettaglioOrdineRepository dettaglioOrdineRepository;

    public OrdineService(OrdineRepository ordineRepository, UtenteRepository utenteRepository, DettaglioOrdineRepository dettaglioOrdineRepository) {
        this.ordineRepository = ordineRepository;
        this.utenteRepository = utenteRepository;
        this.dettaglioOrdineRepository = dettaglioOrdineRepository;
    }

    public List<Ordine> getOrdiniByStato(String statoOrdine) {
        return ordineRepository.findByStatoOrdine(statoOrdine);
    }


    public List<Ordine> getOrdiniByCliente(Long clienteId) {
        return ordineRepository.findByClienteId(clienteId);
    }

    public Optional<Ordine> getOrdineById(Long orderId){
        return ordineRepository.findById(orderId);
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

    public Map<String, Object> getStatisticheMensili() {
        LocalDate now = LocalDate.now();
        Timestamp inizioMese = Timestamp.valueOf(now.withDayOfMonth(1).atStartOfDay());
        Timestamp fineMese = Timestamp.valueOf(now.withDayOfMonth(now.lengthOfMonth()).atTime(23, 59, 59));

        // Recupera tutti gli ordini del mese
        List<Ordine> ordiniMese = ordineRepository.findByDataCreazioneBetween(inizioMese, fineMese);

        int piattiTotali = 0;
        double guadagnoTotale = 0.0;

        for (Ordine ordine : ordiniMese) {
            // 
            List<DettaglioOrdine> dettagli = dettaglioOrdineRepository.findByOrdineId(ordine.getId());
            if (dettagli != null) {
                for (DettaglioOrdine d : dettagli) {
                    piattiTotali += d.getQuantita();
                    guadagnoTotale += d.getPrezzo() * d.getQuantita();
                }
            }
        }

        Map<String, Object> response = new HashMap<>();
        response.put("piattiTotali", piattiTotali);
        response.put("guadagnoTotale", guadagnoTotale);

        return response;
    }

}
