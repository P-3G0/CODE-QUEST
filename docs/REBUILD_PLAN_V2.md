# CODE QUEST — Piano di ricostruzione della base applicativa

**Versione:** 2.0  
**Data:** 16 dicembre 2026  
**Stato:** piano tecnico iniziale — nessuna sostituzione applicativa ancora eseguita  
**Branch:** rebuild/clean-foundation  
**Base congelata:** main @ 33acfb53111ace3fc3f6a6a91ac5bd70fbff3f56

## 1. Decisione

La ricostruzione avviene in un branch isolato. Non si eseguono reset, force-push, merge o cancellazioni su main, rebuild/architecture-baseline o feature/turno-zero-supermarket.

Il codice attuale è una base di riferimento e una fonte di contenuti/asset, non una base automaticamente approvata per la nuova applicazione. Ogni componente esistente deve superare verifiche proprie prima di essere riutilizzato.

La strategia è **modular monolith**, non microservizi: un'applicazione distribuibile sola, con moduli separati, contratti espliciti e dipendenze direzionali.

## 2. Evidenze che motivano la ricostruzione

- La CI di main @ 33acfb53111ace3fc3f6a6a91ac5bd70fbff3f56 fallisce nei test Playwright mobile; TypeScript, build Web e verifica asset/dati passano.
- La CI della PR #2 @ 7eddeb2dcfb55f6953d63bd40c7e6dd3a1492596 fallisce negli stessi tre scenari mobile. Il tentativo di riorganizzare il blocco di completamento non ha eliminato il difetto.
- Il log Playwright identifica il contenitore .next-step.lesson-next-step come elemento che intercetta il puntatore durante il click sui controlli.
- La pipeline Android è saltata perché il job Web obbligatorio fallisce: non esiste ancora una prova positiva della build Android in questa sequenza.
- App.tsx contiene navigazione, progressi, avvio runtime e flusso di schermate; le lezioni Python sono componenti React dedicati.
- I progressi sono rappresentati con ID numerici globali: Academy e avventura possono usare entrambi l'ID 1, causando collisione di completamento/XP.
- La PR #1 è divergente da main (89 commit avanti, 6 indietro al momento dell'audit) e non va assunta come base integrata o verificata.
- La documentazione su main dichiara offline-first, mentre la decisione di prodotto corrente è online-first con gestione esplicita delle interruzioni.

## 3. Obiettivi e principi non negoziabili

1. Il prodotto è un videogioco nel quale si impara programmando, non un corso rivestito da gioco.
2. Academy e Game condividono contenuti, esercizi, valutazioni e progressi; cambia la presentazione, non la verità didattica.
3. Il catalogo è predisposto per Python, SQL, Data Analytics, Excel, Power BI, statistica, analisi dati e AI; lo sviluppo iniziale parte da Python e SQL.
4. I contenuti sono dati versionati, non logica incorporata nelle schermate.
5. Le missioni hanno identificativi stabili e namespace; nessun ID numerico generico condiviso fra corsi o mondi.
6. Il runtime è separato dall'interfaccia e non può bloccare la UI.
7. I progressi non si perdono durante aggiornamenti, migrazioni o conversione ospite-account.
8. Online-first: la rete è necessaria per le funzioni che la richiedono; un'interruzione non deve cancellare dati già salvati.
9. Zero euro: niente servizi a pagamento attivati automaticamente; provider sostituibili.
10. Nessuna release se un controllo obbligatorio fallisce.

## 4. Architettura logica

