# CODE QUEST 2.0 — Architettura tecnica proposta

**Stato:** progettazione tecnica v1 — proposta per la prima vertical slice, non ancora implementata  
**Branch di riferimento:** `reboot/clean-foundation`  
**Bibbia:** `docs/PROJECT_BIBLE.md` (fonte vincolante)  
**Perimetro didattico:** `docs/design/PYTHON_LEVEL_01.md` (approvato il 17/12/2026)

## 1. Obiettivo architetturale

Realizzare una sola applicazione web responsive che sia già un videogioco didattico completo: esplorazione RPG 2D, dialoghi, lezioni, editor Python, esecuzione del codice, effetti nel supermercato, verifiche, mini-Boss, Boss finale, ricompense e salvataggio/ripresa.

La prima vertical slice comprende soltanto il Nerd, il supermercato 16-bit e il livello Python «Spegni e riavvia». L'architettura deve consentire l'aggiunta futura di protagonisti, mondi e materie senza riscrivere il nucleo.

## 2. Scelte tecnologiche raccomandate

| Area | Scelta proposta | Motivazione |
|---|---|---|
| Linguaggio applicazione | TypeScript | Tipi statici e manutenzione del codice condiviso. |
| UI e navigazione | React | Ecosistema maturo per interfaccia, accessibilità e localizzazione. |
| Build e sviluppo | Vite | Toolchain leggera, rapida e senza servizio proprietario obbligatorio. |
| Motore 2D | Phaser 4.3.0 (da validare con una scena prototipo) | Motore HTML5 2D adatto a scene top-down, input, animazioni, tilemap e camera. |
| Runtime Python | Pyodide in Web Worker dedicato | Esegue Python nel browser senza server di esecuzione a pagamento e senza inviare il codice dell'utente al backend. |
| Backend API | Python + FastAPI | API tipizzate, riuso del linguaggio Python e separazione netta dalla UI. |
| Database | PostgreSQL | Open source, transazionale, adatto a profili, progressi e salvataggi. |
| Migrazioni | Alembic | Evoluzione versionata dello schema dati. |
| Test UI/unità | Vitest + Testing Library | Test rapidi di logica e componenti. |
| Test browser end-to-end | Playwright | Flussi reali su browser desktop e viewport mobile. |
| Test API | pytest + HTTPX | Verifica automatica di endpoint e regole di dominio. |
| Consegna | Docker Compose per sviluppo e ambienti self-hosted | Riproducibilità e portabilità; nessun provider cloud imposto. |
| PWA | Web App Manifest + Service Worker | Installabilità; il gioco resta online-only come stabilito dalla Bibbia. |

Le dipendenze devono essere selezionate con versioni stabili e licenze compatibili. Prima dell'adozione definitiva si controlleranno licenze, manutenzione, compatibilità browser e peso dei bundle. Non si aggiungono servizi SaaS a pagamento né API IA obbligatorie.

## 3. Struttura logica

L'applicazione è divisa in moduli con contratti espliciti:

- **Game Shell:** ciclo di gioco, caricamento scena, input, stato e transizioni.
- **World Runtime:** mappa, collisioni, personaggio, NPC, oggetti, trigger e animazioni.
- **Narrative:** dialoghi, missioni, eventi e testi localizzati.
- **Learning Engine:** tappe, prerequisiti, lezioni, esercizi e feedback.
- **Python Lab:** editor, console, worker Pyodide, limiti di esecuzione e protocollo dei risultati.
- **Assessment Engine:** mini-test, tentativi, soglia 9/10, test automatici e sblocco controllato dei Boss.
- **Progression:** XP, oggetti-conoscenza, livelli e ricompense.
- **Save/Sync:** salvataggio automatico, ripresa e sincronizzazione profilo.
- **Localization:** italiano e inglese per ogni testo, contenuto e feedback.
- **API & Persistence:** autenticazione, profili, progressi, contenuti e salvataggi.

