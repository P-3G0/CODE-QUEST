import { SUPERMARKET_LAYOUT, SUPERMARKET_WORLD } from "./SupermarketEnvironment";
import { WORLD_STEPS } from "./worldCatalog";

type Five = readonly [number, number, number, number, number];
// Normalized ground contact, individually calibrated against each existing room's
// foreground. Values are in the order of the five background files, NOT six steps.
// A raised platform's front face is not walkable. Do not anchor below its top edge.
export const ROOM_FLOORS: Readonly<Record<string, Five>> = {
  "acconciatore-di-parrucche-e-toupet": [.92,.92,.92,.92,.92],
  "allevamento-di-lumache-e-lombrichi": [.92,.93,.93,.93,.93],
  banca: [.91,.90,.91,.91,.91],
  "barbiere-x-pelati": [.95,.95,.965,.95,.95],
  "boutique-di-arredamento-sacro": [.90,.90,.91,.91,.91],
  cantiere: [.94,.95,.95,.95,.94],
  "cantina-di-invecchiamento-bibite-gassate": [.85,.85,.85,.85,.85],
  "centro-di-collaudo-di-materassi-e-divani": [.93,.94,.94,.94,.94],
  "centro-estetico-x-manichini": [.94,.95,.95,.95,.94],
  "centro-raccolta-rifiuti-con-oggetti-impossibili": [.87,.86,.87,.87,.87],
  "clinica-per-la-riparazione-di-bambole": [.96,.96,.96,.96,.96],
  "deposito-bagagli-di-una-stazione-ferroviaria": [.93,.93,.93,.93,.93],
  "deposito-di-giostre-e-autoscontri-smontati": [.90,.90,.91,.91,.91],
  "fabbrica-buchi-di-ciambelle": [.90,.90,.90,.90,.90],
  "filatura-lanuggine-ombelico": [.90,.90,.90,.90,.90],
  "galleria-d-arte-per-quadri-bianchi": [.88,.88,.88,.88,.88],
  "gelateria-in-antartide": [.90,.90,.90,.90,.90],
  "hotel-in-un-isola-deserta": [.92,.93,.93,.94,.93],
  "laboratorio-di-dentiere": [.95,.95,.96,.98,.98],
  "negozio-estintori-scarichi": [.89,.89,.89,.89,.89],
  "outlet-natale-estivo": [.90,.90,.90,.90,.90],
  "ristorante-sushi-sotto-il-mare": [.90,.90,.90,.90,.90],
  "serra-piante-carnivore": [.93,.93,.93,.93,.93],
  "showroom-wc": [.94,.95,.95,.95,.95],
  supermarket: [.852,.852,.852,.852,.852],
  ufficio: [.92,.92,.92,.92,.92],
  "vivaio-piante-finte": [.93,.93,.93,.93,.93],
  "officina-giostre-luna-park": [.93,.93,.93,.93,.93],
  "magazzino-di-magazzini": [.93,.93,.93,.93,.93],
  "distilleria-analcolici": [.855,.855,.855,.855,.855],
  "mercatino-auto-scassate": [.93,.93,.93,.96,.96],
};
// Reserved-world preview anchors estimated from the approved room art.
// Keep separate from playable rooms; fine-tune when a real mission is assigned.
export const FUTURE_ROOM_FLOORS: Readonly<Record<string, Five>> = {
  "museo-dei-fossili-non-del-tutto-morti": [0.94,0.96,0.95,0.94,0.94],
  "zoo-degli-umani-gestito-da-animali": [0.95,0.96,0.96,0.97,0.96],
  "set-cinematografico": [0.95,0.96,0.95,0.96,0.96],
  "far-west": [0.96,0.97,0.96,0.97,0.97],
  "macelleria-vegetariana": [0.975,0.975,0.98,0.98,0.93],
  "boutique-cuccioli-pericolosi": [0.95,0.95,0.95,0.95,0.96],
  "jurassic-pork": [0.95,0.93,0.95,0.95,0.95],
  "b-squad": [0.97,0.97,0.97,0.97,0.95],
  "andata-nel-passato": [0.95,0.96,0.95,0.95,0.93],
  "medio-dario": [0.916,0.92,0.919,0.921,0.919],
  "base-militare": [0.95,0.95,0.95,0.95,0.95],
  "coffee-shop-marijuana": [0.97,0.97,0.98,0.97,0.97],
  "distributore-automatico-bambole-gonfiabili": [0.94,0.96,0.96,0.94,0.95],
  "lavanderia-carta-igienica-usata": [0.95,0.95,0.95,0.95,0.94],
  "museo-sex-toys-divertenti": [0.95,0.96,0.96,0.96,0.94],
  "vendita-noleggio-bare": [0.96,0.96,0.96,0.96,0.95],
};
// Clearer left/right positions when the foreground contains furniture or large props.
// Unspecified steps retain the approved horizontal staging and character scale.
const ROOM_X: Readonly<Record<string, Partial<Record<number, readonly [number,number]>>>> = {
  "barbiere-x-pelati": {0:[.31,.69],4:[.21,.78]},
  "boutique-di-arredamento-sacro": {0:[.26,.74]},
  "centro-di-collaudo-di-materassi-e-divani": {0:[.31,.76],4:[.18,.79]},
  "hotel-in-un-isola-deserta": {0:[.24,.76]},
  "laboratorio-di-dentiere": {0:[.28,.82],3:[.19,.80],4:[.19,.78]},
  "mercatino-auto-scassate": {4:[.31,.84]},
  "showroom-wc": {4:[.24,.78]},
  "supermarket": {4:[.20,.78]},
};
export function roomPlacement(worldId: string, step: number) {
  const roomIndex = WORLD_STEPS[step]?.roomIndex ?? 0;
  const floors = ROOM_FLOORS[worldId] ?? FUTURE_ROOM_FLOORS[worldId];
  const floor = floors?.[roomIndex] ?? SUPERMARKET_LAYOUT.floorY;
  const [hero, target] = ROOM_X[worldId]?.[roomIndex] ?? [SUPERMARKET_LAYOUT.playerX,SUPERMARKET_LAYOUT.targetX];
  const {width,height}=SUPERMARKET_WORLD;
  return {x: hero*width, targetX: target*width, floorY: floor*height};
}

