# CODE QUEST — Espansione ambientazioni (27/12/2026)

16 ambientazioni pronte per esplorazione, **da associare successivamente**, incluse le sei pianificate e dieci nuove. Nessun argomento, corso, livello, XP o salvataggio modificato. 47 ambientazioni nel catalogo; 31 missioni giocabili invariate.

- Cinque reparti distinti per ambientazione (80 WebP 1280×720) e due personaggi unici per ambiente (32 WebP 1280×320, 4 pose: iniziale, dialogo, sfida, sconfitta).
- I nomi delle ambientazioni sono conservati. Briefing, battute e nomi dei personaggi in `src/game/futureWorlds.ts`.
- Parodie originali B-SQUAD, Andata Nel Passato e Medio-Dario; nessun personaggio, livello o asset riprodotto da altri giochi o film.
- Le due ambientazioni di gadget per adulti usano scenografia non esplicita, comica e adatta al tono del gioco.
- Il catalogo distingue `hasWorldArt` da `isWorldReady`: nessuna associazione didattica automatica. I personaggi vengono mostrati in briefing e mini-boss; le quattro pose sono consultabili.
- Posizione di anteprima provvisoria sul pavimento al 93% (90% nell’arena Medio-Dario): ricalibrare i singoli reparti quando saranno associati a una missione.
- Verifiche: 94 file e pose iniziali distinti (62 esistenti + 32 nuovi), 80 nuovi fondali distinti. Test automatico UI desktop/mobile in `scripts/check-future-worlds.mjs`, invocato dal test responsive CI.

## Ambientazioni
- **Museo Dei Fossili Non Del Tutto Morti** — Ambra · Paleontologa / Il Tirannosauro Imbalsamato Male; Biglietteria, Galleria dei fossili, Laboratorio di restauro, Archivio reperti, Sala del Tirannosauro.
- **Zoo Degli Umani Gestito Da Animali** — Gilda · Veterinaria giraffa / Il Direttore Gorilla; Biglietteria, Recinti degli umani, Ambulatorio veterinario, Centro registri, Ufficio del direttore.
- **Set Cinematografico** — Ciak · Assistente di produzione / Il Regista Tiranno; Accoglienza produzione, Magazzino costumi, Studio riprese, Sala montaggio, Set del regista.
- **Far West** — Ruby · Barista del saloon / Lo Sceriffo Corrotto; Saloon, Emporio, Officina del fabbro, Ufficio telegrafo, Ufficio dello sceriffo.
- **Macelleria Vegetariana** — Rita · Macellaia vegetariana / Il Macellaio di Carote; Banco vendita, Frigoriferi vegetali, Laboratorio ortaggi, Banco pesatura, Sala del macellaio.
- **Boutique Cuccioli Pericolosi** — Priscilla · Addetta ai cuccioli / Chihuahua Infernale; Accoglienza boutique, Recinti rinforzati, Toelettatura protetta, Registro adozioni, Showroom esoscheletri.
- **Jurassic PORK** — Piggy · Ricercatrice suina / Il Porcosauro Rex; Centro visitatori, Recinto preistorico, Laboratorio genetico, Sala controllo parco, Recinto del Porcosauro.
- **B-SQUAD** — Bolt · Meccanica della squadra / Il Colonnello Disastro; Officina briefing, Deposito attrezzatura, Banco gadget, Sala operazioni, Arena collaudo.
- **Andata Nel Passato** — Ticca · Inventrice temporale / Il Professor Paradosso; Officina degli orologi, Archivio temporale, Laboratorio portale, Sala cronologia, Reattore del paradosso.
- **Medio-Dario** — Dario · Muratore / Il Barone dei Mattoni; Cortile dei muratori, Impalcature medievali, Officina delle molle, Controllo del ponte, Fortezza dei mattoni.
- **Base Militare** — Iris · Addetta alla logistica / Il Generale Timbro; Ingresso base, Magazzino materiali, Officina manutenzione, Ufficio logistica, Comando del generale.
- **Coffee Shop Marijuana** — Menta · Barista / Il Barone della Nebbia; Banco accoglienza, Dispensa caffè, Area preparazione, Cassa ordini, Retro del barone.
- **Distributore Automatico Bambole Gonfiabili** — Aria · Tecnica dei distributori / Il Gonfiatore Supremo; Showroom distributori, Deposito confezioni, Officina compressori, Terminale pagamenti, Sala gonfiaggio.
- **Lavanderia Carta Igienica Usata** — Lava · Tecnica di lavanderia / Il Duca dello Scarico; Accettazione lavanderia, Smistamento rotoli, Sala lavatrici, Asciugatura e registri, Centrifuga gigante.
- **Museo Sex Toys Divertenti** — Lola · Curatrice delle curiosità / Il Curatore del Ridicolo; Biglietteria, Galleria curiosità, Laboratorio restauro, Archivio inventario, Salone del curatore.
- **Vendita Noleggio Bare** — Nero · Addetto ai noleggi / Conte Cofano; Accoglienza, Showroom cofani, Laboratorio tappezzeria, Registro noleggi, Sala di Conte Cofano.
