import type { CharacterId } from "./characters";

export type ReactionOutcome = "win" | "loss";
type Motion = "hop" | "doubleHop" | "shuffle" | "spin" | "power" | "slump" | "stumble" | "shake" | "sigh" | "freeze";
type Effect = "burst" | "orbit" | "rain" | "rise" | "pulse";
type Icon = "cola" | "chip" | "gamepad" | "star" | "arrow" | "battery" | "heart" | "bug" | "cross" | "question" | "book" | "pencil" | "check" | "trophy" | "paper" | "clock" | "coffee" | "chart" | "stamp" | "coin" | "code" | "shield" | "bolt" | "lock" | "wifi" | "terminal";
export type Reaction = { name: string; motion: Motion; effect: Effect; icon: Icon; color: number; strength: number; duration: number };
const r = (name:string, motion:Motion, effect:Effect, icon:Icon, color:number, strength:number, duration:number):Reaction => ({name,motion,effect,icon,color,strength,duration});
export const CHARACTER_REACTIONS: Record<CharacterId, Record<ReactionOutcome, readonly Reaction[]>> = {
  nerd: {
    win: [
      r("Cola turbo!", "power","rise","cola",0xff485c,1.05,1250),
      r("Pioggia di patatine!", "doubleHop","rain","chip",0xffd34d,0.82,1450),
      r("Combo gamer!", "shuffle","orbit","gamepad",0x38d8ff,1.0,1350),
      r("Level up!", "hop","burst","arrow",0x9bfd6c,1.25,1200),
      r("Achievement sbloccato!", "spin","pulse","star",0xffdf6c,0.88,1450),
    ],
    loss: [
      r("Batteria al 1%", "slump","pulse","battery",0xffaa45,1.1,1400),
      r("Patatine finite!", "sigh","rain","chip",0xf5c355,0.95,1350),
      r("Lag improvviso!", "freeze","orbit","bug",0xcc75f9,1.0,1200),
      r("Combo interrotta!", "stumble","burst","heart",0xff637e,0.95,1250),
      r("Respawn mentale", "shake","rise","cross",0xe76555,0.85,1250),
    ],
  },
  secchiona: {
    win: [
      r("Dieci e lode!", "hop","burst","star",0xffdb55,0.9,1150),
      r("Appunti perfetti!", "shuffle","rain","book",0xffb354,0.65,1350),
      r("Matita supersonica!", "spin","orbit","pencil",0xf7b06c,0.75,1300),
      r("Corretto in rosso!", "power","rise","check",0x97e983,0.78,1150),
      r("Vittoria accademica!", "doubleHop","pulse","trophy",0xffdc64,1.0,1400),
    ],
    loss: [
      r("Controllo gli appunti…", "sigh","orbit","book",0xe5a95b,0.65,1450),
      r("Un refuso?!", "shake","burst","pencil",0xff9a55,0.72,1150),
      r("Panico da verifica", "stumble","rain","paper",0xf0e3c9,0.7,1400),
      r("Ricalcolo in corso", "freeze","pulse","question",0xdc8af1,0.68,1350),
      r("Nove meno meno", "slump","rise","clock",0xffb17e,0.72,1450),
    ],
  },
  impiegato: {
    win: [
      r("Macro riuscita!", "power","rise","chart",0x7be6a2,0.75,1200),
      r("Pausa caffè meritata!", "hop","pulse","coffee",0xe4b57a,0.7,1100),
      r("Pratica approvata!", "spin","burst","stamp",0x7acafa,0.55,1250),
      r("Fogli in ordine!", "shuffle","rain","paper",0xdce9fa,0.68,1350),
      r("Bonus produzione!", "doubleHop","orbit","coin",0xffd561,0.68,1450),
    ],
    loss: [
      r("Riappare il lunedì", "slump","rain","paper",0xc0cddd,0.95,1500),
      r("Caffè freddo!", "sigh","rise","coffee",0xd7a36f,0.85,1350),
      r("Errore di formula!", "shake","burst","cross",0xff686e,0.8,1200),
      r("File definitivo_v7", "stumble","orbit","paper",0xdbe7f0,0.8,1350),
      r("Riunione imprevista", "freeze","pulse","clock",0xf2a36a,0.83,1400),
    ],
  },
  hacker: {
    win: [
      r("Accesso concesso!", "spin","orbit","lock",0x25f3e8,1.15,1200),
      r("Bug neutralizzato!", "shuffle","burst","bug",0xac83ff,1.1,1300),
      r("Codice iniettato!", "power","rise","code",0x50f7bc,1.12,1250),
      r("Firewall superato!", "hop","pulse","shield",0x6daaff,1.4,1100),
      r("Overclock!", "doubleHop","rain","bolt",0xfa60ee,1.3,1450),
    ],
    loss: [
      r("Accesso negato", "stumble","burst","lock",0xff527e,1.1,1150),
      r("Segnale perso", "freeze","pulse","wifi",0x7a9cf5,1.12,1250),
      r("Glitch inatteso!", "shake","orbit","terminal",0xf56cf9,1.25,1250),
      r("Bug fantasma", "sigh","rain","bug",0xb196ff,1.02,1350),
      r("Sistema in recovery", "slump","rise","cross",0x5be4dc,0.9,1450),
    ],
  },
};
// Each five-reaction pool is exhausted before starting over; correct and wrong are independent.
export function reactionAt(character: CharacterId, outcome: ReactionOutcome, count: number): Reaction {
  const pool = CHARACTER_REACTIONS[character][outcome];
  return pool[((count % pool.length) + pool.length) % pool.length];
}

