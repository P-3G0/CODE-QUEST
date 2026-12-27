import {describe,expect,it} from "vitest";
import {NPC_ART_REVISIONS} from "./encounterArt";
import {MISSION_SCENARIOS,missionWorld} from "./missionContract";
import type {Topic} from "./conditions";
const preserved:Topic[]=["arithmetic","while-loops","json","inheritance","regex","environments","decorators","datetime","testing","http-api","modules","typing","async"];
const presenters:Topic[]=["json","regex","datetime","inheritance","testing","http-api","environments","decorators","typing","modules"];
describe("Dedicated 27 December encounters",()=>{
 it("has 62 unique role atlases and 31 distinct taunts, no shared fallback",()=>{
  const all=Object.values(MISSION_SCENARIOS);expect(all).toHaveLength(31);expect(Object.keys(NPC_ART_REVISIONS)).toHaveLength(31);
  expect(new Set(all.flatMap(s=>[s.presenter.atlas,s.miniBoss.atlas])).size).toBe(62);expect(new Set(all.map(s=>s.miniBoss.taunt)).size).toBe(31);
  for(const s of all){expect(s.miniBoss.taunt).toBeTruthy();expect(s.miniBoss.challengeFrame).toBe(2);expect(s.miniBoss.victoryFrame).toBe(3);}
 });
 it("keeps all 13 approved villain designs and replaces the other 18",()=>{
  for(const [t,s] of Object.entries(MISSION_SCENARIOS))expect(s.miniBoss.atlas).toBe(`npc/${t}/${preserved.includes(t as Topic)?'boss-v2':'boss-v3'}.webp`);
  expect(MISSION_SCENARIOS.decorators.miniBoss.frameBaselines?.[3]).toBe(296);
 });
 it("replaces only the ten marked/mismatched briefings, preserving the other presenters",()=>{
  for(const [t,s] of Object.entries(MISSION_SCENARIOS)){const expected=t==="variables"?"customer/lucia_sprite_atlas.png":t==="files"?"npc/files/presenter-v2.webp":t==="objects"?"npc/objects/boss.webp":`npc/${t}/${presenters.includes(t as Topic)?'presenter-v3':'presenter'}.webp`;expect(s.presenter.atlas).toBe(expected);}
 });
 it("keeps the canonical names",()=>{expect(missionWorld(MISSION_SCENARIOS.testing).title).toBe("Laboratorio Di Dentiere");expect(missionWorld(MISSION_SCENARIOS.variables).title).toBe("Supermercato");expect(missionWorld(MISSION_SCENARIOS.json).title).toBe("Clinica Per La Riparazione Di Bambole inquietanti");});
});
