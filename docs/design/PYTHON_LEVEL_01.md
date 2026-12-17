# Python — Livello 1: Spegni e riavvia

**Stato:** perimetro didattico v1 — APPROVATO dal committente il 17/12/2026  
**Vertical slice:** Nerd · supermercato 16-bit · Python  
**Riferimento vincolante:** `docs/PROJECT_BIBLE.md`

## Obiettivo del livello

Il giocatore deve saper scrivere, leggere, eseguire e correggere piccoli programmi Python che risolvono problemi concreti del supermercato. Al termine deve saper combinare output, variabili, tipi di dato, operazioni, condizioni e cicli in una soluzione coerente.

Il livello non è superato grazie alla sola memorizzazione: ogni argomento richiede un esercizio eseguibile, un mini-test da 10 domande (soglia 9/10) e un mini-Boss pratico. Il Boss di livello verifica la combinazione delle competenze.

## Perimetro didattico

Incluso:
1. output con `print()` e lettura di semplici istruzioni;
2. variabili, assegnazione e riassegnazione;
3. tipi fondamentali `str`, `int`, `float`, `bool`;
4. operatori aritmetici e confronti;
5. condizioni `if / else`;
6. cicli `for` e `range()`, con introduzione controllata a `while`.

Rinviato al livello successivo: funzioni definite dall'utente, collezioni complesse, file, moduli, classi, eccezioni avanzate e algoritmi articolati. Non anticipare argomenti senza una necessità didattica approvata.

## Sequenza delle missioni

| Tappa | Argomento | Scena e problema | Risultato osservabile |
|---|---|---|---|
| 1 | Istruzioni e output | Il display della corsia è spento: il Nerd deve riattivare il messaggio del reparto con `print()`. | Il messaggio appare sul display del supermercato. |
| 2 | Variabili e tipi | Le etichette dei prodotti hanno dati confusi: occorre assegnare nome, quantità e prezzo a variabili corrette. | Le etichette mostrano i valori assegnati; la riassegnazione aggiorna il dato. |
| 3 | Operazioni e confronti | La cassa deve calcolare totale, resto e verificare confronti tra valori. | Il totale viene calcolato e la cassa segnala confronti corretti. |
| 4 | Condizioni `if / else` | Il direttore deve applicare una regola di controllo scorte o prezzo. | Il programma sceglie il ramo corretto e attiva il relativo segnale nel mondo. |
| 5 | Cicli `for` e `while` | Il nastro trasportatore deve controllare più prodotti senza ripetere manualmente le istruzioni. | Gli articoli vengono elaborati uno alla volta; il contatore termina in modo controllato. |

Ogni tappa segue il ciclo della Bibbia: incontro e dialogo, spiegazione breve, esempio eseguibile, domanda di comprensione, esercizio nel contesto, feedback, mini-test, oggetto-conoscenza e mini-Boss.

## Obiettivi misurabili e prove pratiche

### Tappa 1 — Istruzioni e output
Il giocatore sa:
- riconoscere un'istruzione Python;
- usare `print()` per mostrare testo e valori;
- distinguere codice e risultato nell'output;
- individuare un errore elementare di sintassi in una chiamata a `print()`.

Esercizio: ripristinare il display del reparto e visualizzare un messaggio richiesto.  
Oggetto-conoscenza: **Cartellino Display**.  
Mini-Boss: **Il Display Impazzito** — ricostruire una sequenza di messaggi e correggere istruzioni che non producono l'output atteso.

### Tappa 2 — Variabili e tipi
Il giocatore sa:
- assegnare un valore a una variabile e riutilizzarlo;
- riconoscere stringhe, interi, numeri decimali e booleani;
- distinguere testo numerico da numero;
- riassegnare una variabile e prevedere il nuovo valore;
- usare `print()` per controllare i dati.

Esercizio: correggere le etichette di alcuni prodotti, usando nome, quantità e prezzo con tipi coerenti.  
Oggetto-conoscenza: **Etichetta Intelligente**.  
Mini-Boss: **Lo Scaffale dei Dati Confusi** — riparare etichette con valori e tipi scambiati e dimostrare che la modifica di una variabile si riflette sullo scaffale.

### Tappa 3 — Operazioni e confronti
Il giocatore sa:
- usare `+`, `-`, `*`, `/` e parentesi;
- prevedere l'ordine delle operazioni;
- riconoscere che la divisione ordinaria può produrre un `float`;
- confrontare valori con `==`, `!=`, `>`, `<`, `>=`, `<=`;
- distinguere il risultato booleano di un confronto.

