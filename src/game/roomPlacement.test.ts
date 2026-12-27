import {describe,expect,it} from "vitest";
import {PLAYABLE_WORLDS} from "./worldCatalog";
import {ROOM_FLOORS,roomPlacement} from "./roomPlacement";
import {getRoomTravel,SUPERMARKET_WORLD} from "./SupermarketEnvironment";
import {bossPose,BOSS_CHALLENGE_MS} from "./bossPose";
import {CHARACTER_REACTIONS} from "./characterReactions";
import {heroBaseline,reactionBaseline} from "./actorBaselines";
import {CHARACTER_IDS} from "./characters";

describe("foreground anchors",()=>{
  it("calibrates every playable room, with the briefing and lesson sharing a floor",()=>{
    expect(Object.keys(ROOM_FLOORS).sort()).toEqual(PLAYABLE_WORLDS.map(w=>w.id).sort());
    const {width,height}=SUPERMARKET_WORLD;
    for(const world of PLAYABLE_WORLDS){
      expect(ROOM_FLOORS[world.id]).toHaveLength(5);
      expect(roomPlacement(world.id,0)).toEqual(roomPlacement(world.id,1));
      for(let step=0;step<6;step++){
        const p=roomPlacement(world.id,step);
        expect(p.floorY).toBeGreaterThan(height*.81);
        expect(p.floorY).toBeLessThan(height);
        expect(p.x).toBeLessThan(width*.5);
        expect(p.targetX).toBeGreaterThan(width*.5);
        if(step<5){const next=roomPlacement(world.id,step+1);expect(getRoomTravel(1,p.x,next.x).anchor).toBe(next.x);expect(getRoomTravel(-1,next.x,p.x).anchor).toBe(p.x);}
      }
    }
    expect(roomPlacement("laboratorio-di-dentiere",0).floorY).toBeGreaterThan(roomPlacement("supermarket",0).floorY);
  });
  it("uses measured foot pivots on reaction frames and preserves aerial poses",()=>{
    for(const hero of CHARACTER_IDS){
      expect(heroBaseline(hero,1)).toBeGreaterThanOrEqual(309);
      for(const outcome of ["win","loss"] as const)for(const reaction of CHARACTER_REACTIONS[hero][outcome]){
        const baselines=[0,1,2,3].map(frame=>reactionBaseline(hero,outcome,reaction,reaction.row*4+frame));
        expect(baselines.every(y=>y>0&&y<320)).toBe(true);
        if(reaction.travel==="flip"||reaction.travel==="kick")expect(new Set(baselines).size).toBe(1);
      }
    }
    const nerd=CHARACTER_REACTIONS.nerd.win[0];
    expect(reactionBaseline("nerd","win",nerd,0)).toBe(294);
  });
});
describe("mini-boss pose",()=>{
  it("does not run an idle animation, and holds a challenge only for a bounded duration",()=>{
    expect(bossPose(false,0,200,2,3)).toBe(0);
    expect(bossPose(false,200+BOSS_CHALLENGE_MS,200,2,3)).toBe(2);
    expect(bossPose(false,200+BOSS_CHALLENGE_MS,200+BOSS_CHALLENGE_MS,2,3)).toBe(0);
    expect(bossPose(false,200+BOSS_CHALLENGE_MS,99_000,2,3)).toBe(0);
    expect(bossPose(true,200+BOSS_CHALLENGE_MS,200,2,3)).toBe(3);
    expect(bossPose(true,0,99_000,2,3)).toBe(3);
  });
});
