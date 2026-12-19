export const CHARACTERS = {
  nerd: { name: "Il Nerd", description: "Ha salvato il mondo 87 volte, ma non ha ancora trovato il cavo delle cuffie. Si alimenta a Coca-Cola, patatine e bug.", file: "nerd/nerd_sprite_atlas_v3.png" },
  secchiona: { name: "La Secchiona", description: "Ha preso 10 anche all'intervallo. Appunti a 14 colori, libri negli zaini e una risposta pronta prima ancora della domanda.", file: "secchiona/sprite_atlas.webp" },
  impiegato: { name: "L’Impiegato", description: "Ha perso quasi tutti i capelli litigando con Excel, ma conserva una cravatta per ogni giorno e una macro per ogni problema. Il suo incubo? finale_definitivo_v7.", file: "impiegato/sprite_atlas.webp" },
  hacker: { name: "La Hacker", description: "Non crede ai cartelli «Vietato entrare»: li considera messaggi di errore. Risolve i bug prima che arrivino e litiga con le password.", file: "hacker/sprite_atlas.webp" }
} as const;
export type CharacterId = keyof typeof CHARACTERS;
export const CHARACTER_IDS = Object.keys(CHARACTERS) as CharacterId[];
const CHARACTER_KEY = "code-quest:selected-character";
export function readCharacter(): CharacterId {
  try { const id = localStorage.getItem(CHARACTER_KEY); if (id && CHARACTER_IDS.includes(id as CharacterId)) return id as CharacterId; } catch { /* storage unavailable */ }
  return "nerd";
}
export function saveCharacter(id: CharacterId) { try { localStorage.setItem(CHARACTER_KEY,id); } catch { /* storage unavailable */ } }