Esercizio: calcolare il totale di un acquisto e verificare una soglia di spesa.  
Oggetto-conoscenza: **Calcolatrice di Cassa**.  
Mini-Boss: **La Cassa Calcolatrice** — correggere un conto errato e impostare confronti che segnalino correttamente una soglia.

### Tappa 4 — Condizioni
Il giocatore sa:
- leggere una condizione booleana;
- costruire un blocco `if / else` con indentazione corretta;
- prevedere quale ramo viene eseguito;
- collegare una regola a un risultato osservabile;
- correggere una condizione o un'indentazione errata.

Esercizio: applicare una regola di riordino quando la quantità scende sotto una soglia.  
Oggetto-conoscenza: **Badge del Direttore**.  
Mini-Boss: **Il Direttore dei Controlli** — programmare il blocco del passaggio per prodotti fuori regola e consentire il transito a quelli conformi.

### Tappa 5 — Cicli
Il giocatore sa:
- spiegare perché un ciclo evita istruzioni duplicate;
- usare `for` con `range()` per ripetizioni definite;
- leggere un contatore e il numero di iterazioni;
- riconoscere la condizione di continuazione di un `while`;
- aggiornare il contatore per evitare un ciclo che non termina;
- prevedere l'output di un ciclo semplice.

Esercizio: controllare una fila di prodotti e aggiornare un contatore fino al completamento.  
Oggetto-conoscenza: **Nastro Programmabile**.  
Mini-Boss: **Il Nastro Trasportatore Infinito** — riparare un ciclo, far elaborare il numero richiesto di articoli e dimostrare che il programma termina.

## Mini-test: regole comuni

- Esattamente 10 domande per ogni argomento.
- Superamento: almeno 9 risposte corrette su 10.
- Composizione indicativa: 3 domande di comprensione, 3 di lettura/previsione del codice, 2 di individuazione errori, 2 di applicazione al contesto.
- Le domande devono avere una sola risposta verificabile quando sono a scelta chiusa; le prove di codice usano test automatici e casi di controllo.
- Ogni tentativo successivo usa una variante diversa, mantenendo gli stessi obiettivi e la stessa difficoltà.
- Con risultato inferiore a 9/10: niente oggetto-conoscenza e niente accesso al mini-Boss; ripasso mirato sulle lacune e nuovo tentativo.
- Il sistema conserva esito e argomenti da ripassare, non penalizza XP o progressi già acquisiti.

## Mini-Boss e progressione

Il mini-Boss si sblocca soltanto dopo il superamento del mini-test relativo. Il giocatore può ripeterlo senza perdere l'oggetto-conoscenza già ottenuto. La vittoria deve dipendere da un risultato pratico verificabile, non da un quiz cosmetico.

## Boss finale del livello

**Nome di lavoro:** Il Direttore Generale — Blackout alle casse.

Il supermercato è bloccato: display spenti, prezzi errati, casse che calcolano male, regole di scorta ignorate e nastro che non termina. Il giocatore riceve una consegna articolata in sotto-problemi e deve scrivere un programma che:

1. visualizzi istruzioni utili;
2. memorizzi nome, prezzo e quantità in variabili con tipi coerenti;
3. calcoli un totale;
4. applichi una condizione di controllo;
5. elabori più articoli con un ciclo;
6. produca output atteso e termini correttamente.

La valutazione combina test automatici sul codice, casi limite semplici e domande di spiegazione del ragionamento. Il Boss non è superato se il codice produce il risultato giusto solo per un singolo dato inserito a mano.

**Ricompensa:** XP, evoluzione del Nerd e sblocco del livello successivo. Nessuna perdita in caso di sconfitta; il gioco indica le competenze da consolidare e consente un nuovo tentativo.

## Criteri di accettazione didattica

- Tutte le cinque tappe hanno lezione, esempio, esercizio eseguibile, mini-test e mini-Boss.
- Ogni mini-test contiene 10 domande e applica davvero la soglia 9/10.
- Un mini-Boss non è accessibile prima del relativo mini-test superato.
- Ogni esercizio produce un effetto osservabile nel supermercato.
- Il codice è valutato con test deterministici dove possibile.
- Il Boss finale integra tutti gli argomenti e usa più di un caso di prova.
- Il percorso e i feedback sono equivalenti in italiano e inglese.
- Nessun avanzamento viene assegnato dall'IA senza prove oggettive.

## Decisioni successive alla validazione

Il perimetro delle cinque tappe è approvato. Restano da definire dopo il prototipo didattico:
1. durata e quantità di esercizi per tappa;
2. set iniziale delle 50 domande e relative varianti;
3. contratto tecnico definitivo tra editor Python, valutatore deterministico e oggetti/interazioni del supermercato.

Queste attività non modificano il perimetro approvato; eventuali ampliamenti didattici richiedono una decisione esplicita.
