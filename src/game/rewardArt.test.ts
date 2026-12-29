import {describe,it,expect} from "vitest";
import {TROPHIES} from "./career";
import {SQL_MISSIONS} from "../learning/sqlCurriculum";
import {REWARD_ART_IDS,rewardArtPosition,REWARD_ART_COLUMNS,REWARD_ART_ROWS} from "./rewardArt";
describe("unique reward illustrations",()=>{
 it("covers every earned reward across the two available courses",()=>{
  const expected=[...Object.keys(TROPHIES).map(id=>"python:"+id),...SQL_MISSIONS.map(m=>"sql:"+m.id),"sql:certificate","sql:barone"];
  expect(REWARD_ART_IDS.length).toBe(expected.length);
  expect([...REWARD_ART_IDS].sort()).toEqual(expected.sort());
  expect(new Set(REWARD_ART_IDS.map(rewardArtPosition)).size).toBe(expected.length);
  expect(REWARD_ART_IDS.length).toBeLessThanOrEqual(REWARD_ART_COLUMNS*REWARD_ART_ROWS);
  expect(rewardArtPosition("not-yet-defined")).toBeNull();
 });
});
