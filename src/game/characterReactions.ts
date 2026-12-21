import type { CharacterId } from "./characters";

export type ReactionOutcome = "win" | "loss";
export const REACTION_FRAME_SIZE = 320;
export const REACTION_ATLAS_ROWS = 5;
export const REACTION_ATLAS_COLUMNS = 4;
export type Reaction = { name: string; row: number; steps: readonly (readonly [number, number])[]; duration: number; baseDuration: number; motion: "gesture" | "sip" | "dance" | "shock" | "acrobatics"; travel?: "moonwalk" | "flip" | "kick" };
type Step = readonly [number, number];
// Approved pose cadence: 130–310 ms per drawing. Extend the choreography by
// repeating its distinctive action, not by stretching any individual pose.
const sequential: readonly Step[] = [[0,140],[1,190],[2,240],[3,310]];
const drink: readonly Step[] = [[0,140],[1,185],[2,280],[1,145],[3,270]];
const rhythm: readonly Step[] = [[0,130],[1,130],[2,130],[1,130],[2,130],[1,130],[2,130],[3,280]];
const dramatic: readonly Step[] = [[0,140],[1,185],[2,260],[3,310]];
const acrobatic: readonly Step[] = [[0,150],[1,220],[2,220],[3,300]];
// Monotonic wall clock: Phaser's smoothed/clamped delta must not stretch reactions.
export const reactionElapsed = (startedAt: number, now: number) => Math.max(0, now - startedAt);
const totalDuration = (steps: readonly Step[]) => steps.reduce((n,[,ms])=>n+ms,0);
const beforeFinal = (base: readonly Step[], beat: readonly Step[], repeats: number): readonly Step[] =>
  [...base.slice(0,-1), ...Array.from({ length: repeats }, () => beat).flat(), base[base.length-1]];
// Keep anticipation and resolution once. Repeat the central action at the
// approved cadence. Acrobatics repeat the complete takeoff/landing instead.
const extended = new Map<readonly Step[], readonly Step[]>([
  [sequential, beforeFinal(sequential, sequential.slice(1,3), 2)],
  [drink, beforeFinal(drink, drink.slice(2,4), 2)],
  [rhythm, beforeFinal(rhythm, rhythm.slice(1,3), 3)],
  [dramatic, beforeFinal(dramatic, dramatic.slice(1,3), 2)],
  [acrobatic, [...acrobatic, ...acrobatic]],
]);
const sequence = (name:string, row:number, base:readonly Step[], travel?:Reaction["travel"]):Reaction => {
  const steps = extended.get(base) ?? base;
  return {
    name,row,steps,duration:totalDuration(steps),baseDuration:totalDuration(base),travel,
    motion: travel==="flip" || travel==="kick" ? "acrobatics" : base===drink ? "sip" : base===rhythm ? "dance" : base===dramatic ? "shock" : "gesture",
  };
};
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
// The four drawn poses are preserved. Continuous motion between them runs at
// the game render cadence, not at the atlas pose cadence. Keep the feet anchored.
export function sampleReaction(reaction: Reaction, elapsed: number, reducedMotion = false) {
  const t = Math.max(0, Math.min(1, elapsed / reaction.duration));
  let local = reaction.steps[reaction.steps.length-1][0];
  if (!reducedMotion) {
    let ms = Math.max(0, elapsed);
    for(const [frame, length] of reaction.steps) { local=frame; if(ms<length) break; ms-=length; }
  }
  let dx=0,dy=0,sx=1,sy=1,angle=0;
  if (!reducedMotion) {
    // All curves vanish at both ends; no abrupt teleport or squash at idle.
    const envelope = Math.sin(Math.PI*t)**2;
    // The continuous wiggle also keeps the original tempo; only its
    // fade-in/fade-out envelope spans the longer reaction.
    const phase = t * reaction.duration / reaction.baseDuration;
    const wave = Math.sin(2*Math.PI*phase);
    // Slightly softer, continuous ease: the pose cadence is unchanged.
    const beat = Math.sin(4*Math.PI*phase);
    switch (reaction.motion) {
      case "sip":
        angle=-2.2*envelope*wave;
        sy=1+.025*envelope*beat;
        break;
      case "gesture":
        angle=2.2*envelope*wave;
        sy=1+.035*envelope*wave;
        sx=1-.018*envelope*wave;
        break;
      case "shock":
        angle=1.8*envelope*beat;
        sy=1-.045*envelope;
        sx=1+.025*envelope;
        break;
      case "dance":
        angle=2.1*envelope*beat;
        sy=1+.035*envelope*beat;
        sx=1-.025*envelope*beat;
        dx=7*envelope*beat;
        break;
      case "acrobatics":
        // Flight peaks during the drawn aerial poses, before the final grounded pose.
        break;
    }
    if(reaction.travel==="moonwalk") {
      dx=-55*envelope*Math.sin(Math.PI*phase)**2;
      angle=1.6*envelope*beat;
    }
    if(reaction.travel==="flip" || reaction.travel==="kick") {
      const start=reaction.steps[0][1]*.45;
      const end=reaction.baseDuration-reaction.steps[reaction.steps.length-1][1]*.9;
      const cycle=Math.max(0,Math.min(elapsed,reaction.duration))%reaction.baseDuration;
      const flight=Math.max(0,Math.min(1,(cycle-start)/(end-start)));
      dy=-(reaction.travel==="flip"?48:34)*Math.sin(Math.PI*flight)**2;
      if(reaction.travel==="kick") dx=22*Math.sin(Math.PI*flight)**2;
    }
  }
  return {frame: reaction.row*REACTION_ATLAS_COLUMNS+local, dx, dy, sx, sy, angle};
}
