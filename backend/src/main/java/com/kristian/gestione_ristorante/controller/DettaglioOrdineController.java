package com.kristian.gestione_ristorante.controller;
import com.kristian.gestione_ristorante.dto.DettaglioOrdineDTO;
import com.kristian.gestione_ristorante.model.DettaglioOrdine;
import com.kristian.gestione_ristorante.service.DettaglioOrdineService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/dettaglio-ordine")
public class DettaglioOrdineController {
    private final DettaglioOrdineService dettaglioOrdiniService;

    public DettaglioOrdineController(DettaglioOrdineService dettaglioOrdiniService) {
        this.dettaglioOrdiniService = dettaglioOrdiniService;
    }

    @GetMapping("/{ordineId}")
    public List<DettaglioOrdine> getDettagliByOrdine(@PathVariable Long ordineId) {
        return dettaglioOrdiniService.getDettagliByOrdineId(ordineId);
    }

    @PostMapping
    public void creaDettaglioOrdine(@RequestBody DettaglioOrdineDTO dettaglioOrdine) {
        dettaglioOrdiniService.creaDettaglioOrdine(dettaglioOrdine);
    }
}