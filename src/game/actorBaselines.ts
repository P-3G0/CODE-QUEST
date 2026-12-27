import type { CharacterId } from "./characters";
import type { EvolutionStage } from "./evolution";
import type { Reaction, ReactionOutcome } from "./characterReactions";

// Measured from the alpha channel of the existing 320px poses (opaque content
// threshold 96/255). Reaction atlases have different padding from walking art.
// Retain intentional acrobatic flight rather than pinning an aerial frame down.
export const HERO_BASELINES: Record<CharacterId, Record<ReactionOutcome, readonly number[]>> = {
  nerd:{win:[294,294,294,294,294,294,294,294,294,294,294,294,292,292,293,292,292,292,292,292],loss:[300,300,300,299,296,296,299,306,295,295,295,295,289,288,288,291,278,278,278,278]},
  secchiona:{win:[295,295,295,295,299,299,296,296,296,296,296,296,291,291,291,291,294,294,294,294],loss:[300,300,299,300,296,296,297,297,297,297,297,296,296,295,295,295,295,295,295,295]},
  impiegato:{win:[313,313,313,313,312,310,310,311,310,310,310,310,313,311,312,312,313,312,313,313],loss:[313,313,313,313,311,311,311,311,312,311,312,311,311,312,312,311,312,313,313,313]},
  hacker:{win:[300,299,299,299,298,298,298,298,295,295,295,295,281,272,201,283,289,237,287,285],loss:[300,300,300,299,300,300,301,301,298,298,298,297,292,295,293,295,297,297,297,297]},
};
export function heroBaseline(character: CharacterId, stage: EvolutionStage) {
  return character === "nerd" && stage === 1 ? 309 : 312;
}
export function reactionBaseline(character: CharacterId, outcome: ReactionOutcome, reaction: Reaction, frame: number) {
  const poses=HERO_BASELINES[character][outcome];
  if(reaction.travel === "flip" || reaction.travel === "kick") return Math.max(...poses.slice(reaction.row*4,reaction.row*4+4));
  return poses[frame] ?? 312;
}
