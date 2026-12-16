export type WorldZoneId = "ingresso" | "ortofrutta" | "magazzino" | "casse";

export type WorldZone = {
  id: WorldZoneId;
  name: string;
  description: string;
  unlockAfterMission: number;
  skillFocus: string[];
};

export type WorldMission = {
  id: string;
  title: string;
  zone: WorldZoneId;
  objective: string;
  briefing: string;
  concept: string;
  example: string;
  challenge: string;
  expectedOutput: string;
  rewardXp: number;
  unlocks?: WorldZoneId[];
};

export const supermarketWorld = {
  id: "world-01-supermarket",
  chapter: "CODE QUEST · TURNO ZERO",
  title: "Il turno impossibile",
  subtitle: "Il supermercato ha aperto. Il gestionale no.",
  setting: "Un supermercato di quartiere in pieno caos: scaffali da rifornire, prezzi da controllare e un inventario che nessuno ha aggiornato.",
  visualStyle: "16-bit pixel art, ambientazione quotidiana, ironia surreale, palette blu/ciano/viola",
  backgroundAsset: "/Supermercato%20pixel%20art%20r%C3%A9tro%2016-bit.png",
  zones: [
    {
      id: "ingresso",
      name: "Ingresso e informazioni",
      description: "Il responsabile ti assegna il primo turno e ti mostra il terminale.",
      unlockAfterMission: 0,
      skillFocus: ["orientamento", "lettura consegne"],
    },
    {
      id: "ortofrutta",
      name: "Reparto ortofrutta",
      description: "Le quantità sono scritte su foglietti volanti. Serve ordine.",
      unlockAfterMission: 1,
      skillFocus: ["variabili", "tipi di dato", "assegnazione"],
    },
    {
      id: "magazzino",
      name: "Magazzino",
      description: "Le casse sono arrivate, ma il totale delle scorte è un mistero.",
      unlockAfterMission: 2,
      skillFocus: ["operatori aritmetici", "calcoli", "output"],
    },
    {
      id: "casse",
      name: "Casse",
      description: "Il turno si conclude controllando i dati prima dell'apertura.",
      unlockAfterMission: 3,
      skillFocus: ["riepilogo", "controllo", "problem solving"],
    },
  ] satisfies WorldZone[],
  missions: [
    {
      id: "supermarket-01",
      title: "Primo giorno, primo disastro",
      zone: "ingresso",
      objective: "Capire cosa deve fare il programma quando riceve un'istruzione.",
      briefing: "Il terminale all'ingresso è acceso. Il responsabile vuole vedere un messaggio di benvenuto prima di affidarti il reparto.",
      concept: "print() mostra nell'output il testo o il risultato che gli passi.",
      example: 'print("Turno iniziato!")',
      challenge: 'Scrivi un programma che mostri: "Inventario pronto".',
      expectedOutput: "Inventario pronto",
      rewardXp: 50,
      unlocks: ["ortofrutta"],
    },
    {
      id: "supermarket-02",
      title: "Etichette fuori posto",
      zone: "ortofrutta",
      objective: "Memorizzare codici e quantità usando variabili.",
      briefing: "Nel reparto ortofrutta nessuno distingue più le cassette di mele da quelle di pere. Crea nomi chiari per i dati.",
      concept: "Una variabile associa un nome a un valore. Il testo si scrive tra virgolette; le quantità intere no.",
      example: 'prodotto = "Mele"\nquantita = 24\nprint(prodotto, quantita)',
      challenge: "Crea la variabile prodotto con il testo Mele e la variabile quantita con il numero 24. Stampa entrambe.",
      expectedOutput: "Mele 24",
      rewardXp: 75,
      unlocks: ["magazzino"],
    },
    {
      id: "supermarket-03",
      title: "Il conto delle cassette",
      zone: "magazzino",
      objective: "Somma quantità usando l'operatore +.",
      briefing: "Sono arrivate tre consegne separate. Il magazziniere ha bisogno del totale prima di aggiornare le scorte.",
      concept: "L'operatore + somma valori numerici. Il risultato può essere assegnato a una nuova variabile e mostrato con print().",
      example: "mele = 24\npere = 18\nbanane = 12\ntotale = mele + pere + banane\nprint(totale)",
      challenge: "Calcola il totale di 24 mele, 18 pere e 12 banane. Stampa soltanto il totale.",
      expectedOutput: "54",
      rewardXp: 100,
      unlocks: ["casse"],
    },
  ] satisfies WorldMission[],
} as const;
