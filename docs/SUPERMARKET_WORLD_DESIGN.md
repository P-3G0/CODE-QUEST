# Mondo 01 — Progettazione dell'ambientazione supermercato

**Stato:** fondale panoramico approvato integrato nella scena Phaser; rifiniture multilivello ancora da completare  
**Branch:** `reboot/clean-foundation`  
**Riferimento artistico da preservare:** `public/Supermercato pixel art rétro 16-bit.png`  
**Asset attivo nel gioco:** `public/assets/worlds/supermarket/supermarket_gameplay.jpg` (1536 × 614 px)  
**Direzione vincolante:** platform 2D laterale a schermate, percorso guidato

## 1. Ruolo dell'immagine originale

L'immagine approvata è un riferimento artistico per palette, atmosfera, densità dei dettagli, materiali e identità del supermercato. Non è un fondale di produzione e non deve essere caricata come immagine completa dietro al livello definitivo.

L'originale deve restare intatto nel repository. La nuova ambientazione va costruita appositamente, senza riutilizzare come sfondo la figura del Nerd o quella del direttore già incorporate nel concept.

## 2. Direzione della scena

- Visuale 2D laterale, platform a schermate.
- Pixel art rétro 16-bit, con personaggi grandi e leggibili.
- Percorso didattico guidato: il giocatore avanza solo quando impartisce il comando e quando la progressione didattica sblocca la tappa.
- Il movimento è funzionale al raggiungimento dei punti didattici; non deve diventare esplorazione libera dispersiva.
- Le situazioni e gli elementi scenici devono rendere immediatamente comprensibile il problema didattico.
- Palette CODE QUEST: ciano `#00E5F5`, blu `#087BFA`, viola `#5427E8`, magenta `#D000E8`, integrata con colori caldi e naturali del supermercato.

## 3. Struttura ambientale prevista

Il supermercato è un insieme coerente di schermate/aree collegate, non un'unica immagine panoramica usata come sfondo statico.

| Area | Funzione nella missione |
|---|---|
| Ingresso | Briefing iniziale, fuori dagli step |
| Ortofrutta | Step 2: verifica con 10 esercizi |
| Terminale prezzi | Step 3: lezione sulla scrittura autonoma e prova di codice |
| Ufficio / banco direttore | Step 4: mini-Boss integrato |
| Casse e scaffali | Elementi narrativi e ambientali riutilizzabili nelle missioni successive |

Lo Step 1 si svolge nell'area di ingresso e comprende lezione e laboratorio. L'ordine spaziale e didattico deve essere leggibile anche senza affidarsi soltanto a etichette testuali.

## 4. Costruzione tecnica degli asset

La scena definitiva deve essere composta da elementi separati e riutilizzabili:

1. fondale architettonico e pareti;
2. pavimento e superfici calpestabili;
3. scaffali, banchi, casse e terminali;
4. prodotti, cartelli, insegne e decorazioni;
5. elementi in primo piano che possono passare davanti al personaggio;
6. collisioni e zone non calpestabili;
7. punti di interazione e indicatori di percorso;
8. personaggi non giocanti e animazioni ambientali.

Ogni schermata deve avere una composizione leggibile, con profondità laterale e spazio sufficiente per il personaggio. Non disegnare personaggi permanenti dentro i fondali: protagonisti e PNG devono essere sprite indipendenti.

## 5. Personaggio e movimento

- Il personaggio resta fermo su un singolo frame idle quando non riceve un comando di movimento.
- L'animazione walk viene attivata soltanto durante lo spostamento richiesto.
- Al termine dello spostamento l'animazione walk si arresta e torna il frame idle statico.
- Il movimento non parte automaticamente e non continua sul posto.
- Tastiera e touch devono produrre lo stesso comportamento funzionale.
- Le animazioni devono mantenere proporzioni e ancoraggio coerenti con l'ambiente.

## 6. Criteri di accettazione visiva e funzionale

- L'immagine originale non viene usata come fondale di produzione né duplicata sotto il nuovo livello.
- Il nuovo ambiente è composto da asset autonomi e coerenti tra loro.
- La visuale è laterale e non top-down.
- Protagonista e PNG sono sprite indipendenti, non figure dipinte nel fondale.
- Il personaggio resta fermo finché il giocatore non impartisce un comando.
- Ogni area è riconoscibile e collegata alla funzione didattica prevista.
- Il percorso non permette di saltare step o verifiche obbligatorie.
- La scena è leggibile su desktop, tablet e smartphone.
- Gli asset sono verificati per dimensioni, trasparenza, integrità e resa nel gioco prima di essere dichiarati completati.

## 7. Stato e prossime attività

Il fondale panoramico approvato `supermarket_gameplay.jpg` è presente nel repository ed è caricato direttamente da `src/game/SupermarketScene.ts`. La scena usa le dimensioni mondo 1536 × 614 definite in `src/game/SupermarketEnvironment.ts`; protagonista, indicatori del percorso e pannelli didattici restano elementi separati. L'immagine originale di riferimento è preservata e non viene caricata come sfondo di gioco.

Questa integrazione costituisce la base visiva effettiva della vertical slice, non il completamento dell'intero ambiente. Restano da realizzare e verificare livelli separati, arredi in primo piano, collisioni, dettagli interattivi e rifiniture.

Ordine di lavoro:
1. verificare visivamente il fondale e lo scorrimento orizzontale su desktop e smartphone;
2. suddividere progressivamente l'ambiente in livelli e asset riutilizzabili;
3. aggiungere oggetti in primo piano, collisioni e punti di interazione;
4. verificare scala, ancoraggio e leggibilità del protagonista;
5. rifinire le quattro aree della missione senza introdurre grafica procedurale sostitutiva;
6. verificare la scena a più risoluzioni;
7. solo dopo, estendere il lavoro alle altre ambientazioni.

Nessun asset approvato viene cancellato o sovrascritto. Per il trasferimento si applica `docs/ASSET_WORKFLOW.md`.
