import { describe, expect, it } from "vitest";
import { WORLD_CATALOG, PLAYABLE_WORLDS, LEGACY_MISSION_WORLDS, WORLD_STEPS, worldRoomUrl, isWorldReady } from "./worldCatalog";
describe("official world roadmap", () => {
  it("uses the exact 37 replacement titles in the approved order",()=>{
    expect(WORLD_CATALOG.map(world=>world.title)).toEqual([
  "Acconciatore Di Parrucche E Toupet",
  "Allevamento Di Lumache E Lombrichi",
  "Banca",
  "Barbiere X Pelati",
  "Base Militare",
  "Boutique Di Arredamento Sacro",
  "Cantiere",
  "Cantina Di Invecchiamento Bibite Gassate",
  "Centro Di Collaudo Di Materassi E Divani",
  "Centro Estetico X Manichini",
  "Centro Raccolta Rifiuti Con Oggetti Impossibili",
  "Clinica Per La Riparazione Di Bambole",
  "Coffee Shop Marijuana",
  "Deposito Bagagli Di Una Stazione Ferroviaria",
  "Deposito Di Giostre E Autoscontri Smontati",
  "Distributore Automatico Bambole Gonfiabili",
  "Fabbrica Buchi Di Ciambelle",
  "Filatura Lanuggine Ombelico",
  "Galleria D'Arte Per Quadri Bianchi",
  "Gelateria In Antartide",
  "Hotel In Un'Isola Deserta",
  "Laboratorio Di Dentiere",
  "Lavanderia Carta Igienica Usata",
  "Museo Sex Toys Divertenti",
  "Negozio Estintori Scarichi",
  "Outlet Natale Estivo",
  "Ristorante Sushi Sotto Il Mare",
  "Serra Piante Carnivore",
  "Showroom Wc",
  "Supermercato",
  "Ufficio",
  "Vendita Noleggio Bare",
  "Vivaio Piante Finte",
  "Officina Giostre Luna Park",
  "Magazzino Di Magazzini",
  "Distilleria Analcolici",
  "Mercatino Auto Scassate"
]);
    expect(new Set(WORLD_CATALOG.map(world=>world.id)).size).toBe(37);
    expect(WORLD_CATALOG.filter(isWorldReady).map(world=>world.id)).toEqual(["supermarket"]);
    expect(WORLD_CATALOG.filter(world=>!isWorldReady(world))).toHaveLength(36);
    expect(WORLD_CATALOG.some(world=>LEGACY_MISSION_WORLDS.some(legacy=>legacy.id===world.id))).toBe(false);
    for(const world of WORLD_CATALOG.filter(world=>!isWorldReady(world)))expect(worldRoomUrl(world,0,"/")).toBeNull();
  });
  it("keeps all three active missions with five connected rooms across six educational stops", () => {
    expect(WORLD_STEPS.map(step => step.roomIndex)).toEqual([0, 0, 1, 2, 3, 4]);
    expect(PLAYABLE_WORLDS.map(world=>world.id)).toEqual(["supermarket","glass-eyes","mannequins"]);
    for (const world of PLAYABLE_WORLDS) {
      expect(world.rooms).toHaveLength(5);
      expect(new Set(world.rooms.map(room => room.file)).size).toBe(5);
      expect(worldRoomUrl(world, 4, "/CODE-QUEST/")).toContain("/CODE-QUEST/assets/worlds/" + world.id + "/");
      expect(worldRoomUrl(world, 5, "/")).toBeNull();
    }
  });
});