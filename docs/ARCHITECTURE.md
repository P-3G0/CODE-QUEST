# Architettura di CODE-QUEST

## Obiettivi architetturali

1. Un'unica applicazione web installabile come PWA su Android e utilizzabile da browser desktop.
2. Funzionamento offline per lezioni, esercizi e progressi già disponibili sul dispositivo.
3. Motore didattico indipendente dai singoli corsi.
4. Contenuti didattici descritti con dati versionabili, non incorporati nelle schermate.
5. Esecuzione del codice isolata dall'interfaccia utente.

## Stack previsto

- **Frontend:** React + TypeScript.
- **Build e sviluppo:** Vite.
- **PWA/offline:** service worker e cache applicativa; IndexedDB per dati e progressi.
- **Editor:** CodeMirror 6.
- **Python:** Pyodide eseguito in Web Worker, con limiti e gestione degli errori.
- **Test:** Vitest per unit test e Playwright per verifiche end-to-end.
- **Visualizzazioni didattiche:** componenti SVG/CSS e animazioni accessibili.

Le dipendenze definitive saranno introdotte gradualmente e validate con build e test automatici.

## Moduli logici

- **app-shell:** navigazione, layout, schermate e impostazioni.
- **learning-engine:** lezioni, esercizi, valutazione e feedback.
- **course-registry:** scoperta e caricamento dei pacchetti corso.
- **progress:** avanzamento, tentativi, ripasso e statistiche.
- **gamification:** XP, livelli, missioni e obiettivi.
- **visualization:** animazioni e rappresentazioni dei concetti.
- **runtime:** esecuzione isolata dei linguaggi supportati.
- **storage:** persistenza locale, migrazioni e backup.

## Struttura prevista

```text
CODE-QUEST/
├── apps/
│   └── web/                 # Applicazione PWA
├── packages/
│   ├── learning-engine/     # Motore didattico
│   ├── course-registry/     # Registrazione dei corsi
│   ├── progress/            # Progressi e ripasso
│   ├── gamification/        # XP e ricompense
│   ├── visualization/       # Componenti visuali
│   ├── storage/             # Persistenza locale
│   └── runtimes/            # Adapter per runtime linguaggi
├── courses/
│   └── python/              # Primo pacchetto didattico
├── docs/
├── tests/
└── .github/workflows/
```

## Contratti dei corsi

Ogni corso dovrà dichiarare almeno:
- identificativo stabile e versione;
- titolo, lingua e descrizione;
- prerequisiti e obiettivi;
- unità, lezioni ed esercizi;
- risorse visuali e dipendenze runtime richieste.

Il motore non dovrà dipendere da identificativi o logiche specifiche di Python.

## Offline e dati

- Le risorse essenziali dell'app saranno precaricate o memorizzate nella cache.
- Le lezioni scaricate saranno consultabili senza rete.
- I progressi saranno salvati localmente in IndexedDB.
- Backup ed esportazione saranno previsti prima di introdurre sincronizzazione cloud.
- Gli aggiornamenti dei contenuti dovranno essere versionati e non cancellare i progressi.

## Sicurezza dell'esecuzione

Il codice degli esercizi non deve bloccare l'interfaccia. Python sarà eseguito in un Web Worker dedicato; timeout, messaggi di errore e riavvio del worker saranno gestiti esplicitamente. Non si deve presentare il sandbox didattico come ambiente sicuro per codice non fidato senza ulteriori verifiche.

## Vincoli didattici

VBA/Excel desktop e Tableau non sono riproducibili integralmente su smartphone o nel browser. Le attività mobile saranno simulazioni didattiche dichiarate, affiancate da spiegazioni dei limiti rispetto agli strumenti originali.
