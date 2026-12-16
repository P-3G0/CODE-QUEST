export type AdventureWorld = {
  id: string;
  title: string;
  premise: string;
  objective: string;
  skills: readonly string[];
  difficulty: 1 | 2 | 3 | 4 | 5;
  pixelArt: true;
};

const world = (
  id: string,
  title: string,
  premise: string,
  objective: string,
  skills: readonly string[],
  difficulty: AdventureWorld["difficulty"],
): AdventureWorld => ({ id, title, premise, objective, skills, difficulty, pixelArt: true });

/**
 * Real-world 16-bit adventure settings. The situations can be absurd,
 * but each mission must teach a concrete, transferable skill.
 * This is a content catalogue, not a claim that every world is playable yet.
 */
export const ADVENTURE_WORLD_CATALOG: readonly AdventureWorld[] = [
  world("supermercato", "Supermercato", "Un turno pieno di clienti, scaffali da rifornire e prezzi da aggiornare.", "Gestire prodotti, quantità, prezzi e scorte.", ["Python", "Excel", "SQL", "Data Analytics"], 1),
  world("fabbrica-occhi-vetro", "Fabbrica di occhi di vetro", "Una produzione delicatissima: ogni paio deve essere abbinato e controllato.", "Tracciare lotti, abbinamenti e difetti di produzione.", ["Python", "SQL", "Data Analytics"], 2),
  world("museo-cere-ferragosto", "Museo delle cere a Ferragosto", "Il museo è pieno, l'aria condizionata è guasta e le statue sembrano sudare.", "Monitorare temperature, turni, allarmi e manutenzioni.", ["Python", "Excel", "Data Analytics"], 2),
  world("magazzino-manichini", "Magazzino di manichini difettati", "Braccia spaiate, teste girate e manichini che non corrispondono agli ordini.", "Classificare difetti e ricostruire gli ordini corretti.", ["Python", "SQL"], 2),
  world("ufficio-oggetti-smarriti-aeroporto", "Ufficio oggetti smarriti aeroportuale", "Migliaia di oggetti, descrizioni improbabili e proprietari da rintracciare.", "Ricercare, filtrare e associare oggetti alle segnalazioni.", ["SQL", "Python", "Data Analytics"], 3),
  world("showroom-idromassaggio", "Showroom di vasche idromassaggio accese", "Tutte le vasche sono in funzione e i clienti vogliono confrontare consumi e modelli.", "Confrontare prodotti, consumi e dati di vendita.", ["Excel", "Python", "Data Analytics"], 2),
  world("fabbrica-omini-gonfiabili", "Fabbrica di omini gonfiabili", "Gli omini escono dalla linea, ma alcuni si sgonfiano prima della consegna.", "Analizzare produzione, scarti e controlli qualità.", ["Python", "SQL", "Data Analytics"], 3),
  world("deposito-giudiziario-auto", "Deposito giudiziario di auto sequestrate", "Veicoli, pratiche e chiavi sono finiti in archivi diversi.", "Collegare registri, veicoli e pratiche con query.", ["SQL", "Excel"], 3),
  world("laboratorio-tassidermia", "Laboratorio di tassidermia", "Schede, materiali e richieste devono essere catalogati con precisione.", "Organizzare inventari e schede di lavorazione.", ["SQL", "Excel", "Data Analytics"], 3),
  world("convegno-ventriloqui", "Convegno nazionale di ventriloqui", "Relatori, pupazzi e iscrizioni si presentano con identità non sempre chiare.", "Gestire iscrizioni, agende e statistiche dell'evento.", ["Python", "SQL", "Excel"], 2),
  world("fabbrica-cuscini-materassi", "Fabbrica di cuscini e materassi ad acqua", "Piume ovunque, materassi da testare e lotti da non confondere.", "Gestire distinta, lotti, misure e difetti.", ["Python", "Excel", "SQL"], 3),
  world("archivio-motorizzazione", "Archivio cartaceo della Motorizzazione", "Scaffali infiniti di fascicoli da trasformare in un archivio consultabile.", "Digitalizzare record e trovare pratiche con query.", ["SQL", "Excel", "Data Analytics"], 4),
  world("traslochi-castelli-infestati", "Traslochi di castelli infestati", "Il personale deve inventariare mobili enormi e oggetti che nessuno ricorda.", "Pianificare inventario, priorità e percorsi di consegna.", ["Python", "Excel"], 3),
  world("negozio-ortopedico-protesi", "Negozio ortopedico e protesi", "Taglie, misure e disponibilità richiedono un catalogo impeccabile.", "Gestire catalogo, disponibilità e ordini.", ["SQL", "Excel"], 2),
  world("fabbrica-statuine-gnomi", "Fabbrica di statuine e gnomi", "Una linea produce santi, presepi e gnomi con cappelli fuori misura.", "Controllare varianti, produzione e difetti.", ["Python", "SQL", "Data Analytics"], 2),
  world("magazzino-scenografie-tv", "Magazzino di scenografie televisive", "Set smontati, oggetti senza etichetta e produzioni che reclamano il materiale.", "Catalogare asset e gestire prestiti e restituzioni.", ["SQL", "Excel"], 3),
  world("centro-cani-tartufi", "Centro cani da ricerca tartufi", "Ogni cane ha allenamenti, risultati e pause da registrare.", "Analizzare sessioni, prestazioni e progressi.", ["Python", "Excel", "Data Analytics"], 2),
  world("fabbrica-fuochi-artificio", "Fabbrica di fuochi d'artificio", "Una giornata molto calda impone controlli, registrazioni e procedure rigorose.", "Analizzare dati ambientali e checklist di conformità, senza gestire procedure pericolose.", ["Data Analytics", "Excel", "Python"], 4),
  world("negozio-parrucche", "Negozio di parrucche e toupet", "Colori, tagli e misure: il catalogo è un caos di nomi creativi.", "Normalizzare un catalogo e cercare articoli.", ["SQL", "Excel"], 2),
  world("deposito-giostre", "Deposito di giostre e autoscontri", "Pezzi di attrazioni smontate devono essere riconosciuti e inventariati.", "Gestire componenti, manutenzioni e stato degli asset.", ["SQL", "Python", "Data Analytics"], 3),
  world("clinica-bambole-antiche", "Clinica per bambole antiche", "Ogni bambola ha una storia clinica, ricambi e interventi da pianificare.", "Gestire schede, interventi e ricambi.", ["SQL", "Python"], 3),
  world("fabbrica-sirene-megafoni", "Fabbrica di sirene e megafoni", "I test audio producono misurazioni e segnalazioni da classificare.", "Analizzare misure, soglie e non conformità.", ["Python", "Data Analytics", "Excel"], 3),
  world("negozio-arredo-sacro", "Negozio di arredamento sacro", "Statue, incensieri e banchi da chiesa hanno codici e misure da catalogare.", "Gestire un catalogo articolato e gli ordini.", ["SQL", "Excel"], 2),
  world("allevamento-lumache-lombrichi", "Allevamento di lumache e lombrichi", "Umidità, alimentazione e quantità devono essere monitorate con costanza.", "Registrare misure e analizzare andamenti.", ["Python", "Excel", "Data Analytics"], 3),
  world("centro-collaudo-materassi", "Centro collaudo materassi e divani", "I tester non sono d'accordo su quale divano sia il più comodo.", "Confrontare risultati, campioni e indicatori di qualità.", ["Data Analytics", "Excel", "Python"], 3),
  world("fabbrica-dentiere", "Fabbrica di dentiere e apparecchi ortodontici", "Misure, ordini e controlli devono combaciare al millimetro.", "Validare dati e tracciare le fasi di produzione.", ["Python", "SQL", "Data Analytics"], 4),
  world("lavanderia-industriale", "Lavanderia industriale degli hotel", "Montagne di lenzuola e calzini spaiati invadono il reparto.", "Smistare carichi, turni e consegne.", ["Python", "SQL", "Excel"], 2),
  world("acquario-pesci-smemorati", "Acquario comunale con pesci smemorati", "Le schede alimentari vengono dimenticate e i pesci sembrano avere orari propri.", "Pianificare alimentazione e controlli delle vasche.", ["Python", "Excel", "Data Analytics"], 2),
  world("riparazione-orologi-cucu", "Centro riparazione orologi a cucù", "Tutti gli orologi suonano a orari diversi e nessuno trova più le pratiche.", "Gestire interventi, scadenze e tempi di riparazione.", ["SQL", "Python"], 3),
  world("deposito-bagagli-stazione", "Deposito bagagli della stazione", "Valigie quasi identiche aspettano proprietari con descrizioni vaghe.", "Associare ticket, bagagli e proprietari usando filtri e join.", ["SQL", "Data Analytics"], 3),
  world("caseificio-4000-forme", "Caseificio con 4.000 forme", "Lotti e tempi di stagionatura devono essere sempre rintracciabili.", "Monitorare lotti, temperature e controlli qualità.", ["SQL", "Excel", "Data Analytics"], 3),
  world("fiorista-funerali", "Fiorista specializzato in funerali", "Ordini urgenti e consegne delicate richiedono una pianificazione precisa.", "Ordinare priorità, disponibilità e consegne.", ["Python", "Excel"], 2),
  world("biblioteca-catalogo-invertito", "Biblioteca con libri catalogati al contrario", "Titoli, autori e scaffali sono stati registrati con criteri incompatibili.", "Pulire, normalizzare e ricercare dati bibliografici.", ["SQL", "Python", "Data Analytics"], 4),
  world("fabbrica-cetriolini", "Fabbrica di cetriolini sott'aceto", "Migliaia di barattoli devono essere contati, etichettati e tracciati.", "Gestire lotti, scadenze e produzione.", ["Python", "SQL", "Excel"], 2),
  world("piscina-comunale-gare", "Piscina comunale nel giorno delle gare", "Corsie, iscrizioni e cronometri devono funzionare senza intoppi.", "Elaborare iscrizioni, tempi e classifiche interne di gara.", ["Python", "Excel", "Data Analytics"], 3),
  world("fabbrica-ombrelli-uragano", "Fabbrica di ombrelli durante un uragano", "Gli ordini aumentano mentre la produzione deve restare sotto controllo.", "Pianificare produzione, scorte e consegne.", ["Python", "SQL", "Data Analytics"], 3),
  world("salone-bellezza-cani", "Salone di bellezza per cani da esposizione", "Appuntamenti, razze e richieste di styling riempiono l'agenda.", "Gestire clienti, prenotazioni e servizi.", ["SQL", "Excel"], 2),
  world("fabbrica-gelati-gusti", "Fabbrica di gelati dai gusti improbabili", "Gelato alla cipolla, gorgonzola e basilico: bisogna capire cosa vende davvero.", "Analizzare vendite, preferenze e scarti.", ["Data Analytics", "Excel", "SQL"], 3),
  world("hotel-prenotazioni-duplicate", "Hotel con prenotazioni duplicate", "Due ospiti reclamano la stessa stanza e il gestionale non aiuta.", "Individuare duplicati e riconciliare prenotazioni.", ["SQL", "Python", "Excel"], 3),
  world("fabbrica-paperelle", "Fabbrica di paperelle di gomma", "Colori, stampi e milioni di paperelle devono superare il controllo qualità.", "Analizzare difetti e resa della produzione.", ["Python", "SQL", "Data Analytics"], 2),
  world("centro-raccolta-oggetti-impossibili", "Centro raccolta rifiuti con oggetti impossibili", "Ogni giorno arriva un oggetto che nessuno sa dove classificare.", "Classificare, pesare e analizzare i flussi di raccolta.", ["Python", "SQL", "Data Analytics"], 4),
] as const;

export const getAdventureWorld = (id: string): AdventureWorld | undefined =>
  ADVENTURE_WORLD_CATALOG.find((item) => item.id === id);
