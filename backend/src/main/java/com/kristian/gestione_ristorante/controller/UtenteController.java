package com.kristian.gestione_ristorante.controller;

import com.kristian.gestione_ristorante.model.Utente;
import com.kristian.gestione_ristorante.service.UtenteService;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/utenti")
public class UtenteController {
    private final UtenteService utenteService;

    public UtenteController(UtenteService utenteService) {
        this.utenteService = utenteService;
    }

    @GetMapping("/id")
    public ResponseEntity<?> getUtenteById(@PathVariable String nomeUtente, String password) {
        Optional<Utente> utenteId = utenteService.getUtenteById(nomeUtente, password);
        if (utenteId.isPresent()) {
            Long id = utenteId.get().getId();
            return ResponseEntity.ok(String.valueOf(id));
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Utente non trovato");
        }
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<?> getUtenteByEmail(@PathVariable String email) {
        Optional<Utente> utenteMail = utenteService.getUtenteByEmail(email);
        return ResponseEntity.ok(utenteMail.get().getEmail());
    }

    
    @GetMapping("/ruolo/{ruolo}")
    public List<Utente> getUtentiByRuolo(@PathVariable String ruolo) {
        return utenteService.getUtentiByRuolo(ruolo);
    }
    /* 
    @PostMapping
    public void registraUtente(@RequestBody Utente utente) {
        utenteService.registraUtente(utente);
    }
    */
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Utente utente) {
    boolean autenticato = utenteService.checkUtente(utente.getNomeUtente(), utente.getPassword());

        if (autenticato) {
           Optional<Utente> userAuth = utenteService.getRuolobyNomePassword(utente.getNomeUtente(), utente.getPassword());
           String ruolo = userAuth.get().getRuolo();
           String id =  String.valueOf(userAuth.get().getId());

            return ResponseEntity.ok(id + " " + ruolo);
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Credenziali non valide");

        }


    }   
    @GetMapping
    public List<Utente> getAllUtenti() {
        return utenteService.getAllUtenti(); 
    }

    @PostMapping
    public ResponseEntity<Void> registraUtente(@RequestBody Utente utente) {
        utenteService.registraUtente(utente);
        return ResponseEntity.status(HttpStatus.CREATED).build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminaUtente(@PathVariable Long id) {
        boolean eliminato = utenteService.eliminaUtente(id);
        if (eliminato) {
            return ResponseEntity.ok().build();
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Utente non trovato");
        }
    }
}
