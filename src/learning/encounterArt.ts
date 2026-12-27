import type { Topic } from "./conditions";

// 27/12/2026: selected by Christian from the 37-world visual catalogue.
// A missing role means the existing art is intentionally preserved. Only the
// seven approved proposals are imported; new sprites have separate filenames.
type ArtRevision = { presenter?: string; boss?: string; taunt?: string; bossFrameBaselines?: readonly [number,number,number,number] };
const proposed = (topic: Topic): ArtRevision => ({ presenter: `npc/${topic}/presenter.webp`, boss: `npc/${topic}/boss.webp` });
const revisedBoss = (topic: Topic, taunt: string): ArtRevision => ({ boss: `npc/${topic}/boss-v2.webp`, taunt });
export const NPC_ART_REVISIONS: Partial<Record<Topic, ArtRevision>> = {
  comprehensions: proposed("comprehensions"),
  "oop-advanced": proposed("oop-advanced"),
  iterators: proposed("iterators"),
  functional: proposed("functional"),
  logging: proposed("logging"),
  sqlite: proposed("sqlite"),
  async: { ...proposed("async"), ...revisedBoss("async", "Otto tentacoli, otto ordini alla volta! Vediamo se il tuo codice mi tiene testa.") },
  arithmetic: revisedBoss("arithmetic", "I centesimi sono MIEI! Vediamo se sai farmi il resto."),
  "while-loops": revisedBoss("while-loops", "Nessuno mi supera! Il mio regno strisciante non conosce la fine."),
  json: revisedBoss("json", "Un giocattolo senza cartella clinica? Finirà nella mia collezione di errori!"),
  inheritance: revisedBoss("inheritance", "Un volante qui, una ruota là: prova a rimettermi in ordine!"),
  regex: revisedBoss("regex", "La mia lanuggine è leggendaria! Saprai distinguere un filamento dagli altri?"),
  environments: revisedBoss("environments", "Capolavoro assoluto: una tela vuota! Anche le tue dipendenze spariranno?"),
  decorators: { ...revisedBoss("decorators", "Congelerò ogni ricetta sbagliata. Non farmi sciogliere dal ridere!"), bossFrameBaselines: [312,312,312,296] },
  datetime: revisedBoss("datetime", "Il check-out è vietato! Dimostrami che sai contare i giorni."),
  testing: revisedBoss("testing", "Questa dentiera è perfetta! Osi mettere in dubbio il mio sorriso?"),
  "http-api": revisedBoss("http-api", "HO-HO-ERRORE 500! A Ferragosto comando io, anche sugli ordini online!"),
  modules: revisedBoss("modules", "Il mio appetito per gli errori è insaziabile. Fatti avanti, programmatore!"),
  typing: revisedBoss("typing", "Mescolerò numeri e parole finché non saprai più distinguere una bibita!"),
  files: { presenter: "npc/files/presenter-v2.webp" },
  objects: { presenter: "npc/objects/boss.webp", boss: "npc/objects/presenter.webp", taunt: "Affare imperdibile! Ogni rottame ha un prezzo. Ma sai riconoscere ogni auto?" },
};
