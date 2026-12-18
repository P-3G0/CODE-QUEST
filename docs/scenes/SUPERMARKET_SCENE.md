# Supermercato — integrazione scena

## Riferimento approvato
L'immagine fornita il 18/12/2026 è il riferimento visivo vincolante. La direzione è pixel art rétro 16-bit, vista laterale, colori saturi, luce calda, pavimento lucido e bordi blu scuri.

## Regole di scena
- Percorso didattico guidato: niente movimento libero/open-world.
- Il giocatore avanza tra tappe predisposte e può tornare alle tappe già sbloccate.
- Il personaggio attivo è il Nerd (characterId: nerd).
- Le posizioni delle tappe sono normalizzate rispetto alla tavola 1983×793.
- Ogni tappa deve collegarsi a un'attività narrativa o didattica; la scena non è una semplice immagine di sfondo.

## Asset previsti
- supermarket-background.webp: immagine di riferimento approvata, da copiare senza reinterpretazioni.
- supermarket-objects-atlas.png: atlas modulare generato nello stesso stile per scaffali, ortofrutta, frigorifero, cassa, carrello, piante, lampada, chiosco, pane, casse, insegna, porte e zerbino.
- supermarket-objects.animation.json: mappa di ritaglio dell'atlas.
- supermarket.scene.json: configurazione data-driven della scena e delle tappe.

## Stato e criteri di completamento
La configurazione e la mappa dei ritagli sono specifiche di integrazione, non attestano da sole che gli asset binari siano già nel repository o che la scena sia renderizzata dall'app. L'integrazione runtime sarà completata quando gli asset saranno presenti, caricati dal renderer, il Nerd apparirà sul pavimento in scala coerente e i comandi di avanzamento/ritorno tra tappe saranno testati.
