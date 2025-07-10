package com.kristian.gestione_ristorante.service;
import com.kristian.gestione_ristorante.dto.DettaglioOrdineDTO;
import com.kristian.gestione_ristorante.model.DettaglioOrdine;
import com.kristian.gestione_ristorante.model.Menu;
import com.kristian.gestione_ristorante.model.Ordine;
import com.kristian.gestione_ristorante.repository.DettaglioOrdineRepository;
import com.kristian.gestione_ristorante.repository.MenuRepository;
import com.kristian.gestione_ristorante.repository.OrdineRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class DettaglioOrdineService {
    private final DettaglioOrdineRepository dettaglioOrdiniRepository;
    private final OrdineRepository ordineRepository;
    private final MenuRepository menuRepository;

    public DettaglioOrdineService(DettaglioOrdineRepository dettaglioOrdiniRepository, OrdineRepository ordineRepository, MenuRepository menuRepository) {
        this.dettaglioOrdiniRepository = dettaglioOrdiniRepository;
        this.ordineRepository = ordineRepository;
        this.menuRepository = menuRepository;
    }

    public List<DettaglioOrdine> getDettagliByOrdineId(Long ordineId) {
        return dettaglioOrdiniRepository.findByOrdineId(ordineId);
    }

    public void creaDettaglioOrdine(DettaglioOrdineDTO dto){
        Optional<Ordine> ordineOpt = ordineRepository.findById(dto.ordine);
        Optional<Menu> menuOpt = menuRepository.findById(dto.menu);
        if (ordineOpt.isEmpty() || menuOpt.isEmpty()) {
            throw new RuntimeException("Non trovato");
        }

        DettaglioOrdine dettaglioOrdine = new DettaglioOrdine();
        dettaglioOrdine.setOrdine(ordineOpt.get());
        dettaglioOrdine.setMenu(menuOpt.get());
        dettaglioOrdine.setQuantita(dto.quantita);
        dettaglioOrdine.setPrezzo(dto.prezzo);

        dettaglioOrdiniRepository.save(dettaglioOrdine);
    }
}
