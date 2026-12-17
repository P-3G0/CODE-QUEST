# Mondo 01 — Progettazione dell'ambientazione supermercato

**Stato:** prima implementazione della mappa esplorabile  
**Branch:** `reboot/clean-foundation`  
**Riferimento visivo vincolante:** `public/Supermercato pixel art rétro 16-bit.png`

## 1. Ruolo dell'immagine originale

L'immagine approvata è il riferimento artistico e compositivo del livello. Non è considerata una schermata di gioco già pronta né sostituisce la progettazione della mappa.

La scena deve essere costruita mantenendo:
- prospettiva 2D dall'alto/tre-quarti coerente con il riferimento;
- palette, illuminazione, materiali e pixel art rétro 16-bit;
- disposizione riconoscibile di ingresso, ortofrutta, scaffali, terminale, direttore e casse;
- proporzioni coerenti tra personaggio e ambiente.

L'immagine attuale contiene già elementi narrativi disegnati (Nerd e direttore). Il Nerd controllabile viene collocato in un'area libera all'ingresso per evitare di sovrapporsi alla figura già dipinta. Il direttore è inizialmente rappresentato dalla figura presente nell'opera.

## 2. Mappa implementata in questa iterazione

La scena usa coordinate normalizzate rispetto all'immagine, così la geometria resta indipendente dalla risoluzione del dispositivo.

### Aree solide / collisioni

- banco ortofrutta;
- scaffalature posteriori;
- terminale self-service;
- banco casse;
- esposizione in primo piano;
- fioriera laterale.

Le collisioni sono corpi fisici invisibili sovrapposti agli oggetti dipinti. Non vengono aggiunte forme decorative che alterino l'immagine approvata.

### Punti di interazione

| Punto | Funzione narrativa/didattica |
|---|---|
| Direttore | Introduce la missione e il problema dei prezzi |
| Terminale prezzi | Anticipa il collegamento tra codice e mondo |
| Ortofrutta | Introduce prodotti, quantità e variabili |

Controlli:
- PC: frecce o WASD per muoversi; E per interagire; ESC per chiudere il dialogo.
- Touch: tocco per raggiungere una posizione; tocco vicino a un punto di interazione per aprire il dialogo; tocco per chiuderlo.

## 3. Regole di costruzione successive

La mappa non va considerata conclusa. Le prossime iterazioni devono trasformare progressivamente l'immagine di riferimento in asset e livelli separati:

1. inventario delle aree e degli oggetti visibili;
2. definizione della griglia logica e delle zone calpestabili;
3. estrazione o ricostruzione di pavimenti, scaffali, espositori, casse e decorazioni come asset separati;
4. rimozione controllata degli elementi di personaggio eventualmente incorporati nello sfondo, evitando duplicazioni;
5. livelli grafici distinti (pavimento, arredi, elementi davanti/dietro al personaggio);
6. collisioni e punti di interazione verificati visivamente;
7. animazioni ambientali e personaggi non giocanti;
8. missioni, dialoghi e progressione didattica.

Non si devono inventare coordinate definitive basandosi su una schermata ridimensionata: le aree vanno verificate sulla risoluzione originale e nei formati desktop e mobile.

## 4. Criteri di accettazione della mappa

- L'intera immagine di riferimento è visibile senza tagli arbitrari.
- Il personaggio parte in un'area libera e non si sovrappone al Nerd dipinto nel concept.
- Il personaggio non attraversa gli arredi principali.
- Le aree di interazione sono raggiungibili e attivabili da tastiera e touch.
- La scena conserva la leggibilità del riferimento a risoluzioni diverse.
- Nessun avanzamento didattico viene simulato da un semplice dialogo: il ciclo didattico completo è una fase successiva e resta obbligatorio per il rilascio del vertical slice.

## 5. Asset

Gli asset approvati non vanno sovrascritti o cancellati. I nuovi asset devono essere aggiunti con nomi e percorsi versionabili. Per il trasferimento si applica la procedura della Project Bible: Git Blob API per file piccoli, pacchetti organizzati per molti asset, Git/Git LFS per file grandi, con verifica dopo il caricamento.
