package com.kristian.gestione_ristorante.controller;

import com.kristian.gestione_ristorante.model.Menu;
import com.kristian.gestione_ristorante.service.MenuService;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.Optional;


import java.util.List;

@RestController
@RequestMapping("/menu")
@CrossOrigin(origins = "http://localhost:4200")
public class MenuController {
    private final MenuService menuService;

    public MenuController(MenuService menuService) {
        this.menuService = menuService;
    }

    @GetMapping
    public List<Menu> getAllPiatti() {
        return menuService.getAllPiatti();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Menu> getPiattoById(@PathVariable Long id) {
        Optional<Menu> menu = menuService.getPiattoById(id);
        return menu.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/categoria/{categoria}")
    public List<Menu> getNomePiatto(@PathVariable String nomePiatto) {
        return menuService.getNomePiatto(nomePiatto);
    }

    @PostMapping
    public void aggiungiPiatto(@RequestBody Menu piatto) {
        menuService.aggiungiPiatto(piatto);
    }

    @DeleteMapping("/{id}")
    public void rimuoviPiatto(@PathVariable Long id) {
        menuService.rimuoviPiatto(id);
    }
}
