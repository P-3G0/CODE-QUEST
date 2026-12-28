import { TOPIC_ORDER, ALL_TOPIC_ORDER } from "./pythonModules";
import { describe, expect, it } from "vitest";
import { MISSION_SCENARIOS, MISSION_REQUIREMENTS, validateMissionScenario, missionBackground } from "./missionContract";
import { TOPIC_NAMES } from "./conditions";
import { FUTURE_WORLDS } from "../game/futureWorlds";
import { SUPERMARKET_ROUTE } from "../game/SupermarketEnvironment";

describe("mandatory mission scenario", () => {
  it("requires a scenario with problem, five rooms, presenter and mini-boss for every playable topic", () => {
    expect(Object.keys(MISSION_SCENARIOS).sort()).toEqual(Object.keys(TOPIC_NAMES).sort());
    expect(new Set(TOPIC_ORDER.flatMap(topic=>[MISSION_SCENARIOS[topic].presenter.atlas,MISSION_SCENARIOS[topic].miniBoss.atlas])).size).toBe(30);
    expect(ALL_TOPIC_ORDER).toHaveLength(31);
    for (const scenario of Object.values(MISSION_SCENARIOS)) {
      expect(validateMissionScenario(scenario)).toBe(true);
      expect(validateMissionScenario({...scenario, worldId:"missing"})).toBe(false);
      expect(validateMissionScenario({...scenario, problem:""})).toBe(false);
      expect(validateMissionScenario({...scenario, miniBoss:{...scenario.miniBoss, challenge:""}})).toBe(false);
    }
  });
  it("enforces the six stages, 90% verification and separate code validation", () => {
    expect(MISSION_REQUIREMENTS.steps.map(s => s.roomIndex)).toEqual([0,0,1,2,3,4]);
    expect(MISSION_REQUIREMENTS.quizLength).toBe(20);
    expect(MISSION_REQUIREMENTS.quizPass).toBe(18);
    expect(MISSION_REQUIREMENTS.manualAdvanceAfterExecution).toBe(true);
    expect(MISSION_REQUIREMENTS.miniBossAfterAutonomousPass).toBe(true);
    expect(MISSION_REQUIREMENTS.distinctLevelBoss).toBe(true);
  });
  it("keeps the existing supermarket backgrounds and supports a different five-room world", () => {
    expect(SUPERMARKET_ROUTE.map((_stop, index) => missionBackground(MISSION_SCENARIOS.variables,index,"/")))
      .toEqual(SUPERMARKET_ROUTE.map(stop => "/assets/worlds/supermarket/" + stop.backgroundFile));
    expect(new Set(Object.values(MISSION_SCENARIOS).map(s=>s.worldId)).size).toBe(Object.keys(MISSION_SCENARIOS).length);
    expect(missionBackground(MISSION_SCENARIOS.conditions,0,"/")).toBe("/assets/worlds/centro-estetico-x-manichini/01-ingresso.webp");
    expect(missionBackground(MISSION_SCENARIOS.conditions,5,"/")).toBe("/assets/worlds/centro-estetico-x-manichini/05-miniboss.webp");
    const another = MISSION_SCENARIOS.cycles;
    expect(missionBackground(another,0,"/")).toBe("/assets/worlds/vivaio-piante-finte/01-ingresso.webp");
    expect(missionBackground(another,5,"/")).toBe("/assets/worlds/vivaio-piante-finte/05-miniboss.webp");
  });
});

// Names and roles verified against the actual sprite atlas, not inferred from filenames.
// A future art replacement must recheck the character label and dialogue together.
it("preserves the reviewed sprite-to-name pairings", () => {
  expect(MISSION_SCENARIOS.cycles.presenter).toMatchObject({name:"Oreste · Vivaista",atlas:"npc/cycles/presenter.webp"});
  expect(MISSION_SCENARIOS.io.presenter).toMatchObject({name:"Marco · Addetto allo sportello",atlas:"npc/io/presenter.webp"});
  expect(MISSION_SCENARIOS.lists.presenter).toMatchObject({name:"Ivo · Addetto al deposito",atlas:"npc/lists/presenter.webp"});
  expect(MISSION_SCENARIOS["http-api"].presenter).toMatchObject({name:"Noelia · Responsabile e-commerce",atlas:"npc/http-api/presenter-v3.webp"});
  expect(MISSION_SCENARIOS.conditions.miniBoss).toMatchObject({name:"La Supervisora senza testa",atlas:"npc/conditions/boss-v3.webp"});
  expect(MISSION_SCENARIOS.json.miniBoss).toMatchObject({name:"Dottoressa Porcellana",atlas:"npc/json/boss-v2.webp"});
  expect(MISSION_SCENARIOS.json.miniBoss.taunt).toContain("Dottoressa Porcellana");
  expect(FUTURE_WORLDS.find(w=>w.id==="coffee-shop-marijuana")?.presenter).toMatchObject({name:"Mauro · Cliente in tilt",atlas:"npc/coffee-shop-marijuana/presenter-v4.webp"});
});
