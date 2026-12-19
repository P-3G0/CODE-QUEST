import type { CharacterId } from "./characters";

export type ReactionOutcome = "win" | "loss";
export const REACTION_FRAME_SIZE = 320;
export const REACTION_ATLAS_ROWS = 5;
export const REACTION_ATLAS_COLUMNS = 4;
export type Reaction = { name: string; row: number; steps: readonly (readonly [number, number])[]; duration: number; travel?: "moonwalk" | "flip" | "kick" };
type Step = readonly [number, number];
const sequential: readonly Step[] = [[0,350],[1,420],[2,650],[3,850]];
const drink: readonly Step[] = [[0,230],[1,350],[2,760],[3,750]];
const rhythm: readonly Step[] = [[0,240],[1,260],[2,260],[3,260],[1,260],[2,260],[3,520]];
const dramatic: readonly Step[] = [[0,300],[1,400],[2,500],[3,1050]];
const acrobatic: readonly Step[] = [[0,350],[1,290],[2,290],[3,900]];
const sequence = (name:string, row:number, steps:readonly Step[], travel?:Reaction["travel"]):Reaction => ({name,row,steps,duration:steps.reduce((n,[,ms])=>n+ms,0),travel});
export const CHARACTER_REACTIONS: Record<CharacterId, Record<ReactionOutcome, readonly Reaction[]>> = {
  nerd: {
    win: [
      sequence("Cola turbo", 0, drink),
      sequence("Patatine da campione", 1, drink),
      sequence("Hamburger della vittoria", 2, drink),
      sequence("Sculettamento epico", 3, rhythm),
      sequence("Moonwalk", 4, rhythm, "moonwalk"),
    ],
    loss: [
      sequence("Lattina accartocciata", 0, dramatic),
      sequence("Patatine rovesciate", 1, dramatic),
      sequence("Panico gamer", 2, dramatic),
      sequence("Cuffie a terra", 3, dramatic),
      sequence("Game over mentale", 4, dramatic),
    ],
  },
  secchiona: {
    win: [
      sequence("Bacio al libro", 0, sequential),
      sequence("Dieci e lode", 1, sequential),
      sequence("Piroetta dei libri", 2, sequential),
      sequence("Occhiali da genio", 3, sequential),
      sequence("Microfono matita", 4, rhythm),
    ],
    loss: [
      sequence("Appunti in panico", 0, dramatic),
      sequence("Compito strappato", 1, dramatic),
      sequence("Voto imperfetto", 2, dramatic),
      sequence("Facepalm", 3, dramatic),
      sequence("Mercato delle figuracce", 4, dramatic),
    ],
  },
  impiegato: {
    win: [
      sequence("Pausa caffè", 0, drink),
      sequence("Cravatta volante", 1, sequential),
      sequence("Pratica approvata", 2, sequential),
      sequence("Danza sulla sedia", 3, rhythm),
      sequence("Bonus produzione", 4, sequential),
    ],
    loss: [
      sequence("Caffè sputato", 0, dramatic),
      sequence("Capelli in crisi", 1, dramatic),
      sequence("Stampante in sciopero", 2, dramatic),
      sequence("Pratica cestinata", 3, dramatic),
      sequence("Collasso in ufficio", 4, dramatic),
    ],
  },
  hacker: {
    win: [
      sequence("Laptop volante", 0, sequential),
      sequence("Balletto techno", 1, rhythm),
      sequence("Occhiali da sole", 2, sequential),
      sequence("Salto mortale", 3, acrobatic, "flip"),
      sequence("Inchino ninja", 4, acrobatic, "kick"),
    ],
    loss: [
      sequence("Tastiera sotto attacco", 0, dramatic),
      sequence("Cavo staccato", 1, dramatic),
      sequence("Cappuccio della vergogna", 2, dramatic),
      sequence("Cortocircuito", 3, dramatic),
      sequence("Laptop fumante", 4, dramatic),
    ],
  },
};
export function reactionAt(character: CharacterId, outcome: ReactionOutcome, count: number): Reaction {
  const pool = CHARACTER_REACTIONS[character][outcome];
  return pool[((count % pool.length) + pool.length) % pool.length];
}
export const reactionTexture = (outcome: ReactionOutcome) => "hero-act-" + outcome;
export const reactionFile = (character: CharacterId, outcome: ReactionOutcome) => character + "/reaction-" + outcome + ".webp";
// All movement uses dedicated artwork. Only the moonwalk/acrobatics translate the drawn pose.
export function sampleReaction(reaction: Reaction, elapsed: number, reducedMotion = false) {
  const t = Math.max(0, Math.min(1, elapsed / reaction.duration));
  let local = reaction.steps[reaction.steps.length-1][0];
  if (!reducedMotion) {
    let ms = Math.max(0, elapsed);
    for(const [frame, length] of reaction.steps) { local=frame; if(ms<length) break; ms-=length; }
  }
  let dx=0,dy=0;
  if (!reducedMotion) {
    if(reaction.travel==="moonwalk") dx = -83*Math.sin(Math.PI*t);
    if(reaction.travel==="flip") dy = -80*Math.sin(Math.PI*t)*Math.sin(Math.PI*t);
    if(reaction.travel==="kick" && local===1) dy=-40;
  }
  return {frame: reaction.row*REACTION_ATLAS_COLUMNS+local, dx, dy};
}
