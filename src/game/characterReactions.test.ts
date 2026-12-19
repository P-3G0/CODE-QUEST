import { describe, expect, it } from "vitest";
import { CHARACTER_IDS } from "./characters";
import { CHARACTER_REACTIONS, reactionAt, sampleReaction, reactionElapsed, reactionFile, REACTION_ATLAS_COLUMNS } from "./characterReactions";
describe("dedicated acted hero animations",()=>{
 it("provides forty distinct reactions, each using its own four-frame atlas row",()=>{
  const names=new Set<string>();
  for(const id of CHARACTER_IDS) for(const outcome of ["win","loss"] as const){
   const pool=CHARACTER_REACTIONS[id][outcome];expect(pool).toHaveLength(5);
   expect(reactionFile(id,outcome)).toBe(id+"/reaction-"+outcome+".webp");
   for (let i=0;i<5;i++){const r=pool[i];names.add(r.name);expect(r.row).toBe(i);expect(new Set(r.steps.map(s=>s[0])).size).toBe(4);expect(r.duration).toBeGreaterThanOrEqual(1700);expect(r.duration).toBeLessThanOrEqual(2000);expect(r.duration).toBeGreaterThan(r.baseDuration);expect(Math.min(...r.steps.map(s=>s[1]))).toBeGreaterThanOrEqual(130);expect(Math.max(...r.steps.map(s=>s[1]))).toBeLessThanOrEqual(310);}
  }
  expect(names.size).toBe(40);
 });
 it("uses elapsed real time, including slow or skipped rendering frames",()=>{
   expect(reactionElapsed(1000,1016)).toBe(16);
   expect(reactionElapsed(1000,1450)).toBe(450);
   expect(reactionElapsed(1000,990)).toBe(0);
   for(const id of CHARACTER_IDS)for(const outcome of ["win","loss"] as const)for(const r of CHARACTER_REACTIONS[id][outcome]){
    expect(reactionElapsed(1000,3000)).toBeGreaterThanOrEqual(r.duration);
    expect(reactionElapsed(1000,1150)).toBeLessThan(r.duration);
   }
 });
 it("matches the approved preview exactly and repeats action beats without slowing the poses",()=>{
  expect(CHARACTER_REACTIONS.nerd.win[0].steps).toEqual([[0,140],[1,185],[2,280],[1,145],[2,280],[1,145],[2,280],[1,145],[3,270]]);
  expect(CHARACTER_REACTIONS.nerd.win[0].duration).toBe(1870);
  expect(CHARACTER_REACTIONS.impiegato.loss[1].steps).toEqual([[0,140],[1,185],[2,260],[1,185],[2,260],[1,185],[2,260],[3,310]]);
  expect(CHARACTER_REACTIONS.impiegato.loss[1].duration).toBe(1785);
  const original = {
   gesture:[[0,140],[1,190],[2,240],[3,310]],
   sip:[[0,140],[1,185],[2,280],[1,145],[3,270]],
   dance:[[0,130],[1,130],[2,130],[1,130],[2,130],[1,130],[2,130],[3,280]],
   shock:[[0,140],[1,185],[2,260],[3,310]],
   acrobatics:[[0,150],[1,220],[2,220],[3,300]],
  } as const;
  for(const id of CHARACTER_IDS)for(const outcome of ["win","loss"] as const)for(const r of CHARACTER_REACTIONS[id][outcome]){
   const base=original[r.motion];
   expect(r.baseDuration).toBe(base.reduce((n,[,ms])=>n+ms,0));
   expect(r.steps[0]).toEqual(base[0]);
   expect(r.steps.at(-1)).toEqual(base.at(-1));
   for(const step of r.steps)expect(base.some(([frame,ms])=>step[0]===frame&&step[1]===ms)).toBe(true);
   expect(r.steps.length).toBeGreaterThan(base.length);
   if(r.motion==="acrobatics") {
    expect(r.steps).toEqual([...base,...base]);
    for(const beat of [0,r.baseDuration]){
     expect(sampleReaction(r,beat).dy).toBeCloseTo(0);
     expect(sampleReaction(r,beat+350).dy).toBeLessThan(-10);
    }
   }
  }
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
 it("keeps all four drawings visible even at ten frames per second with variable frame intervals",()=>{
  for(const id of CHARACTER_IDS)for(const outcome of ["win","loss"] as const)for(const r of CHARACTER_REACTIONS[id][outcome]){
   for(const initialOffset of [0,30,60,90]){
    const visible=new Set<number>();
    let tick=0;
    for(let ms=initialOffset;ms<r.duration;ms += [100,73,91,56][tick++%4]){
     visible.add(sampleReaction(r,ms).frame);
    }
    expect(visible.size).toBe(4);
   }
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
    expect(Math.abs(pose.dx-previous.dx)).toBeLessThan(18);
    expect(Math.abs(pose.dy-previous.dy)).toBeLessThan(20);
    expect(Math.abs(pose.angle-previous.angle)).toBeLessThan(4);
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