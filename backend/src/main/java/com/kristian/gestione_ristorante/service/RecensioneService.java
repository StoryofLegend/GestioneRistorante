package com.kristian.gestione_ristorante.service;
import com.kristian.gestione_ristorante.model.Recensione;
import com.kristian.gestione_ristorante.repository.RecensioneRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import com.kristian.gestione_ristorante.dto.RecensioneDTO;
import com.kristian.gestione_ristorante.model.Utente;
import com.kristian.gestione_ristorante.model.Menu;
import java.time.LocalDateTime;
import com.kristian.gestione_ristorante.repository.UtenteRepository;
import com.kristian.gestione_ristorante.repository.MenuRepository;


@Service
public class RecensioneService {
    private final RecensioneRepository recensioneRepository;
    private final UtenteRepository utenteRepository;
    private final MenuRepository menuRepository;

    public RecensioneService(RecensioneRepository recensioneRepository, 
                         UtenteRepository utenteRepository, 
                         MenuRepository menuRepository) {
        this.recensioneRepository = recensioneRepository;
        this.utenteRepository = utenteRepository;
        this.menuRepository = menuRepository;
    }


    public List<Recensione> getRecensioniByMenu(Long menuId) {
    return recensioneRepository.findByMenuId(menuId);
}


    public List<Recensione> getRecensioniByCliente(Long clienteId) {
        return recensioneRepository.findByClienteId(clienteId);
    }

    public void aggiungiRecensione(RecensioneDTO dto) {
        Recensione recensione = new Recensione();
        
        Utente cliente = utenteRepository.findById(dto.getId_cliente())
                            .orElseThrow(() -> new RuntimeException("Cliente non trovato"));
        Menu menu = menuRepository.findById(dto.getId_menu())
                        .orElseThrow(() -> new RuntimeException("Menu non trovato"));

        recensione.setCliente(cliente);
        recensione.setMenu(menu);
        recensione.setValutazione(dto.getValutazione());
        recensione.setCommento(dto.getCommento());
        recensione.setDataCreazione(LocalDateTime.now());

        recensioneRepository.save(recensione);
    }

}
