package com.kristian.gestione_ristorante.controller;
import com.kristian.gestione_ristorante.dto.OrdineDTO;
import com.kristian.gestione_ristorante.model.Ordine;
import com.kristian.gestione_ristorante.service.OrdineService;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;
import java.util.concurrent.CopyOnWriteArrayList;
import java.io.IOException;
import java.time.LocalDate;
import java.util.Map;
import java.util.HashMap;



@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/ordini")
public class OrdineController {
    private final OrdineService ordineService;

    public OrdineController(OrdineService ordineService) {
        this.ordineService = ordineService;
    }

    @GetMapping("/stato/{stato}")
    public List<Ordine> getOrdiniByStato(@PathVariable String stato) {
        return ordineService.getOrdiniByStato(stato);
    }

    @GetMapping("/ultimo/{clienteId}")
    public ResponseEntity<?> getUltimoOrdineByCliente(@PathVariable Long clienteId) {
        Optional<Ordine> ordine = ordineService.getUltimoOrdineByClienteId(clienteId);

        if(ordine.isPresent()){
            String id = String.valueOf(ordine.get().getId());
            return ResponseEntity.ok(id);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Ordine non trovato");
        }
    }

    @GetMapping("/id/{orderId}")
    public ResponseEntity<?> getOrdineById(@PathVariable Long orderId) {
        Optional<Ordine> ordineOpt = ordineService.getOrdineById(orderId);
        if (ordineOpt.isPresent()) {
            return ResponseEntity.ok(ordineOpt.get());
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Ordine non trovato");
        }
    }


    @GetMapping("/cliente/{clienteId}")
    public List<Ordine> getOrdiniByCliente(@PathVariable Long clienteId) {
        return ordineService.getOrdiniByCliente(clienteId);
    }

    @PostMapping
    public ResponseEntity<?> creaOrdine(@RequestBody OrdineDTO ordineDTO) {
        Long idOrdine = ordineService.creaOrdineDaDTO(ordineDTO);
        String id_ordine = idOrdine.toString();
        return ResponseEntity.ok(id_ordine);

    }


    
    // Esempio: aggiorna stato e notifica SSE
    @PutMapping("/{ordineId}/stato")
    public ResponseEntity<?> aggiornaStatoOrdine(@PathVariable Long ordineId, @RequestParam String nuovoStato) {
        ordineService.aggiornaStatoOrdine(ordineId, nuovoStato);


        return ResponseEntity.ok().build();
    }
        
    @GetMapping("/statistiche/mensili")
    public ResponseEntity<Map<String, Object>> getStatisticheMensili() {
        Map<String, Object> stats = ordineService.getStatisticheMensili();
        return ResponseEntity.ok(stats);
    }

}
