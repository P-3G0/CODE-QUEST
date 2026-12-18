import { describe, expect, it } from "vitest";
import { CHARACTER_IDS } from "./characters";
import { CHARACTER_REACTIONS, REACTION_ICONS, reactionAt, sampleReaction } from "./characterReactions";
describe("character-specific arcade reactions",()=>{
  it("defines 40 uniquely named reactions, five wins and five losses for each protagonist",()=>{
    const names = new Set<string>();
    for (const id of CHARACTER_IDS) for(const outcome of ["win","loss"] as const){
      const reactions=CHARACTER_REACTIONS[id][outcome];
      expect(reactions).toHaveLength(5);
      expect(new Set(reactions.map(r=>r.motion)).size).toBe(5);
      expect(new Set(reactions.map(r=>r.effect)).size).toBe(5);
      for(const r of reactions){
        names.add(r.name);
        expect(r.duration).toBeGreaterThan(0);
        expect(REACTION_ICONS[r.icon].length).toBe(7);
        expect(REACTION_ICONS[r.icon].every(row=>row.length===7)).toBe(true);
      }
    }
    expect(names.size).toBe(40);
  });
  it("exhausts all animations before repeating and keeps win and loss pools separate",()=>{
    for(const id of CHARACTER_IDS) for(const outcome of ["win","loss"] as const){
      expect(new Set(Array.from({length:5},(_,i)=>reactionAt(id,outcome,i).name)).size).toBe(5);
      expect(reactionAt(id,outcome,5)).toEqual(reactionAt(id,outcome,0));
    }
  });
  it("returns to the baseline and respects reduced motion",()=>{
    const idle={frame:0,dx:0,dy:0,sx:1,sy:1,angle:0};
    for(const id of CHARACTER_IDS) for(const outcome of ["win","loss"] as const) for(const r of CHARACTER_REACTIONS[id][outcome]){
      expect(sampleReaction(r,0)).toEqual(idle);
      expect(sampleReaction(r,1)).toEqual(idle);
      expect(sampleReaction(r,.4,true)).toEqual(idle);
      expect(sampleReaction(r,.4)).not.toEqual(idle);
      for(let i=0;i<20;i++){const p=sampleReaction(r,i/20);expect(p.frame).toBeGreaterThanOrEqual(0);expect(p.frame).toBeLessThan(16);expect(p.sx).toBeGreaterThan(0);expect(p.sy).toBeGreaterThan(0);}
    }
  });
});
