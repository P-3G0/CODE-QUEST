# Ambiente 01 — Supermercato

**Revisione del 18/12/2026, approvata dal committente.** Fonte vincolante: [Project Bible, §25](PROJECT_BIBLE.md). Branch: `reboot/clean-foundation`.

## Percorso unico

Ingresso → Ortofrutta → Scaffali → Panetteria → Cassa.

| Scena | Reparto | Attività | Passaggio |
|---|---|---|---|
| 1 | Ingresso | Briefing, lezione e laboratorio | Laboratorio completato dopo briefing |
| 2 | Ortofrutta | 10 esercizi di comprensione | 9/10 o più |
| 3 | Scaffali | Metodo di risoluzione dei problemi | «Ho capito» |
| 4 | Panetteria | Scrittura autonoma del codice | Prova pratica superata |
| 5 | Cassa | Mini-Boss del supermercato | Sfida integrata superata |

La Cassa conclude la missione delle variabili. Il Boss finale di livello rimane successivo alle missioni previste dalla Bibbia.

## Composizione e raccordi

Usare l'immagine allegata il 18/12/2026 come standard qualitativo: pixel art 16-bit laterale, prospettiva coerente, scaffali ricchi, luce calda, colori saturi e pavimento riflettente. Non riprodurre le immagini rifiutate. Ogni reparto è una schermata fissa di un singolo edificio; ai bordi e tra le scene devono continuare pavimento, altezza del soffitto, colonne, segnaletica, palette, illuminazione e scala degli elementi. Nessuna scena deve sembrare un negozio diverso.

- A sinistra: Nerd grande e chiaramente leggibile, piedi sullo stesso piano di calpestio.
- A destra: interlocutore, oggetto-obiettivo o mini-Boss, separati dal fondo, e attività didattica nel pannello persistente a destra della vista. Nessuna finestra a tutto schermo che nasconda il mondo.
- Desktop: vista e attività affiancate; su schermi stretti vista sopra attività.
- Il protagonista è fermo durante le prove; cammina brevemente quando si cambia reparto. Gli sfondi non si muovono. Il ritorno a scene già sbloccate è ammesso, il salto delle prove non lo è.

## Contratto tecnico per la grafica futura

Viewport: 1280 × 720, rapporto 16:9. Ancoraggio provvisorio del Nerd x=20%, piedi y=81%, altezza=29% del frame. L'interlocutore/obiettivo occupa la zona destra (x indicativo 75%). Le dimensioni sono scelte tecniche iniziali da validare con gli asset finali, non un'approvazione definitiva delle proporzioni.

Cartella `public/assets/worlds/supermarket/`:
- `01-ingresso.webp`
- `02-ortofrutta.webp`
- `03-scaffali.webp`
- `04-panetteria.webp`
- `05-cassa.webp`

Questi nomi sono riservati; i cinque file non sono ancora presenti. Dopo la creazione, indicare il relativo file in `SUPERMARKET_ROUTE` (`src/game/SupermarketEnvironment.ts`), aggiornare il manifest e verificare ogni scena nel renderer reale. I vecchi riferimenti originali restano conservati. La verifica live ha rilevato che il JPG esistente è vuoto e il vecchio PNG di sfondo è incompleto. Entrambi restano conservati ma non vengono renderizzati: il canvas neutro mostra il Nerd e un'indicazione di fondale da integrare. Il riferimento originale completo, identico all'allegato del committente, è già presente in `public/Supermercato pixel art rétro 16-bit.png` e non viene usato come fondale perché contiene personaggi già disegnati.

## Verifiche richieste

- Continuità artistica e narrativa tra reparti, Nerd e NPC nelle posizioni concordate.
- Solo una scena visibile alla volta; attività leggibile a destra, protagonista scoperto.
- Transizioni su comando, nessun accesso a reparti bloccati, esito 8/10 insufficiente e 9/10 sufficiente.
- Editor autonomo vuoto e mini-Boss accessibile solo dopo superamento della Panetteria.
- Test di build, test della progressione e verifica visiva reale desktop, tablet e smartphone.

Lo sviluppo grafico definitivo è sospeso fino alla successiva fase dedicata; la struttura può essere verificata con gli asset disponibili.