// Columns: sprite frame, x offset, y offset, width scale, height scale, tilt.
// The original detailed atlas stays intact. Exaggerated body motion supplies arcade feedback.
type Pose = readonly [number, number, number, number, number, number];
const idle:Pose = [0,0,0,1,1,0];
const poses:Record<Motion, readonly Pose[]> = {
  hop:[idle,[12,0,0,1.12,.84,0],[13,0,-58,.94,1.07,-5],[14,2,-37,1,1,5],[15,0,0,1.13,.82,0],idle],
  doubleHop:[idle,[13,-8,-38,1,1,-7],[12,-12,0,1.09,.86,0],[13,12,-60,.96,1.05,8],[15,6,0,1.12,.84,0],idle],
  shuffle:[idle,[4,25,-6,1,1,7],[7,42,-8,1.02,.98,-6],[5,-24,-10,.99,1.02,-8],[6,-12,0,1.06,.96,7],idle],
  spin:[idle,[1,-7,-13,.8,1.06,-10],[13,4,-40,.22,1.08,-5],[14,12,-23,1.03,1.02,11],[3,0,0,.92,1.06,0],idle],
  power:[idle,[12,0,0,1.13,.84,0],[13,0,-18,1.14,1.06,-4],[2,0,-7,1.18,1.15,3],[3,0,0,1.06,1.04,-2],idle],
  slump:[idle,[12,-4,0,1.09,.83,-8],[15,-8,0,1.13,.77,-11],[15,-8,0,1.12,.78,-11],[12,-3,0,1.04,.91,-4],idle],
  stumble:[idle,[8,-11,-4,1,1,-14],[12,-37,0,1.13,.85,-17],[15,-31,0,1.05,.82,5],[4,-9,0,1,1.02,4],idle],
  shake:[idle,[1,-12,0,1,.95,-10],[2,12,0,1,.96,10],[3,-12,0,1,.94,-8],[1,8,0,1,.98,8],idle],
  sigh:[idle,[3,0,0,.96,1.07,-3],[12,0,0,1.11,.82,-8],[12,0,0,1.09,.85,-7],[2,0,0,1,.97,-2],idle],
  freeze:[idle,[8,-8,-9,1.04,.9,-8],[8,-8,-9,1.04,.9,-8],[1,6,0,.95,1.02,6],[1,-4,0,1.04,.96,-5],idle],
};
export function sampleReaction(reaction: Reaction, progress: number, reducedMotion = false) {
  const sequence = poses[reaction.motion];
  if (reducedMotion) return { frame: 0, dx:0, dy:0, sx:1, sy:1, angle:0 };
  const t = Math.max(0, Math.min(1, progress)) * (sequence.length - 1);
  const a = sequence[Math.floor(t)], b = sequence[Math.min(sequence.length - 1, Math.floor(t)+1)];
  const frac = t - Math.floor(t);
  const v=(i:number, baseline=0)=>baseline + (a[i]+(b[i]-a[i])*frac-baseline)*reaction.strength;
  return { frame: frac < .5 ? a[0] : b[0], dx:v(1), dy:v(2), sx:v(3,1), sy:v(4,1), angle:v(5) };
}
// Small original pixel icons, drawn at integer scale by the renderer.
export const REACTION_ICONS: Record<Icon, readonly string[]> = {
  cola:["..###..","..###..",".#####.",".#...#.",".#####.",".#...#.",".#####."],
  chip:["..###..",".#####.","###.###","##.####","####.##",".#####.","..###.."],
  gamepad:[".......",".#####.","#######","##.#+##","#######","##...##","......."],
  star:["...#...","..###..","#######",".#####.","..###..",".##.##.","##...##"],
  arrow:["...#...","..###..",".#####.","#######","..###..","..###..","..###.."],
  battery:["..###..",".#####.",".#...#.",".#...#.",".#...#.",".#####.",".#####."],
  heart:[".##.##.","#######","#######",".#####.","..###..","...#...","......."],
  bug:[".#...#.","..###..","#######",".#####.","#######",".#####.",".#...#."],
  cross:["##...##",".##.##.","..###..","...#...","..###..",".##.##.","##...##"],
  question:[".#####.","##...##","....##.","...##..","...#...",".......","...#..."],
  book:["###.###","#######","#.#.#.#","#.#.#.#","#.....#","#.....#","#######"],
  pencil:[".....##","....###","...###.","..###..",".###...","###....","##....."],
  check:["......#",".....##","....##.","#..##..","####...","###....",".#....."],
  trophy:[".#####.","###.###","###.###",".#####.","...#...","...#...",".#####."],
  paper:["#####..","#...##.","#.#.###","#.....#","#.###.#","#.....#","#######"],
  clock:["..###..",".#...#.","#..#..#","#..##.#","#.....#",".#...#.","..###.."],
  coffee:[".#.#...",".......","#####..","#...###","#...#.#",".#####.","#######"],
  chart:["......#",".....##","...#.##","...####",".#.####",".######","#######"],
  stamp:["..###..","..###..","..###..",".#####.","#######",".......","#######"],
  coin:["..###..",".#####.","##.#.##","##.#.##","##.#.##",".#####.","..###.."],
  code:[".#...#.","#.....#","##...##","#..#..#","##...##","#.....#",".#...#."],
  shield:["#######","#.....#","#..#..#","#.###.#",".#...#.","..#.#..","...#..."],
  bolt:["....##.","...##..","..##...",".#####.","...##..","..##...",".##...."],
  lock:["..###..",".#...#.",".#...#.","#######","###.###","###.###","#######"],
  wifi:[".#####.","#.....#","..###..",".#...#.","...#...",".......","...#..."],
  terminal:["#######","#.....#","#.#...#","#..#..#","#.#.###","#.....#","#######"],
};
