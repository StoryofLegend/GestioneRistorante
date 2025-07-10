-- Creazione della tabella degli utenti
CREATE TABLE utente (
    id SERIAL PRIMARY KEY,
    nome_utente VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    ruolo VARCHAR(50) NOT NULL,
    data_creazione TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Creazione della tabella dei menu
CREATE TABLE menu (
    id SERIAL PRIMARY KEY,
    nome_piatto VARCHAR(100) NOT NULL,
    descrizione TEXT,
    prezzo DECIMAL(10, 2) NOT NULL,
    disponibile BOOLEAN DEFAULT TRUE,
    data_creazione TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Creazione della tabella degli ordine
CREATE TABLE ordine (
    id SERIAL PRIMARY KEY,
    id_cliente INT REFERENCES utenti(id),
    stato_ordine VARCHAR(50) DEFAULT 'In Attesa',
    data_creazione TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    data_aggiornamento TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Creazione della tabella dei dettagli degli ordine
CREATE TABLE dettaglio_ordine (
    id SERIAL PRIMARY KEY,
    id_ordine INT REFERENCES ordine(id),
    id_menu INT REFERENCES menu(id),
    quantita INT NOT NULL,
    prezzo DECIMAL(10, 2) NOT NULL
);

-- Creazione della tabella delle recensione
CREATE TABLE recensione (
    id SERIAL PRIMARY KEY,
    id_cliente INT REFERENCES utenti(id),
    id_menu INT REFERENCES menu(id),
    valutazione INT NOT NULL CHECK (valutazione BETWEEN 1 AND 5),
    commento TEXT,
    data_creazione TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- Aggiunta di vincoli alle tabelle esistenti

-- Aggiunta di un vincolo UNIQUE per garantire unicità sul nome del piatto nel menu
ALTER TABLE menu ADD CONSTRAINT unico_nome_piatto UNIQUE (nome_piatto);

-- Aggiunta di una foreign key per collegare i dettagli degli ordine al menu
ALTER TABLE dettaglio_ordine ADD CONSTRAINT fk_menu FOREIGN KEY (id_menu) REFERENCES menu(id);

-- Aggiunta di una foreign key per collegare i dettagli degli ordine agli ordine
ALTER TABLE dettaglio_ordine ADD CONSTRAINT fk_ordine FOREIGN KEY (id_ordine) REFERENCES ordine(id);

-- Aggiunta di una foreign key per collegare le recensione agli utenti
ALTER TABLE recensione ADD CONSTRAINT fk_clienti_recensione FOREIGN KEY (id_cliente) REFERENCES utenti(id);

-- Aggiunta di una foreign key per collegare le recensione ai menu
ALTER TABLE recensione ADD CONSTRAINT fk_menu_recensione FOREIGN KEY (id_menu) REFERENCES menu(id);


