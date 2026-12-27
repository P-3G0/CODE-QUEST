import {describe,expect,it} from "vitest";
import {NPC_ART_REVISIONS} from "./encounterArt";
import {MISSION_SCENARIOS,missionWorld} from "./missionContract";
import {ADVANCED_TOPIC_IDS} from "./advancedModules";
import {EXTRA_TOPIC_IDS} from "./pythonModules";
import type {Topic} from "./conditions";

describe("Christian's 27 December encounter review",()=>{
  const unchanged:Topic[]=["variables","conditions","cycles","io","strings","lists","collections","functions","exceptions","project"];
  const bothProposed:Topic[]=["comprehensions","oop-advanced","iterators","functional","logging","sqlite"];
  const correctedBosses:Topic[]=["arithmetic","while-loops","json","inheritance","regex","environments","decorators","datetime","testing","http-api","modules","typing"];
  const source=(topic:Topic)=>ADVANCED_TOPIC_IDS.includes(topic as typeof ADVANCED_TOPIC_IDS[number])?EXTRA_TOPIC_IDS[ADVANCED_TOPIC_IDS.indexOf(topic as typeof ADVANCED_TOPIC_IDS[number])%EXTRA_TOPIC_IDS.length]:topic;
  it("preserves every role marked Mantenere attuale",()=>{
    for(const t of unchanged){expect(NPC_ART_REVISIONS[t]).toBeUndefined();const m=MISSION_SCENARIOS[t];expect(m.presenter.atlas).toBe(t==="variables"?"customer/lucia_sprite_atlas.png":`npc/${t}/presenter.webp`);expect(m.miniBoss.atlas).toBe(t==="variables"?"director/director_sprite_atlas.png":`npc/${t}/boss.webp`);}
  });
  it("imports only selected pairs, with the sushi chef's revised headband",()=>{
    for(const t of bothProposed){expect(MISSION_SCENARIOS[t].presenter.atlas).toBe(`npc/${t}/presenter.webp`);expect(MISSION_SCENARIOS[t].miniBoss.atlas).toBe(`npc/${t}/boss.webp`);}
    expect(MISSION_SCENARIOS.decorators.miniBoss.frameBaselines?.[3]).toBe(296);
    expect(MISSION_SCENARIOS.async.presenter.atlas).toBe("npc/async/presenter.webp");expect(MISSION_SCENARIOS.async.miniBoss.atlas).toBe("npc/async/boss-v2.webp");
  });
  it("corrects the designated bosses without replacing their briefing sprites",()=>{
    for(const t of correctedBosses){const s=MISSION_SCENARIOS[t];expect(s.presenter.atlas).toBe(`npc/${source(t)}/presenter.webp`);expect(s.miniBoss.atlas).toBe(`npc/${t}/boss-v2.webp`);expect(s.miniBoss.taunt).toBeTruthy();expect(s.miniBoss.baseline).toBe(312);expect(s.miniBoss.challengeFrame).toBe(2);expect(s.miniBoss.victoryFrame).toBe(3);}
  });
  it("revises only the warehouse briefing and swaps the car-market roles",()=>{
    expect(MISSION_SCENARIOS.files.presenter.atlas).toBe("npc/files/presenter-v2.webp");expect(MISSION_SCENARIOS.files.miniBoss.atlas).toBe("npc/files/boss.webp");expect(MISSION_SCENARIOS.objects.presenter.atlas).toBe("npc/objects/boss.webp");expect(MISSION_SCENARIOS.objects.miniBoss.atlas).toBe("npc/objects/presenter.webp");
  });
  it("has an exact canonical world title and all 31 review decisions",()=>{
    expect(Object.keys(NPC_ART_REVISIONS)).toHaveLength(21);expect(unchanged.length+Object.keys(NPC_ART_REVISIONS).length).toBe(31);expect(missionWorld(MISSION_SCENARIOS.testing).title).toBe("Laboratorio Di Dentiere");expect(missionWorld(MISSION_SCENARIOS.variables).title).toBe("Supermercato");expect(missionWorld(MISSION_SCENARIOS.json).title).toBe("Clinica Per La Riparazione Di Bambole inquietanti");
  });
});
