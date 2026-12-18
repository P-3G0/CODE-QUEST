# Roster protagonisti e specifiche sprite — CODE QUEST 2.0

**Stato:** roster aggiornato sul branch di lavoro; quattro protagonisti integrati; nuova grafica in verifica  
**Stile comune:** pixel art rétro 16-bit, sprite trasparenti, leggibili e coerenti con il Nerd approvato.

## 1. Roster di riferimento

La Project Bible attualmente definisce quattro protagonisti complessivi. Il roster registrato è:

1. **Il Nerd** — gamer cicciottello con brufoli visibili, cuffie blu, occhiali, Coca-Cola e patatine. Nuovo atlas 4×4 ad alta definizione approvato dal committente e integrato; originale conservato.
2. **La Secchiona** — La Mente Brillante.
3. **L'Impiegato** — camicia bianca a maniche corte, cravatta e occhiali spessi; aspetto preciso e ordinato.
4. **La Hacker** — nuovo nome e identità della precedente Ragazza Ribelle; il concept visivo definitivo deve ancora essere progettato e approvato.

Ogni protagonista deve restare riconoscibile e avere silhouette, palette secondaria, postura e dettagli distintivi propri. Tutti devono sembrare appartenere allo stesso gioco.

## 2. Regole di produzione comuni

Per ogni personaggio:
- concept frontale/laterale e proporzioni approvati prima della produzione degli sprite;
- frame PNG individuali con trasparenza reale;
- dimensioni uniformi e punto di ancoraggio coerente;
- sprite sheet/atlas PNG o WebP lossless organizzato su griglia verificata;
- manifest JSON con nomi e indici dei frame;
- verifica di alpha, ritagli, margini, leggibilità e animazioni;
- integrazione in una scena di prova prima di considerare concluso il personaggio.

Animazioni previste:
- idle: 4 frame;
- camminata: 4 frame;
- corsa: 4 frame;
- salto;
- atterraggio;
- accovacciamento.

Non generare un unico foglio di personaggi in cui sia impossibile separare e verificare i frame. Ogni protagonista deve avere cartella, atlas e manifest dedicati.

## 3. Vincoli per la Hacker

Il cambio di nome non deve ridursi a una sostituzione testuale: la Hacker deve avere una caratterizzazione narrativa coerente con il ruolo. Il concept deve essere originale, simpatico e adatto al tono comico-avventuroso di CODE QUEST, senza ricorrere a stereotipi visivi generici.

Non sono ancora approvati abbigliamento, acconciatura, accessori, palette personale o animazioni specifiche: vanno progettati prima di produrre lo sprite definitivo.

## 4. Sequenza di lavoro

1. Completare e verificare l'ambientazione supermercato e il nuovo Nerd (asset integrati; collaudo grafico obbligatorio).
2. Definire i concept dei personaggi non ancora realizzati.
3. Approvare silhouette, palette e dettagli distintivi.
4. Produrre frame, atlas e manifest secondo `docs/ASSET_WORKFLOW.md`.
5. Verificare ogni animazione nel gioco.
6. Preparare il pacchetto completo ad alta risoluzione soltanto quando tutti gli asset previsti sono completati.


## Implementazione 18 dicembre 2026
I tre nuovi atlas sono in `public/assets/characters/{secchiona,impiegato,hacker}/sprite_atlas.webp`, WebP lossless trasparente, 1280×1280, 16 fotogrammi a 320×320 con baseline a 312. Fotogramma 0 idle, 4–7 camminata. Ritratti 320×320 per tutti e quattro. Le pose aggiuntive sono asset predisposti, non ancora azioni di gameplay. La nuova grafica dei tre protagonisti è una prima realizzazione da verificare visivamente. Lucia: atlas 640×640, quattro pose di dialogo.
