# ADR-001 — Valutazione del runtime SQL didattico

- **Stato:** valutazione aperta; nessuna dipendenza di produzione approvata
- **Data:** 14 dicembre 2026
- **Ambito:** esecuzione SQL didattica in Web, PWA e Android (Capacitor)
- **Vincolo:** budget iniziale zero; componenti open source, sostituibili e senza servizi a pagamento automatici

## Contesto

Il motore SQL deve eseguire query scritte dagli studenti in un ambiente isolato dall'interfaccia, caricare dataset didattici riproducibili, ripristinare lo stato iniziale tra gli esercizi e mostrare risultati ed errori comprensibili. Non deve esporre credenziali o dati privilegiati. Il runtime deve poter essere sostituito senza riscrivere il renderer delle lezioni.

L'uso didattico non richiede la persistenza permanente delle modifiche apportate dagli esercizi: il dataset iniziale deve poter essere ripristinato in modo deterministico. La persistenza IndexedDB resta comunque un criterio da misurare per eventuali scenari futuri.

## Candidati

### PGlite

- PostgreSQL compilato in WebAssembly e distribuito come libreria TypeScript/JavaScript.
- La documentazione del progetto dichiara una dimensione inferiore a 3 MB gzip.
- Supporta esecuzione in memoria e persistenza browser tramite IndexedDB.
- La documentazione indica supporto per Chrome, Safari e Firefox per il filesystem IndexedDB.
- Offre un dialetto PostgreSQL, utile per insegnare query e funzionalità vicine a un database server PostgreSQL.

Fonti ufficiali:
- https://pglite.dev/docs/about
- https://pglite.dev/docs/filesystems
- https://pglite.dev/docs/

### SQLite WASM ufficiale

- Distribuzione WebAssembly ufficiale del progetto SQLite, con modulo JavaScript/ESM.
- Può essere eseguito nel main thread o in un Worker.
- La persistenza OPFS richiede Worker; per il percorso OPFS documentato sono necessarie intestazioni COOP/COEP.
- Esistono backend di persistenza differenti, con compromessi tra prestazioni e concorrenza.
- Offre il dialetto SQLite: semplice e diffuso, ma non identico a PostgreSQL.

Fonti ufficiali:
- https://www.sqlite.org/wasm/doc/trunk/index.md
- https://github.com/sqlite/sqlite-wasm
- https://www.sqlite.org/wasm/doc/trunk/persistence.md

## Valutazione preliminare (non è una decisione finale)

| Criterio | PGlite | SQLite WASM |
|---|---|---|
| WebAssembly/browser | Supportato | Supportato |
| Esecuzione in memoria | Sì | Sì |
| Persistenza browser | IndexedDB documentato | OPFS e altri backend |
| Worker | Da verificare nel prototipo scelto | Percorso ufficiale documentato |
| Dialetto | PostgreSQL | SQLite |
| Dimensione dichiarata | < 3 MB gzip | Da misurare con build reale |
| Android WebView | Da verificare | Da verificare |
| Avvio e prima query | Da misurare | Da misurare |

Non si sceglie un candidato sulla sola base delle dichiarazioni dei progetti. I valori di dimensione e prestazioni devono provenire dalla stessa build e dallo stesso ambiente di test.

## Protocollo di prova obbligatorio

Realizzare due prototipi isolati, senza collegarli ancora alle lezioni di produzione, e misurare:

1. dimensione compressa dei chunk effettivamente scaricati;
2. tempo a freddo da richiesta di inizializzazione a database pronto;
3. tempo della prima query e di una query ripetuta;
4. comportamento con dataset di dimensione piccola e media;
5. supporto a SELECT, WHERE, ORDER BY, GROUP BY, HAVING, JOIN, LEFT JOIN, COUNT, DISTINCT, CASE, COALESCE e NULL;
6. parametri SQL e gestione degli errori;
7. reset deterministico del dataset;
8. avvio, esecuzione e rilascio del runtime dentro un Worker;
9. compatibilità browser desktop e viewport mobile;
10. compatibilità in Android WebView/Capacitor, senza dipendere da intestazioni che l'hosting scelto non può garantire;
11. persistenza e ripristino, se supportati dal candidato;
12. memoria e comportamento dopo esecuzioni ripetute.

Le misure devono essere raccolte in CI e riportate con versione delle dipendenze, browser, dispositivo/emulatore e commit. Non confrontare misure prese in ambienti diversi.

## Contratto architetturale richiesto

Il runtime selezionato dovrà essere dietro un'interfaccia indipendente dal provider, con almeno:

- `initialize(dataset)`
- `execute(sql, parameters?)`
- `reset()`
- `cancel()`
- `dispose()`

Il renderer riceve soltanto righe, colonne, durata e messaggi d'errore normalizzati. Il codice SQL dello studente non deve poter accedere a rete, credenziali o API applicative. Le query devono avere limiti di tempo, output e memoria; l'interruzione deve poter terminare il Worker se necessario.

## Gate per la decisione

La scelta verrà proposta solo dopo che entrambi i candidati avranno:
- superato la stessa suite di query didattiche;
- completato i test browser;
- completato la verifica Android/WebView;
- prodotto misure confrontabili su dimensione e tempi;
- dimostrato reset e isolamento dell'esercizio.

Se nessun candidato supera i requisiti, non si integra un runtime incompleto. La decisione finale sarà registrata in un ADR successivo e il candidato non scelto resterà sostituibile tramite il contratto.

## Decisione corrente

**Nessun runtime SQL è ancora selezionato o aggiunto alle dipendenze dell'applicazione.** Il prossimo intervento è costruire il benchmark comparativo e raccogliere evidenze riproducibili.
