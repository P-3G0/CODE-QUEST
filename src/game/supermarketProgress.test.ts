import { describe, expect, it } from "vitest";
import { canNavigateToScene, getSupermarketLevel, getUnlockedRouteIndex, restoreSceneIndex } from "./supermarketProgress";
const flags = ["briefingDone","lessonDone","exercisePassed","guidedLabDone","autonomousCodePassed"] as const;
const complete = { briefingDone:true, lessonDone:true, exercisePassed:true, guidedLabDone:true, autonomousCodePassed:true };
describe("six separate stages",()=>{
 it("unlocks only contiguous proven prerequisites",()=>{
   for (let i=0;i<5;i++) expect(getUnlockedRouteIndex({...complete,[flags[i]]:false})).toBe(i);
   expect(getUnlockedRouteIndex(complete)).toBe(5);
 });
 it("maps steps zero through five",()=>{expect([0,1,2,3,4,5].map(getSupermarketLevel)).toEqual([0,1,2,3,4,5]);expect(getSupermarketLevel(99)).toBe(5);expect(getSupermarketLevel(-10)).toBe(0)});
 it("only enters adjacent unlocked steps; permits return",()=>{
   for(let i=0;i<5;i++){expect(canNavigateToScene(i,i+1,i)).toBe(false);expect(canNavigateToScene(i,i+1,i+1)).toBe(true);expect(canNavigateToScene(i+1,i,i+1)).toBe(true)}
   expect(canNavigateToScene(0,2,5)).toBe(false);expect(canNavigateToScene(5,6,6)).toBe(false);
 });
 it("restores only a valid unlocked step",()=>{expect(restoreSceneIndex("5",5)).toBe(5);expect(restoreSceneIndex("4",2)).toBe(0);expect(restoreSceneIndex(null,3)).toBe(3);expect(restoreSceneIndex("invalid",4)).toBe(0)});
});
