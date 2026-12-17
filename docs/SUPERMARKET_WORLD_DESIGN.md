# Mondo 01 — Progettazione dell'ambientazione supermercato

**Stato:** due scene approvate dall'utente; prima scena già collegata alla scena Phaser, seconda scena da caricare e integrare
**Branch:** `reboot/clean-foundation`
**Registro vincolante:** `docs/APPROVED_SUPERMARKET_SCENES.md`
**Asset attualmente caricato:** `public/assets/worlds/supermarket/supermarket_gameplay.jpg`
**Seconda scena approvata:** sorgente ricevuto `1000235960.png`, destinazione `public/assets/worlds/supermarket/supermarket_scene_02.png`

## 1. Riferimenti visivi ufficiali

Le due immagini approvate dall'utente sono le ambientazioni ufficiali del supermercato:
- **Scena 01:** ingresso, ortofrutta, scaffali, ufficio e casse.
- **Scena 02:** reparti con segnaletica sospesa, carrelli, ortofrutta, scaffali, frigoriferi e ufficio.

Devono essere preservate come asset originali. Non reinterpretarle con primitive, non sostituirle con fondali generici e non usare grafiche diverse da quelle approvate. Il registro `docs/APPROVED_SUPERMARKET_SCENES.md` specifica composizione e stato di ciascun file.

## 2. Direzione della scena

- Visuale 2D laterale, pixel art rétro 16-bit, con lo stesso stile delle due immagini approvate.
- Percorso didattico guidato tra postazioni predisposte; non movimento libero dispersivo.
- Le lezioni, gli esercizi e le verifiche sono collegati a punti di interazione nel mondo.
- Il movimento avviene solo su comando e secondo la progressione didattica.
- Il logo utente compare solo nell'introduzione, mai nelle schermate di gioco.
- Palette CODE QUEST: ciano `#00E5F5`, blu `#087BFA`, viola `#5427E8`, magenta `#D000E8`, integrata con i colori delle scene approvate.

## 3. Uso delle due scene

La Scena 01 costituisce la prima area panoramica. La Scena 02 è una seconda composizione approvata da integrare come ulteriore area/variante del mondo supermercato. Non appiattire le due immagini in un'unica grafica e non duplicarle sotto i livelli di gioco.

Il passaggio tra scene deve essere esplicito e coerente con la progressione del livello. Gli oggetti didattici devono essere posizionati in corrispondenza dei reparti visibili, senza coprire i dettagli che rendono riconoscibile l'ambiente.

## 4. Struttura tecnica degli asset

La scena di gioco mantiene livelli separati:
1. fondale originale della scena approvata;
2. personaggi e animazioni;
3. indicatori e tappe del percorso;
4. pannelli e oggetti interattivi;
5. collisioni e aree non calpestabili;
6. eventuali elementi foreground, solo se coerenti con le immagini approvate.

Non ridisegnare l'ambientazione usando primitive Phaser. Gli elementi aggiuntivi non devono alterare o nascondere la grafica originale.

## 5. Personaggio e movimento

- Il personaggio resta fermo su un singolo frame idle quando non riceve un comando.
- L'animazione walk viene attivata soltanto durante lo spostamento richiesto.
- Al termine dello spostamento torna al frame idle.
- Il percorso resta sequenziale e non permette di saltare lezioni o verifiche.
- Tastiera e touch devono produrre lo stesso comportamento funzionale.

## 6. Criteri di accettazione

- Entrambe le immagini approvate sono presenti nel repository senza alterazioni o sostituzioni.
- La scena Phaser carica l'asset corretto per ciascuna area.
- Il personaggio, i marker e le interazioni restano elementi separati.
- Nessuna grafica procedurale sostitutiva o primitiva viene usata come ambientazione.
- La resa è verificata su desktop, tablet e smartphone.
- Il percorso didattico è guidato e le prove obbligatorie non possono essere saltate.
- Non dichiarare completato il mondo finché caricamento e resa di entrambe le scene non sono verificati.

## 7. Stato effettivo

La Scena 01 è attualmente collegata a `src/game/SupermarketScene.ts` tramite `public/assets/worlds/supermarket/supermarket_gameplay.jpg`. La Scena 02 è stata registrata nel registro approvato ma il relativo file binario non è ancora nel branch: il caricamento e l'integrazione tecnica restano aperti. La presenza della prima immagine non autorizza a dichiarare completato l'intero ambiente.

Nessun asset approvato va cancellato o sovrascritto. `main` resta intatto; il lavoro prosegue su `reboot/clean-foundation`.
