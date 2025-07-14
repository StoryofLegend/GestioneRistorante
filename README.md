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

Il pattern architetturale predominante in questo progetto è il **Model-View-Controller**, applicato soprattutto nel backend sviluppato con **Spring Boot**, ma anche in parte nel frontend Angular (con una separazione tra componenti, template e servizi).

- **Model**: rappresenta il livello dei dati. In questo progetto, il Model è costituito dalle entità JPA (`Utente`, `Ordine`, `Menu`, `Recensione`, ecc.), che mappano le tabelle del database PostgreSQL. Queste entità riflettono il dominio dell’applicazione e vengono utilizzate sia nei servizi che nei repository.
- **View**: è rappresentata nel frontend Angular, dove ogni componente ha associati un template HTML e uno stile SCSS. La View è responsabile della presentazione dei dati e dell’interazione con l’utente, ma non contiene logica di business.
- **Controller**: nel backend, i controller Spring (ad esempio `OrdineController`, `MenuController`) ricevono le richieste HTTP, ne interpretano il contenuto e delegano l’esecuzione delle operazioni al livello di servizio. Questa separazione consente di isolare la logica di routing dalla logica di business, migliorando la manutenibilità del codice.

L’utilizzo del pattern MVC ha consentito una chiara suddivisione delle responsabilità, facilitando l’estensione futura del sistema e l’integrazione di nuove funzionalità (come, ad esempio, la gestione di notifiche o un sistema di pagamento).

### **Repository Pattern**

Il Repository Pattern è stato adottato nel backend tramite l’utilizzo delle **interfacce `JpaRepository`** di Spring Data. Questo pattern ha il compito di **astrarre l’accesso ai dati**, nascondendo la complessità dell’interazione diretta con il database.

Ogni entità (`Menu`, `Ordine`, `Utente`) ha un corrispondente repository (`MenuRepository`, `OrdineRepository`) che espone metodi per le operazioni CRUD (Create, Read, Update, Delete) e query personalizzate. Questo pattern permette di avere sia query semplici che sono generate automaticamente da Spring Data sia query più complesse.

### **Service Layer Pattern**

Un altro pattern importante adottato è il **Service Layer**, che prevede la creazione di una classe dedicata per gestire la **logica applicativa**.

Ad esempio, `OrdineService` gestisce tutto ciò che riguarda l'elaborazione di un ordine: controlla se l’utente è valido, se i piatti richiesti sono disponibili, calcola il totale, aggiorna lo stato dell’ordine e lo salva. Questo strato è il cuore dell'applicazione e rappresenta un livello intermedio tra i controller e i repository.

L'utilizzo del service layer permette di utilizzare le funzionalità di un service da più controller poichè viene separata la logica di business e consente di apportare modifiche senza toccare il controller o il repository. 

### **Singleton (implicitamente)**

Molti dei **bean di Spring** (come i service) sono implementati come **singleton**, ovvero viene creata un’unica istanza condivisa durante tutto il ciclo di vita dell’applicazione.

### **Observer Pattern (nel frontend con Angular)**

Nel frontend, Angular sfrutta l’**Observer Pattern**. Questo meccanismo è utilizzato per:

- Rimanere in ascolto di cambiamenti nei dati.
- Reagire a eventi asincroni (come risposte HTTP).
- Aggiornare dinamicamente l’interfaccia utente senza ricaricare l’intera pagina.

Ad esempio, quando il cuoco aggiorna lo stato di un ordine, il client riceve la nuova versione dei dati e aggiorna automaticamente la vista.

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

![Diagramma ER](img/ER_2.png)

## Dettagli implementativi

**Struttura dei pacchetti (Spring Boot)**

Il backend dell’applicazione è sviluppato utilizzando **Spring Boot** e segue una suddivisione modulare e ben organizzata in package che riflettono le diverse responsabilità dell’applicazione.
 Il package principale `com.kristian.gestione_ristorante` contiene al suo interno i seguenti sottopacchetti:

