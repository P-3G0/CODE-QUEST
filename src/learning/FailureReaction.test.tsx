import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import FailureReaction from "./FailureReaction";
import { CHARACTER_REACTIONS, reactionAt } from "../game/characterReactions";
import type { CharacterId } from "../game/characters";

describe("failed assessment character",()=>{
  for(const character of Object.keys(CHARACTER_REACTIONS) as CharacterId[]){
    it("renders the "+character+" loss reaction and cycles the existing five poses",()=>{
      const html=renderToStaticMarkup(<FailureReaction character={character} count={2}/>);
      expect(html).toContain('aria-label="Animazione di sconfitta"');
      expect(html).toContain('data-reaction="loss"');
      expect(new Set(Array.from({length:5},(_,i)=>reactionAt(character,"loss",i).name)).size).toBe(5);
      expect(reactionAt(character,"loss",5)).toEqual(reactionAt(character,"loss",0));
    });
  }
});