Riferimenti di verifica iniziale: [Phaser 4.3.0](https://phaser.io/download/release/v4.3.0) e [licenza MIT di Phaser](https://phaser.io/download). Per Pyodide consultare la [documentazione stabile](https://pyodide.org/en/stable/) e la guida ufficiale all'[uso in Web Worker](https://pyodide.org/en/stable/usage/webworker.html). Questi riferimenti sono un punto di partenza, non sostituiscono il controllo di licenze e compatibilità di tutte le dipendenze.

Il motore di gioco non decide se una competenza è acquisita. Riceve eventi di dominio validati dal Learning/Assessment Engine. Il rendering non contiene regole didattiche o di valutazione.

## 4. Flusso di una missione

1. Il giocatore esplora il supermercato e raggiunge un punto d'interesse.
2. Un NPC introduce l'argomento e apre la lezione.
3. Il Learning Engine carica spiegazione, esempio e prova guidata.
4. Il codice viene inviato al worker Python nel browser.
5. Il worker restituisce output, stato di esecuzione e risultati strutturati; il mondo aggiorna soltanto gli effetti ammessi dal contratto dell'esercizio.
6. Il mini-test presenta 10 domande e calcola il risultato in modo deterministico.
7. Con almeno 9/10 viene registrata l'acquisizione dell'oggetto-conoscenza e si sblocca il mini-Boss.
8. Il mini-Boss valuta la prova pratica; il Boss finale combina le competenze di tutte le tappe.
9. Il sistema registra progressi e ricompense e sincronizza il salvataggio.

L'IA, se introdotta, può proporre spiegazioni e suggerimenti. Non può modificare direttamente punteggi, oggetti, XP, competenze o stato di sblocco.

## 5. Contratto editor Python ↔ valutatore ↔ mondo

Il codice libero dell'utente non deve poter modificare direttamente lo stato interno del gioco.

Ogni esercizio dichiara:
- identificativo stabile e versione;
- obiettivi didattici;
- codice iniziale e istruzioni;
- input ammessi;
- output atteso o funzione di verifica;
- casi di test, inclusi casi limite;
- eventi di gioco consentiti e relativi parametri;
- limiti di tempo, output e memoria applicabili;
- traduzioni IT/EN.

Il worker restituisce un risultato strutturato: completamento/errore, stdout, stderr, valore di uscita, esiti dei test e lista di eventi richiesti. Il backend o il motore di dominio valida gli eventi rispetto alla whitelist dell'esercizio prima di applicare qualsiasi cambiamento al mondo o alla progressione.

Non usare testo stampato dal programma come unica prova di apprendimento: il valutatore deve controllare risultati e casi di test.

## 6. Esecuzione del codice e sicurezza

La prima versione esegue Python nel browser, non sul server. Il worker deve essere separato dall'interfaccia e terminabile in caso di timeout. Devono essere imposti limiti a durata, output e dimensione del codice; errori e output devono essere trattati come dati non attendibili.

Prima di considerare il runtime sicuro per codice non attendibile, un test tecnico deve dimostrare l'isolamento effettivo: nessun accesso a token/sessioni, storage dell'app, DOM o API di rete; nessuna possibilità di alterare il parent o lo stato del gioco; terminazione affidabile di codice bloccante; dipendenze Pyodide caricate da asset controllati e versionati. La sola esecuzione in Web Worker non è sufficiente a dimostrare un sandbox completo.

Se questi requisiti non possono essere dimostrati con il runtime scelto, la funzione di esecuzione non viene rilasciata finché non è disponibile un isolamento adeguato. Non eseguire codice degli utenti sul backend come scorciatoia.

## 7. Modello dati iniziale

Entità principali previste:
- `Account`: credenziali e impostazioni account, senza dati di gioco duplicati.
- `Profile`: protagonista, lingua, difficoltà e progressione indipendente.
- `GameSave`: versione dello schema, scena, posizione, missione e timestamp.
- `Course`, `Level`, `Topic`: struttura gerarchica dei contenuti.
- `Lesson`, `Exercise`, `QuestionSet`, `QuestionVariant`: contenuti didattici versionati.
- `AssessmentAttempt`: risposte, punteggio, versione del test e argomenti da ripassare.
- `CompetencyEvidence`: prove oggettive e verificabili che giustificano una competenza acquisita.
- `InventoryItem`, `RewardLedger`: oggetti-conoscenza e ricompense; il ledger evita assegnazioni duplicate.
- `BossAttempt`: esito, prove e stato di completamento.
- `ContentLocale`: testi e contenuti equivalenti IT/EN.

Ogni dato di gioco appartiene a un profilo. Le API verificano l'autorizzazione sul profilo a ogni richiesta. Le migrazioni sono versionate e i salvataggi devono poter essere aggiornati in modo compatibile.

## 8. Salvataggio e progressione affidabile

- Salvataggio automatico dopo ogni transizione significativa e dopo le ricompense.
- Operazioni di progressione idempotenti: ritrasmettere una richiesta non assegna XP o oggetti due volte.
- Registrazione di versione contenuto e versione schema.
- Recupero dopo interruzione: il server è la fonte persistente; la UI mostra lo stato confermato.
- Nessuna penalità per errori o tentativi falliti.
- Un mini-Boss non è raggiungibile senza evidenza del mini-test superato con almeno 9/10.

## 9. Identità, profili e privacy

La soluzione deve supportare profilo ospite convertibile in account e più profili indipendenti per account. L'autenticazione e il recupero account vanno implementati senza dipendenza obbligatoria da un singolo provider. La protezione a due fattori richiesta dalla Bibbia è un gate di progetto, non una funzione da simulare.

Dati minimi, separazione account/profili, autorizzazione server-side, protezione da abuso, esportazione e cancellazione devono essere previsti prima della produzione. Segreti e credenziali non vengono mai inseriti nel client o nel repository.

## 10. Struttura repository proposta

```text
apps/
  web/                 # React + Phaser + PWA
  api/                 # FastAPI
packages/
  game-core/           # stati, eventi e contratti condivisi
  content-schema/      # schema validazione contenuti
  python-runner/       # adapter Pyodide e protocollo worker
content/
  it/
  en/
  python/level-01/
public/
  assets/              # asset approvati e manifest
tests/
  e2e/
  fixtures/
docs/
  design/
  architecture/
```

La struttura è una proposta: verrà creata gradualmente, senza spostare o sovrascrivere gli asset approvati. I contenuti devono essere dati versionati, non logica hardcoded nelle scene.

## 11. Strategia di test e gate obbligatori

Ogni commit deve eseguire i test pertinenti. Prima di dichiarare una vertical slice funzionante servono almeno:

1. **Statici:** TypeScript strict, lint, formattazione e controllo dipendenze/licenze.
2. **Unità:** progressione, soglia 9/10, prerequisiti, ricompense idempotenti, validazione eventi.
3. **Didattica:** 10 domande per argomento, varianti, ripasso mirato, sblocco Boss soltanto dopo test.
4. **Python:** output, input ammessi, errori, timeout, output eccessivo, terminazione worker e test su casi multipli.
5. **Gioco:** movimento, collisioni, dialoghi, trigger, oggetti, scene, mini-Boss e Boss finale.
6. **Persistenza:** salvataggio/ripresa, refresh, riconnessione, profili isolati e migrazioni.
7. **E2E:** ciclo completo della missione su desktop e viewport mobile.
8. **Responsive/accessibilità:** smartphone, tablet e desktop; tastiera, focus, contrasto, testi e controlli.
9. **Sicurezza:** isolamento runner, autorizzazione profili, input non attendibili, dipendenze e segreti.
10. **Prestazioni/regressione:** caricamento, frame rate e bundle su dispositivi di fascia media.

Un solo gate obbligatorio fallito blocca merge di rilascio e pubblicazione. I test non eseguiti o non automatizzati devono essere dichiarati esplicitamente; non si sostituiscono con un generico «tutto ok».

## 12. Sequenza di realizzazione

**Fase A — Fondamenta verificabili**
- confermare struttura repository e toolchain;
- creare app web minima, API e database in sviluppo;
- impostare CI e test automatici;
- verificare build e deploy locale riproducibile.

**Fase B — Vertical slice di gioco**
- scena supermercato, movimento, collisioni e Nerd;
- NPC, dialoghi, punti d'interesse e missione;
- UI di lezione integrata nel mondo.

**Fase C — Python e valutazione**
- editor e console;
- proof-of-concept Pyodide con test di isolamento;
- contratto esercizio/eventi;
- prima tappa completa con effetto visibile nel supermercato.

**Fase D — Livello completo**
- cinque tappe, 50 domande iniziali revisionate e varianti;
- cinque mini-Boss e Boss finale;
- oggetti, XP, evoluzione e salvataggio/ripresa.

**Fase E — Hardening**
- bilingue completo;
- profilo ospite/account e profili multipli;
- 2FA, privacy e sicurezza;
- E2E desktop/mobile, prestazioni, accessibilità e regressione.

Non si salta alla fase successiva se i gate della fase corrente non sono verdi. Il primo rilascio non è una demo di schermate: deve completare il ciclo di gioco e apprendimento definito dalla Bibbia.

## 13. Decisioni ancora aperte

1. Confermare il proof-of-concept di Phaser 4.3.0 + React + Pyodide prima di adottarlo definitivamente.
2. Verificare tecnicamente l'isolamento del runner Python; è un blocco di sicurezza.
3. Definire hosting e dominio solo dopo aver misurato i requisiti: la soluzione deve restare distribuibile con Docker e senza provider obbligatorio.
4. Definire il formato finale dei contenuti e il versionamento dei pacchetti didattici.
5. Definire il flusso di registrazione/recupero account e 2FA senza servizi a pagamento obbligatori.

## 14. Criterio di completamento della prima vertical slice

La vertical slice è accettata soltanto quando un nuovo giocatore può entrare, muoversi nel supermercato, parlare con l'NPC, imparare un argomento, scrivere ed eseguire Python in sicurezza, vedere il risultato nel mondo, superare un test oggettivo, ottenere l'oggetto, affrontare il mini-Boss, salvare, uscire e riprendere la partita. Il livello completo deve inoltre includere tutte e cinque le tappe e il Boss finale.

La presenza di schermate, una build compilabile o un quiz isolato non equivale al completamento.