- **App Shell:** bootstrap, routing, sessione, layout responsive, tema e gestione degli errori. Non contiene regole didattiche, assegnazione XP o logica del mondo.
- **Identity & Session:** profilo ospite, registrazione, login, Google, verifica email, recupero, 2FA, sessioni e ruoli. L'account viene introdotto solo quando il flusso guest e la persistenza locale sono stabili.
- **Catalog & Content:** materie, moduli, avventure, missioni, lezioni, prerequisiti, traduzioni e versioni. Il renderer riceve blocchi tipizzati e non conosce il singolo corso.
- **Learning Engine:** obiettivi, spiegazioni, esercizi, tentativi, valutazioni, feedback, mastery e percorso adattivo. Non dipende dalla grafica Game/Academy.
- **Game Engine:** scene, esplorazione, personaggi, dialoghi, oggetti, boss, ricompense e sblocco aree. Richiede eventi dal Learning Engine per assegnare ricompense legate a risultati verificati.
- **Progress & Gamification:** unica autorità per completamenti, tentativi, mastery, XP, livelli, badge e statistiche. Le schermate non modificano direttamente il saldo XP.
- **Runtime Adapters:** interfaccia comune per eseguire Python e, in seguito, SQL. Ogni runtime ha lifecycle, timeout, cancellazione, reset, limiti e protocollo messaggi propri.
- **Tutor Orchestrator:** coordina le cinque personalità del tutor e i provider sostituibili. Non determina da solo il voto e non consegna la soluzione completa di un esercizio al posto del giocatore.
- **Persistence & Sync:** schema versionato, repository, migrazioni, salvataggi locali e sincronizzazione futura. UI e motori non chiamano direttamente localStorage o API di persistenza.
- **Admin Studio (fase successiva):** creazione, revisione, approvazione, pubblicazione, traduzioni, versioni e rollback dei contenuti.

## 5. Struttura sorgente proposta

    src/
      app/                 bootstrap, router, provider, layout
      core/
        domain/             tipi e invarianti condivisi
        events/             eventi applicativi tipizzati
        errors/             errori normalizzati
      features/
        identity/
        catalog/
        content/
        learning/
        adventure/
        progress/
        runtime/
        tutor/
        settings/
      infrastructure/
        persistence/
        network/
        telemetry/
      ui/
        design-system/
        themes/
        components/
    courses/
      python/
      sql/
    tests/
      unit/
      integration/
      e2e/
    docs/

Non è obbligatorio creare subito ogni cartella vuota: un modulo entra nel codice quando ha un contratto e una funzione effettiva.

## 6. Identità e progressi: modello di dominio

Gli ID sono stringhe stabili e namespace, per esempio:
- course.python
- adventure.turn-zero
- world.supermarket
- mission.python.print-intro
- mission.supermarket.reactivate-terminal
- exercise.python.print.first-output

Il completamento è registrato per identificativo completo e versione del contenuto. Non esiste un completeMission(1) globale.

Entità minime:
- LearnerProfile: identità ospite/account e preferenze.
- LearningAttempt: esercizio, risposta, esito, timestamp, durata e versione contenuto.
- MissionCompletion: mission ID, versione, stato, esito e data.
- SkillMastery: skill ID, livello stimato, evidenze e confidenza.
- RewardLedgerEntry: evento immutabile che giustifica XP/badge.
- ProgressSnapshot: vista derivata per UI e sincronizzazione.

Regole:
- XP viene assegnata una sola volta per evento/ricompensa idempotente.
- Ripetere una missione può migliorare mastery, ma non duplicare la ricompensa una tantum.
- Le ricompense dipendono da esiti verificati, non da click o tempo trascorso.
- Academy e Game consultano lo stesso modello.
- Il salvataggio usa transazioni logiche e migrazioni versionate.
- La migrazione importa i dati legacy codequest.learning-progress.v1 senza sovrascrivere o duplicare i progressi; la conversione va testata con fixture reali.

## 7. Contenuti didattici come dati

Ogni pacchetto corso dichiara ID, versione, lingua, prerequisiti, obiettivi, skill, runtime richiesto e contenuti.

Blocchi iniziali supportati:
- testo/spiegazione;
- esempio di codice;
- output atteso;
- immagine/animazione;
- scelta multipla;
- risposta breve;
- editor/esecuzione;
- verifica automatica;
- dialogo/briefing;
- interazione con oggetto del mondo.

Ogni schema è validato prima della pubblicazione e al caricamento. Un contenuto malformato mostra un errore gestito, non una schermata bianca.

## 8. Runtime e sicurezza

### Python
Pyodide in Web Worker è un candidato riutilizzabile, ma deve essere racchiuso in un adapter. Il protocollo supporta ready, run, stdout, stderr, result, timeout, cancel e reset. La UI non attende indefinitamente. Un timeout termina e ricrea il worker.

