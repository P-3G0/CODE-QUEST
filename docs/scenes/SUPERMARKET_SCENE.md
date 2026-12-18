# Supermercato — integrazione delle cinque scene

Si applica la revisione del 18/12/2026: [progettazione dell'ambiente](../SUPERMARKET_WORLD_DESIGN.md), [Bibbia](../PROJECT_BIBLE.md) e [registro asset](../SUPERMARKET_ART_ASSETS.md).

Configurazione runtime: `src/game/SupermarketEnvironment.ts`; manifest: `public/assets/worlds/supermarket/supermarket.scene.json`.

Le cinque scene statiche, distinte e coerenti sono collegate al renderer. Il Nerd usa il nuovo atlas 4×4 PNG ad alta definizione, a sinistra, fermo durante le attività. La sfida si trova a destra. Il direttore è uno sprite indipendente, visibile a Ingresso e Cassa. Gli asset originali sono conservati. Nessun fondale contiene persone già disegnate, nessun placeholder precedente viene renderizzato.
