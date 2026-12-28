import { FUTURE_WORLDS, futureWorld } from "./futureWorlds";
import { ALL_EXTRA_TOPICS } from "../learning/pythonModules";
// Official world roadmap (20/12/2026), extended 27/12/2026. Art-ready unassigned worlds are preview-only.
// A completed world has five connected 16:9 rooms across six learning stages.
export type WorldRoom = { name: string; file: string };
export type WorldDefinition = { id: string; title: string; rooms: readonly WorldRoom[]; extraRoom?: WorldRoom; unassigned?: boolean };
const room = (name: string, file: string): WorldRoom => ({ name, file: file + ".webp" });
const SUPERMARKET: WorldDefinition = { id: "supermarket", title: "Supermercato", rooms: [
    room("Ingresso", "01-ingresso"), room("Ortofrutta", "02-ortofrutta"), room("Scaffali", "03-scaffali"), room("Panetteria", "04-panetteria"), room("Cassa", "05-cassa")
  ] };

// This list replaces all former world proposals. Do not display archived worlds here.
const ROADMAP: readonly WorldDefinition[] = [
  { id: "acconciatore-di-parrucche-e-toupet", title: "Acconciatore Di Parrucche E Toupet", rooms: [] },
  { id: "allevamento-di-lumache-e-lombrichi", title: "Allevamento Di Lumache E Lombrichi", rooms: [] },
  { id: "banca", title: "Banca", rooms: [] },
  { id: "barbiere-x-pelati", title: "Barbiere X Pelati", rooms: [] },
  { id: "base-militare", title: "Base Militare", rooms: [] },
  { id: "boutique-di-arredamento-sacro", title: "Boutique Di Arredamento Sacro", rooms: [] },
  { id: "cantiere", title: "Cantiere", rooms: [] },
  { id: "cantina-di-invecchiamento-bibite-gassate", title: "Cantina Di Invecchiamento Bibite Gassate", rooms: [] },
  { id: "centro-di-collaudo-di-materassi-e-divani", title: "Centro Di Collaudo Di Materassi E Divani", rooms: [] },
  { id: "centro-estetico-x-manichini", title: "Centro Estetico X Manichini", rooms: [] },
  { id: "centro-raccolta-rifiuti-con-oggetti-impossibili", title: "Centro Raccolta Rifiuti Con Oggetti Impossibili", rooms: [] },
  { id: "clinica-per-la-riparazione-di-bambole", title: "Clinica Per La Riparazione Di Bambole inquietanti", rooms: [] },
  { id: "coffee-shop-marijuana", title: "Coffee Shop Marijuana", rooms: [] },
  { id: "deposito-bagagli-di-una-stazione-ferroviaria", title: "Deposito Bagagli Di Una Stazione Ferroviaria", rooms: [] },
  { id: "deposito-di-giostre-e-autoscontri-smontati", title: "Deposito Di Giostre E Autoscontri Smontati", rooms: [] },
  { id: "distributore-automatico-bambole-gonfiabili", title: "Distributore Automatico Bambole Gonfiabili", rooms: [] },
  { id: "fabbrica-buchi-di-ciambelle", title: "Fabbrica Buchi Di Ciambelle", rooms: [] },
  { id: "filatura-lanuggine-ombelico", title: "Filatura Lanuggine Ombelico", rooms: [] },
  { id: "galleria-d-arte-per-quadri-bianchi", title: "Galleria D'Arte Per Quadri Bianchi", rooms: [] },
  { id: "gelateria-in-antartide", title: "Gelateria In Antartide", rooms: [] },
  { id: "hotel-in-un-isola-deserta", title: "Hotel In Un'Isola Deserta", rooms: [] },
  { id: "laboratorio-di-dentiere", title: "Laboratorio Di Dentiere", rooms: [] },
  { id: "lavanderia-carta-igienica-usata", title: "Lavanderia Carta Igienica Usata", rooms: [] },
  { id: "museo-sex-toys-divertenti", title: "Museo Sex Toys Divertenti", rooms: [] },
  { id: "negozio-estintori-scarichi", title: "Negozio Estintori Scarichi", rooms: [] },
  { id: "outlet-natale-estivo", title: "Outlet Natale Estivo", rooms: [] },
  { id: "ristorante-sushi-sotto-il-mare", title: "Ristorante Sushi Sotto Il Mare", rooms: [] },
  { id: "serra-piante-carnivore", title: "Serra Piante Carnivore", rooms: [] },
  { id: "showroom-wc", title: "Showroom Wc", rooms: [] },
  SUPERMARKET,
  { id: "ufficio", title: "Ufficio", rooms: [] },
  { id: "vendita-noleggio-bare", title: "Vendita Noleggio Bare", rooms: [] },
  { id: "vivaio-piante-finte", title: "Vivaio Piante Finte", rooms: [] },
  { id: "officina-giostre-luna-park", title: "Officina Giostre Luna Park", rooms: [] },
  { id: "magazzino-di-magazzini", title: "Magazzino Di Magazzini", rooms: [] },
  { id: "distilleria-analcolici", title: "Distilleria Analcolici", rooms: [] },
  { id: "mercatino-auto-scassate", title: "Mercatino Auto Scassate", rooms: [] }
];