### SQL
Non si seleziona un motore sulla base del solo benchmark desktop. Prima dell'adozione servono prove su browser, Android WebView/Capacitor, dimensione trasferita, memoria, storage, reset, query parametrizzate e isolamento. Il benchmark della PR #1 è ricerca tecnica, non approvazione di produzione.

Il runtime didattico non va descritto come sandbox sicuro per codice ostile senza threat model e prove dedicate.

## 9. Qualità e gate di accettazione

Gate automatici obbligatori:
1. TypeScript strict/typecheck.
2. Build produzione Web.
3. Validazione schema dei corsi e degli asset.
4. Unit test di dominio (progressi, ID, XP, assessment, prerequisiti).
5. Integration test (storage, migrazioni, runtime adapter, contenuti).
6. E2E desktop.
7. E2E mobile con viewport e touch reali.
8. Verifica accessibilità essenziale e overflow/responsive.
9. Build Android debug e verifica che l'APK esista e non sia vuoto.
10. Verifica che il commit testato coincida esattamente con il commit proposto.

Regole Playwright mobile:
- Usare tap/click reale, mai force: true.
- Verificare che elementFromPoint al centro del controllo individui il controllo o un suo discendente.
- Registrare bounding box, viewport, scroll, screenshot e target hit-test quando fallisce.
- Nessun aumento di timeout come sostituto della correzione.
- La suite include completamento missione, apertura laboratorio, ritorno, navigazione e persistenza.

Un gate fallito blocca la release. Se il difetto è strutturale, si corregge il modello/layout prima di aggiungere funzionalità.

## 10. Piano di ricostruzione incrementale

### Fase A — Baseline pulita
- Congelare i branch esistenti come riferimenti.
- Definire convenzioni, lint/typecheck, test runner e CI.
- Creare App Shell minima e routing verificabile.
- Nessun tutor, account o mondo complesso.

### Fase B — Core e persistenza
- Modello di dominio con ID namespace.
- Repository di progressi e migrazioni.
- Test di idempotenza XP, isolamento missioni e import legacy.
- Nessuna schermata può scrivere direttamente su storage.

### Fase C — Learning Engine
- Renderer generico di contenuti.
- Un micro-percorso Python end-to-end.
- Assessment adattivo verificato da test.
- Runtime Python isolato e testato.

### Fase D — Game Engine
- Selezione personaggio.
- Prima scena supermercato.
- Missione contestuale collegata a contenuto Python.
- Ricompensa derivata dal completamento verificato.
- Progressi identici fra Academy e Game.

### Fase E — Android e hardening
- Capacitor, WebView reale/emulata, touch e lifecycle.
- Test accessibilità, performance, sicurezza e aggiornamenti.
- APK soltanto dopo tutti i gate precedenti.

### Fase F — Espansione
- SQL, altri mondi, evoluzione personaggi, tutor, account e Admin Studio, ciascuno con test e criteri di accettazione dedicati.

## 11. Criteri per riutilizzare il codice attuale

Un componente può essere portato nella nuova base solo se:
- ha responsabilità singola e contratto chiaro;
- non accede direttamente a stato globale o storage;
- ha test unit/integration pertinenti;
- supera i test responsive e accessibilità previsti;
- non introduce dipendenze o comportamenti non documentati.

Asset grafici, testi, missioni e idee approvate possono essere conservati separatamente dal codice. Nessuna risorsa creativa viene eliminata durante la ricostruzione.

## 12. Cosa non fare

- Non unire PR #1 o PR #2 come scorciatoia.
- Non spostare branch o riscrivere main.
- Non aggiungere SQL/AI/account prima che i moduli fondamentali siano stabili.
- Non trasformare i test in click forzati o asserzioni più deboli.
- Non confondere build riuscita con applicazione funzionante.
- Non generare APK se la suite Web obbligatoria fallisce.
- Non dichiarare conclusa una fase senza SHA, log e risultato dei gate.

## 13. Stato di questa revisione

Questo documento definisce la direzione di ricostruzione. Non dichiara ancora completata la nuova applicazione, non modifica il comportamento di main e non certifica alcuna build. La prima implementazione dovrà essere piccola, isolata e verificata prima di procedere al modulo successivo.
