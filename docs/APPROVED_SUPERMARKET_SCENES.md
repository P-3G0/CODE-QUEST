# Scene approvate — Supermercato CODE QUEST 2.0

**Stato:** archivio dei riferimenti originali del 17/12/2026. La struttura di produzione è stata aggiornata il 18/12/2026: un solo supermercato con cinque scene contigue. La [Bibbia §25](PROJECT_BIBLE.md) e il [contratto grafico](SUPERMARKET_WORLD_DESIGN.md) prevalgono sulle mappature precedenti.
**Branch di lavoro:** `reboot/clean-foundation`

## Riferimenti originali da preservare

### Scena 01 — Ingresso, ortofrutta, ufficio e casse
- File sorgente ricevuto: `1000235962.webp`
- Composizione: visuale laterale panoramica; ingresso e vetrate a sinistra, ortofrutta e scaffali al centro, ufficio e casse a destra, pavimento lucido e basamento inferiore.
- Asset di gioco già presente: `public/assets/worlds/supermarket/supermarket_gameplay.jpg`
- Nota: prima di considerare il file JPG una copia identica del sorgente WEBP, verificarne la corrispondenza visiva. Non sovrascrivere il sorgente approvato.

### Scena 02 — Reparti, segnaletica e carrelli
- File sorgente ricevuto: `1000235960.png`
- Composizione: visuale laterale panoramica con insegne sospese (carrello, frutta, percentuale, scatola), ingresso a sinistra, ortofrutta e scaffali al centro, frigoriferi e ufficio a destra, carrelli e pavimento riflettente.
- Destinazione repository prevista: `public/assets/worlds/supermarket/supermarket_scene_02.png`
- Stato binario: da caricare nel repository; non sostituire né ricreare con primitive.

## Regole di integrazione
1. Entrambe le immagini sono scene approvate e devono essere preservate come asset originali.
2. Non usare fondali generici, forme primitive o immagini sostitutive.
3. Personaggi, indicatori didattici, hitbox, collisioni e interazioni restano livelli separati dal fondale.
4. I riferimenti originali sono conservati; i cinque fondali di produzione sono stati realizzati e approvati secondo la revisione del 18/12/2026. Vedi `SUPERMARKET_ART_ASSETS.md`.
5. Il percorso didattico resta guidato e sequenziale; non introdurre movimento libero che consenta di saltare lezioni o verifiche.
6. Il logo CODE QUEST compare solo nell'introduzione, mai nell'interfaccia durante il gioco.
7. Non dichiarare completata l'integrazione finale finché i cinque fondali dedicati non saranno presenti, collegati e verificati su desktop e smartphone.

## Stato tecnico verificato
- Il branch conserva `public/assets/worlds/supermarket/supermarket_gameplay.jpg`, ma la verifica live ha mostrato che il file non contiene una scena utilizzabile; il renderer non lo carica più. Il riferimento originale completo del 18/12/2026 è presente e verificato in `public/Supermercato pixel art rétro 16-bit.png`.
- La seconda immagine ricevuta in questa sessione non risulta ancora presente nel repository: il solo inserimento di questa scheda non equivale al caricamento dell'immagine.
- `main` non deve essere modificato o aggiornato in questa attività.

## Nuovo set approvato

Il committente ha approvato i cinque nuovi fondali e il Nerd corretto. La loro integrazione è registrata in `docs/SUPERMARKET_ART_ASSETS.md`. I precedenti riferimenti restano in archivio.
