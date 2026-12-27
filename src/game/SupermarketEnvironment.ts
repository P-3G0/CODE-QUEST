// Artwork is composed in a single 16:9 side-view frame, not stretched into a panorama.
export const SUPERMARKET_WORLD = {
  width: 1280,
  height: 720
} as const;

export const SUPERMARKET_LAYOUT = {
  playerX: 0.20,
  floorY: 0.81,
  playerHeight: 0.32,
  targetX: 0.75,
  directorHeight: 0.34,
  customerHeight: 0.34
} as const;

export const SUPERMARKET_SPRITES = {
  nerd: { file: "nerd/nerd_sprite_atlas_v3.png", frameSize: 320, baseline: 312 },
  director: { file: "director/director_sprite_atlas.png", frameSize: 320, baseline: 312 },
  customer: { file: "customer/lucia_sprite_atlas.png", frameSize: 320, baseline: 312 }
} as const;

export type StopId = "entrance" | "lesson" | "produce" | "shelves" | "bakery" | "manager";
type RouteStop = {
  id: StopId;
  label: string;
  objective: string;
  backgroundFile: string | null;
  plannedFile: string;
};

export const SUPERMARKET_ROUTE: readonly RouteStop[] = [
  { id: "entrance", label: "Briefing", objective: "Briefing · Ingresso", backgroundFile: "01-ingresso.webp", plannedFile: "01-ingresso.webp" },
  { id: "lesson", label: "Lezione", objective: "Lezione · Ingresso", backgroundFile: "01-ingresso.webp", plannedFile: "01-ingresso.webp" },
  { id: "produce", label: "Verifica", objective: "Verifica · Ortofrutta · 20 esercizi", backgroundFile: "02-ortofrutta.webp", plannedFile: "02-ortofrutta.webp" },
  { id: "shelves", label: "Laboratorio", objective: "Laboratorio guidato · Scaffali", backgroundFile: "03-scaffali.webp", plannedFile: "03-scaffali.webp" },
  { id: "bakery", label: "Scrittura codice", objective: "Scrittura autonoma · Panetteria", backgroundFile: "04-panetteria.webp", plannedFile: "04-panetteria.webp" },
  { id: "manager", label: "Mini-Boss", objective: "Mini-Boss · Cassa", backgroundFile: "05-cassa.webp", plannedFile: "05-cassa.webp" }
];

// Travel off the visible frame, then enter the adjacent room from its opposite side.
export function getRoomTravel(direction: -1 | 1, sourceX: number = SUPERMARKET_WORLD.width * SUPERMARKET_LAYOUT.playerX, targetX: number = sourceX) {
  const width = SUPERMARKET_WORLD.width;
  const anchor = targetX;
  const margin = SUPERMARKET_WORLD.height * SUPERMARKET_LAYOUT.playerHeight / 2 + 8;
  const exit = direction === 1 ? width + margin : -margin;
  const entry = direction === 1 ? -margin : width + margin;
  const duration = (distance: number) => Math.round(Math.abs(distance) / width * 1800);
  return { anchor, exit, entry, exitDuration: duration(exit - sourceX), entryDuration: duration(anchor - entry) };
}
