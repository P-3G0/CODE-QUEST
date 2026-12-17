# Direzione grafica e struttura di gioco — CODE QUEST 2.0

**Stato:** direzione approvata  
**Ambito:** riferimento vincolante per la prima versione giocabile e per le ambientazioni successive.

## 1. Identità visiva

CODE QUEST adotta come direzione ufficiale una grafica **pixel art rétro 16-bit**, corrispondente alle due scene del supermercato approvate dall'utente e registrate in `docs/APPROVED_SUPERMARKET_SCENES.md`.

Le due immagini approvate sono le ambientazioni effettive da integrare nel gioco: Scena 01 (ingresso, ortofrutta, scaffali, ufficio e casse) e Scena 02 (reparti, insegne sospese, carrelli, frigoriferi e ufficio). Non sono semplici riferimenti da reinterpretare. Devono essere conservate e caricate come asset originali, senza sostituirle con primitive o grafica generica.

Caratteristiche da mantenere:
- pixel art 2D rétro, colorata e dettagliata;
- personaggi grandi, leggibili, espressivi e riconoscibili;
- ambienti laterali ricchi di elementi coerenti con la situazione;
- palette vivace e contrastata, con l'identità cromatica CODE QUEST;
- elementi interattivi integrati nell'ambiente, non sovrapposizioni casuali;
- interfaccia didattica coerente con il mondo di gioco.

Palette di prodotto:
- ciano `#00E5F5`
- blu `#087BFA`
- viola `#5427E8`
- magenta `#D000E8`

Non trasformare il gioco in un'app didattica con un'immagine decorativa dietro. Il mondo deve apparire come un vero videogioco.

## 2. Struttura del mondo

Il formato di riferimento è un **platform 2D a schermate/scene**, con visuale laterale e percorsi guidati.

- Ogni schermata è un ambiente riconoscibile e costruito intorno a una situazione concreta.
- Ogni ambiente presenta personaggi, oggetti e un problema da risolvere.
- Il movimento serve a raggiungere punti di interazione e a dare senso di esplorazione; non deve distrarre dall'apprendimento.
- Non è richiesto un unico grande mondo liberamente esplorabile.
- Le schermate possono avere personaggi e situazioni differenti, mantenendo lo stesso stile artistico e le stesse regole di gioco.

Esempi di ambientazioni possibili, non ancora una sequenza definitiva:
- supermercato: prezzi, quantità e variabili;
- ufficio: organizzazione e gestione dei dati;
- fabbrica: produzione, condizioni e anomalie;
- laboratorio: misurazioni, controlli e analisi.

## 3. Ciclo didattico obbligatorio per ogni missione

Ogni missione segue una sequenza vincolante. Il briefing è Step 0, esterno agli step didattici.

- **Briefing (Step 0):** presenta ambientazione, personaggi, problema e obiettivo; non assegna competenze.
- **Step 1 — Incontro, lezione e laboratorio:** spiegazione progressiva, esempi guidati e laboratorio collegato al mondo.
- **Step 2 — Ortofrutta / verifica di comprensione:** 10 esercizi, soglia minima 9/10; in caso di esito insufficiente, ripasso mirato e nuovo tentativo con esercizi differenti.
- **Step 3 — Terminale / scrittura autonoma:** lezione su come tradurre un problema in codice; pulsante «Ho capito»; editor vuoto, senza soluzione o codice precompilato; problema nuovo e contestuale; valutazione oggettiva e indizi progressivi senza rivelare la soluzione.
- **Step 4 — Direttore / mini-Boss:** accessibile solo dopo il superamento degli Step 2 e 3; problema nuovo che integra tutte le competenze della missione corrente.
- **Fine del livello — Boss finale:** distinto dai mini-Boss, verifica in modo integrato tutti gli argomenti del livello.

La progressione adattiva può evitare la ripetizione della lezione ordinaria solo sulla base di evidenze oggettive; non consente di saltare prerequisiti o prove pratiche non dimostrati. La priorità è l'apprendimento: il platform è il contenitore ludico e narrativo, non un ostacolo.

## 4. Personaggi e narrazione

- Il roster dei protagonisti comprende il Nerd, la Secchiona, l'Impiegato e la Hacker (in precedenza Ragazza Ribelle).
- I personaggi incontrati devono avere una funzione narrativa e didattica.
- Il problema deve essere comprensibile prima di chiedere al giocatore di risolverlo.
- Il boss non deve essere generico: rappresenta una sfida sull'argomento appena studiato e appartiene all'ambientazione.
- Le schermate possono alternare protagonisti e personaggi secondari, mantenendo coerenza visiva.

## 5. Regole per gli asset

- Non cancellare o sovrascrivere l'immagine originale di esempio del supermercato.
- Conservare sprite e loghi approvati.
- Le nuove ambientazioni devono essere asset di gioco autonomi, creati appositamente sulla base della direzione artistica approvata.
- Usare le due scene approvate come ambientazioni effettive nelle rispettive aree, senza duplicarle sotto altri fondali.
- Evitare di mostrare la stessa immagine di riferimento come livello separato sotto o dietro una scena che dovrebbe avere una propria ambientazione.
- Ogni asset nuovo deve essere verificato nel contesto reale del gioco prima di essere considerato completato.

## 6. Criteri di accettazione visiva e funzionale

Una schermata è accettabile quando:
- mostra una sola ambientazione di gioco coerente, senza immagini di esempio duplicate o residui sotto il livello;
- personaggio, percorso e punti interattivi sono chiaramente leggibili;
- l'ambiente è costruito per la specifica situazione e non è un semplice fondale generico;
- la scena è utilizzabile su desktop e touch;
- il percorso non consente di saltare contenuti o verifiche obbligatorie;
- il ciclo didattico della missione è completabile e verificato.

## 7. Applicazione alla versione corrente

La prima vertical slice resta il supermercato e il tema Python — variabili. La Scena 01 è attualmente collegata a `src/game/SupermarketScene.ts` tramite `public/assets/worlds/supermarket/supermarket_gameplay.jpg`. La Scena 02, ricevuta come `1000235960.png`, è registrata nel documento `docs/APPROVED_SUPERMARKET_SCENES.md`, ma il relativo file binario deve ancora essere caricato in `public/assets/worlds/supermarket/supermarket_scene_02.png` e collegato alla scena Phaser.

La prima scena è quindi già presente nel codice, ma il mondo non è completo: il caricamento della seconda immagine e la verifica visiva di entrambe su desktop e smartphone restano obbligatori. Protagonista, percorso guidato e interazioni didattiche restano livelli separati.

Questa direzione non autorizza a modificare o cancellare gli altri asset approvati, né a fondere il branch di lavoro in `main` senza verifica e approvazione.