- **controller**: ospita tutti i controller REST, responsabili della gestione delle richieste HTTP in entrata. Ogni controller (ad esempio `MenuController`, `OrdineController`, `UtenteController`, ecc.) espone endpoint per l’accesso alle rispettive funzionalità.
- **service**: contiene la logica di business. I service, come `MenuService` o `OrdineService`, fungono da intermediari tra i controller e il livello di persistenza, delegando le operazioni più complesse.
- **repository**: implementa l’accesso al database tramite l’interfaccia `JpaRepository` di Spring Data. Ogni entità ha il proprio repository dedicato, facilitando le operazioni CRUD.
- **model**: include le entità JPA che mappano le tabelle del database (`Ordine`, `Utente`, `Menu`, ecc.), rappresentando il dominio dell’applicazione.
- **dto**: definisce oggetti intermedi per il trasferimento dei dati tra frontend e backend, separando il modello interno dall’interfaccia pubblica esposta tramite API.
- **GestioneRistoranteApplication.java**: rappresenta il punto di avvio dell’applicazione Spring Boot.

**Routing e componenti (Angular)**

Il frontend è sviluppato in **Angular** e suddiviso in tre moduli principali: `admin`, `cliente` e `cuoco`, ognuno con un proprio routing dedicato. Questo approccio modulare consente di separare le funzionalità in base al ruolo dell’utente.

- Il modulo `admin` include componenti per la gestione dei piatti (`gestione-piatti`), la visualizzazione delle statistiche (`statistiche`), la gestione utenti e la dashboard amministrativa.
- Il modulo `cliente` consente al cliente di consultare il menu, ordinare i piatti e lasciare recensioni tramite componenti dedicati.
- Il modulo `cuoco` fornisce un’interfaccia semplice e funzionale per la visualizzazione e gestione degli ordini in preparazione.
- La componente `login` gestisce l'autenticazione degli utenti.
- I file `app.routes.ts` e i `routing.module.ts` per ogni modulo gestiscono in modo chiaro e modulare la navigazione tra le pagine, con percorsi protetti in base al ruolo dell’utente.

L’interfaccia è **reattiva e responsive**, progettata per adattarsi a diversi dispositivi e ruoli, grazie all’uso mirato di `SCSS` e a un design strutturato per migliorare l’esperienza utente.

**Gestione degli ordini**

La gestione degli ordini è una delle funzionalità chiave del sistema. L’utente cliente può creare un ordine selezionando piatti dal menu. Ogni ordine può contenere uno o più elementi, rappresentati tramite l’entità `DettaglioOrdine`, che funge da tabella ponte tra `Ordine` e `Menu`.
 Il backend espone endpoint REST per creare, leggere e aggiornare gli ordini (`OrdineController`, `DettaglioOrdineController`) e calcola automaticamente il totale in base ai piatti selezionati.
 Nel frontend, il componente `ordini.component.ts` per cliente consente l’interazione con il carrello e la conferma dell’ordine, mentre il modulo `cuoco` visualizza gli ordini in preparazione, aggiornandone lo stato.

**Gestione delle recensioni**

Dopo aver completato un ordine, il cliente può lasciare una recensione. Il backend gestisce questa funzionalità tramite il `RecensioneController` e il `RecensioneService`, mentre nel frontend è presente un componente dedicato (`recensione.component.ts`) all’interno del modulo `cliente`.
 Ogni recensione è associata a un utente e a un piatto, consentendo così agli amministratori di raccogliere feedback utili per il miglioramento dell’offerta culinaria.

**Operazioni CRUD per l’amministratore**

L’amministratore ha accesso a un pannello di gestione completo, accessibile nel modulo `admin`. Attraverso componenti come `gestione-piatti.component.ts` e `utenti.component.ts`, è possibile:

- Aggiungere, modificare e rimuovere piatti dal menu;
- Gestire gli utenti registrati e modificarne ruoli o autorizzazioni;
- Visualizzare statistiche aggregate relative agli ordini e alle recensioni nella dashboard (`statistiche.component.ts`).

Dal lato backend, le operazioni CRUD sono gestite da controller come `MenuController` e `UtenteController`, con l’ausilio dei rispettivi service e repository.



