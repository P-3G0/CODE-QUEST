import { describe, expect, it } from "vitest";
import { CHARACTER_IDS } from "./characters";
import { CHARACTER_REACTIONS, reactionAt, sampleReaction, reactionFile, REACTION_ATLAS_COLUMNS } from "./characterReactions";
describe("dedicated acted hero animations",()=>{
 it("provides forty distinct reactions, each using its own four-frame atlas row",()=>{
  const names=new Set<string>();
  for(const id of CHARACTER_IDS) for(const outcome of ["win","loss"] as const){
   const pool=CHARACTER_REACTIONS[id][outcome];expect(pool).toHaveLength(5);
   expect(reactionFile(id,outcome)).toBe(id+"/reaction-"+outcome+".webp");
   for (let i=0;i<5;i++){const r=pool[i];names.add(r.name);expect(r.row).toBe(i);expect(new Set(r.steps.map(s=>s[0])).size).toBe(4);expect(r.duration).toBeGreaterThan(1700);expect(r.duration).toBeLessThan(3000);}
  }
  expect(names.size).toBe(40);
 });
 it("plays every row without repeats before restarting",()=>{
  for(const id of CHARACTER_IDS)for(const outcome of ["win","loss"] as const){
   expect(new Set(Array.from({length:5},(_,i)=>reactionAt(id,outcome,i).name)).size).toBe(5);
   expect(reactionAt(id,outcome,5)).toEqual(reactionAt(id,outcome,0));
  }
 });
 it("samples only the matching row and shows the final pose for reduced motion",()=>{
  for(const id of CHARACTER_IDS)for(const outcome of ["win","loss"] as const)for(const r of CHARACTER_REACTIONS[id][outcome]){
   const frames=new Set<number>();for(let t=0;t<r.duration;t+=20){const pose=sampleReaction(r,t);frames.add(pose.frame);expect(Math.floor(pose.frame/REACTION_ATLAS_COLUMNS)).toBe(r.row)}
   expect(frames.size).toBe(4);
   expect(sampleReaction(r,0,true)).toEqual(sampleReaction(r,500,true));expect(sampleReaction(r,500,true).dx).toBe(0);
  }
 });
});