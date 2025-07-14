# 2025_assignment3_Kristian_Kovacev_885839

## MVC Gestione Ristorante

## Introduzione 

Il progetto consiste nello sviluppo di un'applicazione per la gestione digitale degli ordini in un ristorante, progettata per ottimizzare il flusso di lavoro tra tre principali attori del sistema: **cliente**, **cuoco** e **amministratore**. L'obiettivo è fornire un sistema efficiente per la gestione degli ordini, del menu e degli utenti.

### Descrizione generale del sistema

Il sistema è suddiviso in tre moduli principali, ognuno associato a un tipo di utente:

- **Cliente**:
   Può visualizzare il menu diviso per categorie, personalizzare il proprio ordine, selezionare quantità, inviarlo e infine lasciare una recensione sui piatti ordinati.
- **Cuoco**:
   Visualizza gli ordini ricevuti, organizza la preparazione dei piatti, aggiorna lo stato di ogni ordine (in preparazione, pronto, servito).
- **Amministratore**:
   Ha accesso a funzionalità CRUD per la gestione del menu (aggiunta, modifica, eliminazione di piatti) e strumenti per la gestione degli utenti del sistema.

Il sistema è stato progettato con una **struttura modulare**, seguendo l’architettura **Model-View-Controller (MVC)**.

### Tecnologie utilizzate

L’architettura del sistema segue il modello **client-server** ed è strutturata su tre livelli principali: **presentazione (frontend)**, **logica applicativa (backend)** e **persistenza dei dati (database)**. È stato adottato un approccio **MVC (Model-View-Controller)** nel backend, separando in modo netto i dati, la logica e le API esposte.

#### Frontend

Il livello di presentazione è stato realizzato utilizzando **Angular**. Il framework gestisce il routing lato client, la comunicazione con le API REST e l’aggiornamento dinamico dell’interfaccia attraverso un sistema di componenti e binding. Ogni tipologia di utente (cliente, cuoco, amministratore) ha accesso a viste e funzionalità diverse, gestite tramite **guardie di routing** e controllo dei ruoli.

#### Backend

La logica applicativa è stata implementata con **Spring Boot**. Il progetto è suddiviso in pacchetti per controller, servizi e repository, seguendo la struttura tipica dei progetti MVC:

- I **controller** espongono le API REST e si occupano della gestione delle richieste HTTP.
- I **servizi** contengono la logica applicativa, come la validazione degli ordini, l’aggiornamento degli stati e il filtraggio delle recensioni.
- I **repository**, basati su JPA, si occupano dell’accesso ai dati tramite interfacce con query dichiarative.

#### Database

Per la persistenza dei dati è stato utilizzato **PostgreSQL**, strutturato in tabelle relazionali: *utenti*, *menu*, *ordini*, *dettagli ordini*, *recensioni*. Le entità sono modellate in Java tramite **JPA**. Le operazioni CRUD interagiscono direttamente con queste entità attraverso le API.



---

## Analisi dei requisiti

### Requisiti funzionali

- Cliente: visualizzazione menu, invio ordine, recensioni
  - Deve poter visualizzare il menu, suddiviso per categorie.
  - Deve poter comporre un ordine selezionando uno o più piatti e indicando la quantità desiderata.
  - Deve poter inviare l’ordine.
  - Deve poter visualizzare lo stato del proprio ordine (in preparazione, pronto).
  - Deve poter lasciare recensioni sui piatti ordinati.
- Cuoco: gestione ordini
  - Deve ricevere e visualizzare gli ordini in tempo reale.
  - Deve poter aggiornare lo stato dell’intero ordine.
- Amministratore: CRUD menu, gestione utenti
  - Deve poter aggiungere, modificare ed eliminare piatti dal menu.
  - Deve poter consultare e gestire l’elenco degli utenti (clienti e cuochi).
  - Deve poter accedere a statistiche di base (es. numero di ordini giornalieri, piatti più richiesti).

---

## Descrizione del problema 

### **Vista d’insieme dell’architettura**

L’applicazione è strutturata secondo un’**architettura a tre livelli**:

- **Frontend (Angular)**: interfaccia utente con componenti dedicati ai diversi attori del sistema.
- **Backend (Spring Boot)**: logica applicativa esposta tramite **API RESTful**.
- **Database (PostgreSQL)**: gestione persistente delle informazioni (utenti, ordini, piatti, recensioni).

La comunicazione tra frontend e backend avviene tramite **HTTP**: Angular invia richieste (GET, POST, PUT, DELETE) e riceve risposte in formato **JSON**. Il backend si occupa di elaborare la logica e interagire con il database, restituendo le risposte richieste dal client.

