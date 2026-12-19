import { describe, expect, it } from "vitest";
import { CHARACTER_IDS } from "./characters";
import { CHARACTER_REACTIONS, reactionAt, sampleReaction, reactionFile, REACTION_ATLAS_COLUMNS } from "./characterReactions";
describe("dedicated acted hero animations",()=>{
 it("provides forty distinct reactions, each using its own four-frame atlas row",()=>{
  const names=new Set<string>();
  for(const id of CHARACTER_IDS) for(const outcome of ["win","loss"] as const){
   const pool=CHARACTER_REACTIONS[id][outcome];expect(pool).toHaveLength(5);
   expect(reactionFile(id,outcome)).toBe(id+"/reaction-"+outcome+".webp");
   for (let i=0;i<5;i++){const r=pool[i];names.add(r.name);expect(r.row).toBe(i);expect(new Set(r.steps.map(s=>s[0])).size).toBe(4);expect(r.duration).toBeGreaterThanOrEqual(650);expect(r.duration).toBeLessThanOrEqual(1100);expect(Math.max(...r.steps.map(s=>s[1]))).toBeLessThanOrEqual(330);}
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
 it("interpolates continuous bounded movement between drawings and settles back to the same anchor",()=>{
  for(const id of CHARACTER_IDS)for(const outcome of ["win","loss"] as const)for(const r of CHARACTER_REACTIONS[id][outcome]){
   const neutral={dx:0,dy:0,sx:1,sy:1,angle:0};
   const {frame: _a,...start}=sampleReaction(r,0);
   const {frame: _b,...finish}=sampleReaction(r,r.duration);
   for(const k of Object.keys(neutral) as (keyof typeof neutral)[]){
    expect(start[k]).toBeCloseTo(neutral[k],6);
    expect(finish[k]).toBeCloseTo(neutral[k],6);
   }
   let previous=sampleReaction(r,0);
   let moved=false;
   for(let ms=16;ms<r.duration;ms+=16){
    const pose=sampleReaction(r,ms);
    expect(Math.abs(pose.dx-previous.dx)).toBeLessThan(12);
    expect(Math.abs(pose.dy-previous.dy)).toBeLessThan(15);
    expect(Math.abs(pose.angle-previous.angle)).toBeLessThan(2);
    expect(pose.sx).toBeGreaterThan(.94);
    expect(pose.sy).toBeGreaterThan(.94);
    if(pose.frame===previous.frame && (pose.dx!==previous.dx || pose.dy!==previous.dy || pose.angle!==previous.angle || pose.sy!==previous.sy)) moved=true;
    previous=pose;
   }
   expect(moved).toBe(true);
   const {frame: _c,...reduced}=sampleReaction(r,250,true);
   expect(reduced).toEqual(neutral);
  }
 });
});