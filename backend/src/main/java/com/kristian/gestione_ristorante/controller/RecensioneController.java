package com.kristian.gestione_ristorante.controller;

import com.kristian.gestione_ristorante.model.Recensione;
import com.kristian.gestione_ristorante.service.RecensioneService;
import org.springframework.web.bind.annotation.*;
import com.kristian.gestione_ristorante.dto.RecensioneDTO;
import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/recensioni")
public class RecensioneController {
    private final RecensioneService recensioneService;

    public RecensioneController(RecensioneService recensioneService) {
        this.recensioneService = recensioneService;
    }

    @GetMapping("/menu/{menuID}")
    public List<Recensione> getRecensioniByPiatto(@PathVariable Long menuID) {
        return recensioneService.getRecensioniByMenu(menuID);
    }

    @GetMapping("/cliente/{clienteId}")
    public List<Recensione> getRecensioniByCliente(@PathVariable Long clienteId) {
        return recensioneService.getRecensioniByCliente(clienteId);
    }

    @PostMapping
    public void aggiungiRecensione(@RequestBody RecensioneDTO recensioneDTO) {
        recensioneService.aggiungiRecensione(recensioneDTO);
    }

}
