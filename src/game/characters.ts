export const CHARACTERS = {
  nerd: { name: "Il Nerd", description: "Gamer, cuffie, bibita e patatine.", file: "nerd/nerd_sprite_atlas_v3.png" },
  secchiona: { name: "La Secchiona", description: "La mente brillante: libri, appunti e precisione.", file: "secchiona/sprite_atlas.webp" },
  impiegato: { name: "L’Impiegato", description: "Camicia, cravatta e occhiali spessi.", file: "impiegato/sprite_atlas.webp" },
  hacker: { name: "La Hacker", description: "Tecnologia, spirito ribelle e intuito.", file: "hacker/sprite_atlas.webp" }
} as const;
export type CharacterId = keyof typeof CHARACTERS;
export const CHARACTER_IDS = Object.keys(CHARACTERS) as CharacterId[];
const CHARACTER_KEY = "code-quest:selected-character";
export function readCharacter(): CharacterId {
  try { const id = localStorage.getItem(CHARACTER_KEY); if (id && CHARACTER_IDS.includes(id as CharacterId)) return id as CharacterId; } catch { /* storage unavailable */ }
  return "nerd";
}
export function saveCharacter(id: CharacterId) { try { localStorage.setItem(CHARACTER_KEY,id); } catch { /* storage unavailable */ } }
