import {describe,it,expect} from "vitest";
import {FUTURE_WORLDS,futureEncounterFlip} from "./futureWorlds";
describe("encounter actors face their hero",()=>{
 it("mirrors every reserved/SQL presenter but not the existing Python art",()=>{
  for(const w of FUTURE_WORLDS)expect(futureEncounterFlip(w.id,"presenter")).toBe(true);
  expect(futureEncounterFlip("supermarket","presenter")).toBe(false);
 });
 it("keeps the Jurassic boss's idle and defeated poses already facing left",()=>{
  expect([0,1,2,3].map(frame=>futureEncounterFlip("jurassic-pork","boss",frame))).toEqual([false,true,true,false]);
  expect(futureEncounterFlip("museo-dei-fossili-non-del-tutto-morti","boss")).toBe(true);
 });
});