const roomFiles=["01-ingresso","02-verifica","03-laboratorio","04-scrittura","05-miniboss"];
export const WORLD_CATALOG: readonly WorldDefinition[]=[...ROADMAP,...FUTURE_WORLDS.filter(w=>!ROADMAP.some(r=>r.id===w.id)).map(w=>({id:w.id,title:w.title,rooms:[]}))].map(world=>{
  const future = futureWorld(world.id);
  if (future) return {...world, unassigned:true, rooms:future.rooms.map((name,i)=>room(name,roomFiles[i])), ...("extraRoom" in future ? {extraRoom:room(future.extraRoom.name,future.extraRoom.file)} : {})};
  const names=ALL_EXTRA_TOPICS.find(m=>m.worldId===world.id)?.rooms ?? (world.id==="centro-estetico-x-manichini"?["Ingresso","Inventario ricambi","Trattamenti","Banco ordini","Controllo spedizioni"]:world.id==="vivaio-piante-finte"?["Ingresso","Smistamento piante","Lavorazione","Controllo lotti","Collaudo"]:undefined);
  return names?{...world,rooms:names.map((name,i)=>room(name,roomFiles[i]))}:world;
});

// Existing lessons and saved games must remain playable while new art is produced.
// These two environments are temporary compatibility only, NOT part of the roadmap.
export const LEGACY_MISSION_WORLDS: readonly WorldDefinition[] = [
  { id: "glass-eyes", title: "Fabbrica di occhi di vetro", rooms: [
    room("Ingresso", "01-ingresso-v2"), room("Smistamento iridi", "02-smistamento"), room("Soffiatura del vetro", "03-soffiatura"), room("Lucidatura", "04-lucidatura"), room("Controllo qualità", "05-collaudo")
  ] },
  { id: "mannequins", title: "Magazzino di manichini difettosi", rooms: [
    room("Ingresso", "01-ingresso-v2"), room("Inventario pezzi", "02-inventario"), room("Riparazioni", "03-riparazioni"), room("Imballaggio", "04-imballaggio"), room("Controllo spedizioni", "05-spedizioni")
  ] }
];
export const hasWorldArt = (world: WorldDefinition) => world.rooms.length===5;
export const isWorldReady = (world: WorldDefinition) => hasWorldArt(world) && !world.unassigned;
export const PLAYABLE_WORLDS: readonly WorldDefinition[] = WORLD_CATALOG.filter(isWorldReady);

export const WORLD_STEPS = [
  { label: "Briefing", roomIndex: 0 },
  { label: "Lezione", roomIndex: 0 },
  { label: "Verifica", roomIndex: 1 },
  { label: "Laboratorio", roomIndex: 2 },
  { label: "Scrittura codice", roomIndex: 3 },
  { label: "Mini-Boss", roomIndex: 4 }
] as const;
export function worldRoomUrl(world: WorldDefinition, roomIndex: number, baseUrl: string) {
  const selected = world.rooms[roomIndex];
  return selected ? baseUrl + "assets/worlds/" + world.id + "/" + selected.file : null;
}


// Additional concept art is never a seventh learning step or part of progression.
export function worldExtraRoomUrl(world: WorldDefinition, baseUrl: string) {
  return world.extraRoom ? baseUrl + "assets/worlds/" + world.id + "/" + world.extraRoom.file : null;
}
