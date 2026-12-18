# Supermercato — integrazione delle cinque scene

Si applica la revisione del 18/12/2026: [progettazione dell'ambiente](../SUPERMARKET_WORLD_DESIGN.md) e [Bibbia §25](../PROJECT_BIBLE.md).

Configurazione runtime: `src/game/SupermarketEnvironment.ts`; manifest: `public/assets/worlds/supermarket/supermarket.scene.json`.

Le scene sono fisse, collegate e sequenziali. Il Nerd usa il suo atlas originale, a sinistra, fermo durante le attività. La sfida appare a destra e cambia con il reparto. L'interlocutore e il mini-Boss avranno sprite separati (grafica non ancora pronta).

Il set definitivo di cinque fondali è rinviato, quindi ogni scena usa temporaneamente un canvas neutro: il JPG precedente è risultato vuoto e non viene più renderizzato. Il riferimento originale completo è già conservato in `public/Supermercato pixel art rétro 16-bit.png`. Nessun atlas generato o immagine rifiutata viene considerato asset finale. I cinque file futuri e le condizioni di avanzamento sono elencati nel contratto grafico.
