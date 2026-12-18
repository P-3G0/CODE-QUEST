// Artwork is composed in a single 16:9 side-view frame, not stretched into a panorama.
export const SUPERMARKET_WORLD = {
  width: 1280,
  height: 720
} as const;

export const SUPERMARKET_LAYOUT = {
  playerX: 0.20,
  floorY: 0.81,
  playerHeight: 0.29,
  targetX: 0.75
} as const;

export type StopId = "entrance" | "produce" | "shelves" | "bakery" | "manager";
type RouteStop = {
  id: StopId;
  label: string;
  objective: string;
  // Set to the corresponding final file after the artwork is created and approved.
  backgroundFile: string | null;
  plannedFile: string;
};

export const SUPERMARKET_ROUTE: readonly RouteStop[] = [
  { id: "entrance", label: "Ingresso", objective: "Briefing, lezione e laboratorio", backgroundFile: null, plannedFile: "01-ingresso.webp" },
  { id: "produce", label: "Ortofrutta", objective: "Verifica · 10 esercizi", backgroundFile: null, plannedFile: "02-ortofrutta.webp" },
  { id: "shelves", label: "Scaffali", objective: "Metodo di risoluzione dei problemi", backgroundFile: null, plannedFile: "03-scaffali.webp" },
  { id: "bakery", label: "Panetteria", objective: "Scrittura autonoma del codice", backgroundFile: null, plannedFile: "04-panetteria.webp" },
  { id: "manager", label: "Cassa", objective: "Mini-Boss del supermercato", backgroundFile: null, plannedFile: "05-cassa.webp" }
];