### Modello MVC nel backend

Il backend implementa l’architettura **Model–View–Controller (MVC)**, in cui ogni responsabilità è chiaramente separata:

- **Controller**: riceve e gestisce le richieste HTTP, delegandole ai service.
- **Service**: contiene la logica applicativa, come la validazione, l’autenticazione, la gestione degli ordini.
- **Repository**: interfaccia diretta con il database tramite Spring Data JPA.

#### Esempio di flusso dati

1. Il client Angular invia una richiesta POST all’endpoint `/ordini`.
2. Il `OrdineController` riceve la richiesta e chiama `OrdineService`.
3. `OrdineService` applica la logica (es. verifica disponibilità, associazione con utente).
4. Il service chiama `OrdineRepository` per salvare l’ordine nel database.
5. Il risultato (ordine salvato) viene restituito al client come risposta JSON.

### **Struttura del frontend Angular**

- Il frontend è suddiviso in:

  - **Componenti**: ogni funzionalità ha un proprio componente (es. `menu.component.ts`, `ordine.component.ts`, `login.component.ts`), che definisce la logica e il template HTML.
  - **Servizi**: classi che gestiscono la comunicazione con il backend tramite `HttpClient` (es. `ordine.service.ts`, `auth.service.ts`).
  - **Moduli**: gestione modulare dell’applicazione (es. `AppModule`, `AdminModule`, `UserModule`) per separare le funzionalità in sezioni.

  I componenti interagiscono con i servizi per inviare richieste HTTP e aggiornare dinamicamente l’interfaccia sulla base dei dati ricevuti.

**Comunicazione client-server**

La comunicazione client-server avviene tramite **API REST**, usando i principali metodi HTTP:

- `GET` per recuperare dati (es. lista piatti)
- `POST` per creare risorse (es. un nuovo ordine)
- `PUT` per aggiornare risorse (es. stato ordine)
- `DELETE` per eliminare risorse (es. un piatto dal menu)

Le risposte sono tutte nel formato **JSON**, con struttura coerente e semplificata per facilitare il parsing nel frontend.

## Modellazione del dominio

### Diagrammi UML 

Class Diagram (Entità principali: Ordine, Piatto, Utente, Recensione, ecc.)

Use Case Diagram (per ogni tipo di utente)

### **Descrizione delle entità e relazioni (ER)**

Il database è progettato secondo un modello relazionale, con vincoli di **integrità referenziale** e chiavi primarie e esterne.  Le entità principali riflettono gli attori e gli oggetti del dominio dell’applicazione:

- **utente**

  - Contiene le informazioni degli utenti registrati (cliente, cuoco, amministratore).

  - Campi chiave: `id`, `nome_utente`, `email`, `password`, `ruolo`, `data_creazione`.

  - `ruolo` determina il comportamento dell’utente nel sistema.

- **menu**

  - Rappresenta i piatti disponibili nel ristorante.

  - Campi chiave: `id`, `nome_piatto`, `descrizione`, `prezzo`, `disponibile`.

  - `nome_piatto` è unico, evitando duplicazioni.

- **ordine**

  - Rappresenta un ordine fatto da un cliente.

  - Campi chiave: `id`, `id_cliente`, `stato_ordine`, `data_creazione`, `data_aggiornamento`.

  - Collegato a `utente` tramite `id_cliente`.

- **dettaglio_ordine**

  - Associa un ordine a uno o più piatti del menu, specificando la quantità e il prezzo.

  - Campi chiave: `id`, `id_ordine`, `id_menu`, `quantita`, `prezzo`.
  - Collega `ordine` e `menu` (molti-a-molti attraverso questa entità).

- **recensione**

  - Permette ai clienti di valutare i piatti ordinati.

  - Campi chiave: `id`, `id_cliente`, `id_menu`, `valutazione`, `commento`, `data_creazione`.

  - Include un vincolo CHECK per assicurare che la valutazione sia tra 1 e 5.

![](/home/kristiankovacev/Documents/Magistrale/ProcessiSviluppoSoftware/Assignment3/MVC_GestioneRistorante/img/ER_2.png)

## Dettagli implementativi

**Struttura dei pacchetti (Spring Boot)**

**Routing e componenti (Angular)**

**Gestione degli ordini**

**Gestione delle recensioni**

**Operazioni CRUD per l’amministratore**

**Gestione utenti e ruoli**

- Registrazione/Login
- Middleware per la protezione dei percorsi

## Istruzioni avvio progetto

## Considerazioni finali

**Codice di esempio**

**Screenshot interfaccia**

**Diagrammi aggiuntivi**

**Link al repository Git**

