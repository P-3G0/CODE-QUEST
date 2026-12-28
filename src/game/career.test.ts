import {describe,expect,it} from "vitest";
import {careerSnapshot,canEnterFactory,canFightLevelBoss,LEVEL_BOSS_XP,readLevelBoss,saveLevelBoss} from "./career";
import { ALL_EXTRA_TOPIC_IDS } from "../learning/pythonModules";
const no={bossDone:false,xp:0}, partial={bossDone:false,xp:65}, won={bossDone:true,xp:100};
describe("career progression",()=>{
 it("recognizes previously saved mission rewards without a separate migration",()=>{
  expect(careerSnapshot(won,no,no,false)).toMatchObject({xp:100,trophies:["variables"],level:1,bossUnlocked:false,factoryUnlocked:false});
  expect(careerSnapshot(won,partial,no,false).xp).toBe(165);
 });
 it("unlocks the next mission without the boss, and the final boss only after the whole course",()=>{
  expect(canFightLevelBoss(won,partial)).toBe(false);
  expect(canEnterFactory(won,won,false)).toBe(true);
  const all=Object.fromEntries(ALL_EXTRA_TOPIC_IDS.map(id=>[id,won]));
  expect(canFightLevelBoss(won,won,won,all,false)).toBe(false);
  expect(canFightLevelBoss(won,won,won,all,true)).toBe(true);
  expect(careerSnapshot(won,won,won,false,all,true,["intermediate","advanced","expert","general"]).bossUnlocked).toBe(true);
  expect(careerSnapshot(won,won,won,false,all,true,["intermediate","advanced","expert"]).bossUnlocked).toBe(false);
  expect(canEnterFactory(won,won,true)).toBe(true);
  expect(careerSnapshot(won,won,no,true)).toMatchObject({xp:200+LEVEL_BOSS_XP,level:2,trophies:["variables","conditions","supermarket"],factoryUnlocked:true});
 });
 it("awards each trophy only once and keeps saved later rewards after reset",()=>{
  expect(careerSnapshot(won,won,won,true).xp).toBe(300+LEVEL_BOSS_XP);
  const reset=careerSnapshot(no,won,won,true);
  expect(reset).toMatchObject({xp:200+LEVEL_BOSS_XP,factoryUnlocked:false,trophies:["conditions","supermarket","cycles"]});
  expect(careerSnapshot(won,won,won,true).trophies).toHaveLength(4);
 });
 it("stores boss wins separately by protagonist and idempotently",()=>{
  const values=new Map<string,string>();
  const original=globalThis.localStorage;
  Object.defineProperty(globalThis,"localStorage",{configurable:true,value:{getItem:(k:string)=>values.get(k)??null,setItem:(k:string,v:string)=>values.set(k,v)}});
  try{expect(readLevelBoss("impiegato")).toBe(false);expect(saveLevelBoss("impiegato")).toBe(true);
   expect(saveLevelBoss("impiegato")).toBe(true);expect(values.size).toBe(1);
   expect(readLevelBoss("impiegato")).toBe(true);expect(readLevelBoss("nerd")).toBe(false);
  }finally{Object.defineProperty(globalThis,"localStorage",{configurable:true,value:original});}
 });
});

