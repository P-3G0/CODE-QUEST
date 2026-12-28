import { describe, expect, it } from "vitest";
import { WORLD_CATALOG, PLAYABLE_WORLDS, LEGACY_MISSION_WORLDS, WORLD_STEPS, worldRoomUrl, worldExtraRoomUrl, isWorldReady, hasWorldArt } from "./worldCatalog";
import { FUTURE_WORLDS } from "./futureWorlds";
import { MISSION_SCENARIOS } from "../learning/missionContract";
describe("official world roadmap", () => {
  it("preserves the approved 37 titles and appends the ten new ones",()=>{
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
  "Clinica Per La Riparazione Di Bambole inquietanti",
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
  "Mercatino Auto Scassate",
  "Museo Dei Fossili Non Del Tutto Morti",
  "Zoo Degli Umani Gestito Da Animali",
  "Set Cinematografico",
  "Far West",
  "Macelleria Vegetariana",
  "Boutique Cuccioli Pericolosi",
  "Jurassic PORK",
  "B-SQUAD",
  "Andata Nel Passato",
  "Medio-Dario"
]);
    expect(new Set(WORLD_CATALOG.map(world=>world.id)).size).toBe(47);
    expect(WORLD_CATALOG.filter(isWorldReady)).toHaveLength(31);
    expect(WORLD_CATALOG.filter(world=>!isWorldReady(world))).toHaveLength(16);
    expect(WORLD_CATALOG.some(world=>LEGACY_MISSION_WORLDS.some(legacy=>legacy.id===world.id))).toBe(false);
    expect(WORLD_CATALOG.filter(hasWorldArt)).toHaveLength(47);
    const activeActors=Object.values(MISSION_SCENARIOS).flatMap(s=>[s.presenter.atlas,s.miniBoss.atlas]);
    const actors=FUTURE_WORLDS.flatMap(w=>[w.presenter.atlas,w.miniBoss.atlas]);
    expect(new Set([...activeActors,...actors]).size).toBe(94);
    expect(FUTURE_WORLDS).toHaveLength(16);
    for(const world of WORLD_CATALOG.filter(world=>!isWorldReady(world))){
      expect(world.unassigned).toBe(true);
      expect(world.rooms).toHaveLength(5);
      expect(worldRoomUrl(world,0,"/")).not.toBeNull();
      expect(Object.values(MISSION_SCENARIOS).some(m=>m.worldId===world.id)).toBe(false);
    }
  });
  it("integrates the approved revision without assigning new missions",()=>{
    const revised=FUTURE_WORLDS.flatMap(w=>[w.presenter.atlas,w.miniBoss.atlas]).filter(a=>a.endsWith("-v4.webp"));
    expect(revised).toHaveLength(13);
    expect(new Set(revised).size).toBe(13);
    const electric=WORLD_CATALOG.find(w=>w.id==="medio-dario")!;
    expect(electric.rooms.map(r=>r.name)).toEqual(["Ingresso centrale","Galleria dei tubi","Officina elettrica","Sala dei quadri","Arena di Medio Dario"]);
    expect(worldExtraRoomUrl(electric,"/CODE-QUEST/")).toBe("/CODE-QUEST/assets/worlds/medio-dario/06-magazzino-cavi.webp");
    expect(WORLD_CATALOG.filter(w=>worldExtraRoomUrl(w,"/")!==null)).toHaveLength(1);
    expect(isWorldReady(electric)).toBe(false);
    expect(worldRoomUrl(electric,5,"/")).toBeNull();
  });
  it("keeps all thirty-one active missions with five connected rooms across six educational stops", () => {
    expect(WORLD_STEPS.map(step => step.roomIndex)).toEqual([0, 0, 1, 2, 3, 4]);
    expect(PLAYABLE_WORLDS).toHaveLength(31);
    for (const world of PLAYABLE_WORLDS) {
      expect(world.rooms).toHaveLength(5);
      expect(new Set(world.rooms.map(room => room.file)).size).toBe(5);
      expect(worldRoomUrl(world, 4, "/CODE-QUEST/")).toContain("/CODE-QUEST/assets/worlds/" + world.id + "/");
      expect(worldRoomUrl(world, 5, "/")).toBeNull();
    }
  });
});
