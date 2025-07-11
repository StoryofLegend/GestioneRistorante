package com.kristian.gestione_ristorante.dto;

public class RecensioneDTO {
    private Long id_cliente;
    private Long id_menu;
    private int valutazione;
    private String commento;
    // getter e setter

    public Long getId_cliente(){
        return id_cliente;
    }

    public Long getId_menu(){
        return id_menu;
    }

    public int getValutazione(){
        return valutazione;
    }

    public String getCommento(){
        return commento;
    }

}
