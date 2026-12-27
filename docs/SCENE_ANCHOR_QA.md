# Correzione appoggi e mini-boss — Issue #5

Aggiornamento del 26/12/2026, solo ramo `reboot/clean-foundation`.

- Calibrate le quote di contatto sui 155 sfondi esistenti (31 mondi × 5 reparti); briefing e lezione condividono la stessa stanza. Posizioni orizzontali specifiche dove mobili e prospettiva lo richiedono. Scala originale mantenuta. L'anteprima del mondo usa lo stesso ancoraggio del motore.
- Il pivot del protagonista tiene conto del padding delle pose di riposo e delle reazioni misurate dagli atlanti esistenti. I salti acrobatici intenzionali conservano il movimento; il ritorno alla posa normale ripristina la baseline. Nessun asset grafico modificato.
- Il mini-boss non ha più un'animazione infinita di sfida. Riposo = frame 0, errore = posa di sfida per 800 ms, vittoria dell'utente = posa di sconfitta persistente. Le transizioni non riattivano la sfida; il cambio stanza la annulla. Lo stato ridotto non aggiunge movimento.
- Corretto il solo test di espansione che assumeva 15 missioni: il conteggio si deriva dal percorso corrente (31); non è una modifica didattica.
- I 32 atlanti dedicati proposti non sono stati integrati o pubblicati. Il catalogo è consegnato separatamente per revisione; 6 ambientazioni restano pianificate.

## Collaudo

`npm test` (73 test) e `npm run build` riusciti in locale. Il nuovo test di regressione `scripts/check-scene-anchors.mjs` usa Chromium/Playwright e il motore Phaser reale, con asset e route reali. Verifica 186 step su desktop e 186 su viewport mobile, posizioni, visibilità, posa fissa in attesa, reazione temporanea, ritorno e vittoria con movimento ridotto; inoltre camminata con movimento normale in entrambe le direzioni e reazioni con ripristino degli appoggi. Verifica anche l'interfaccia reale React/Pyodide (codice errato/corretto, posa stabile, vittoria conservata dopo ricarica) su entrambi i viewport. Immagini diagnostiche disponibili come artefatti della CI. Non equivale a prova su telefono fisico.

Salvataggi utente, fondali, sprite esistenti, progressione, missioni e main invariati.
