import { ADVANCED_TOPIC_IDS,isAdvancedTopic } from "./advancedModules";
import { ALL_EXTRA_TOPICS, EXTRA_TOPIC_IDS } from "./pythonModules";
import type { Topic } from "./conditions";
import { PLAYABLE_WORLDS, WORLD_STEPS, worldRoomUrl } from "../game/worldCatalog";
import { QUIZ_LENGTH, QUIZ_PASS } from "./missionLogic";
import { NPC_ART_REVISIONS } from "./encounterArt";

type Actor = { name: string; atlas: string; frameSize: number; baseline: number };
export type MissionScenario = {
  title: string;
  worldId: string;
  problem: string;
  presenter: Actor & { talkFrames: readonly [number, number] };
  objective: string;
  guidedLab: string;
  autonomousProblem: string;
  miniBoss: Actor & { challenge: string; challengeFrame: number; victoryFrame: number; taunt?: string; frameBaselines?: readonly number[] };
};

// Every playable topic must declare a concrete scenario, including both encounter
// sprites. The scenario and visual route are separate from progress/save state.
const customer = {name: "Lucia · Cliente", atlas: "customer/lucia_sprite_atlas.png", frameSize: 320, baseline: 312, talkFrames: [0, 3] as const};
const director = {name: "Il Direttore", atlas: "director/director_sprite_atlas.png", frameSize: 320, baseline: 312, challengeFrame: 2, victoryFrame: 3};
// Preserve existing encounter art unless Christian approved a dedicated replacement.
const actorArtTopic=(topic:Topic)=>isAdvancedTopic(topic)?EXTRA_TOPIC_IDS[ADVANCED_TOPIC_IDS.indexOf(topic)%EXTRA_TOPIC_IDS.length]:topic;
const presenterFor=(topic:Topic,name:string)=>({...customer,name,atlas:NPC_ART_REVISIONS[topic]?.presenter ?? "npc/"+actorArtTopic(topic)+"/presenter.webp"});
const bossFor=(topic:Topic,name:string,challenge:string)=>({...director,name,atlas:NPC_ART_REVISIONS[topic]?.boss ?? "npc/"+actorArtTopic(topic)+"/boss.webp",challenge,taunt:NPC_ART_REVISIONS[topic]?.taunt,frameBaselines:NPC_ART_REVISIONS[topic]?.bossFrameBaselines});
export const MISSION_SCENARIOS: Record<Topic, MissionScenario> = {
  variables: {
    title: "Lo scontrino che non torna",
    worldId: "supermarket",
    problem: "La cassa stampa il prezzo unitario invece del totale per la quantità acquistata.",
    presenter: customer,
    objective: "Memorizzare prodotto, prezzo e quantità, eseguire calcoli e stampare il risultato.",
    guidedLab: "Calcolare prezzo per quantità osservando il codice e il risultato.",
    autonomousProblem: "Riparare il calcolo di una nuova spesa scrivendo il programma in autonomia.",
    miniBoss: {...director, challenge: "Calcolare e sommare i subtotali di due prodotti su un nuovo scontrino."},
  },
  conditions: {
    title: "Il centro estetico dei manichini senza testa",
    worldId: "centro-estetico-x-manichini",
    problem: "Il centro estetico ordina pezzi di ricambio a caso e applica sconti sbagliati ai clienti.",
    presenter: presenterFor("conditions","Gemma · Estetista dei manichini"),
    objective: "Usare confronti, if/elif/else e operatori logici per ripristinare riordini e sconti sulle spedizioni.",
    guidedLab: "Eseguire una condizione di riordino e osservare l'esito.",
    autonomousProblem: "Scrivere una regola di riordino verificata su quattro quantità, inclusi i valori di confine.",
    miniBoss: bossFor("conditions","Il Supervisore senza testa","Verificare totali degli ordini, soglia inclusiva e tessera cliente su sei combinazioni differenti."),
  },
  cycles: {
    title: "Il vivaio delle piante che non crescono",
    worldId: "vivaio-piante-finte",
    problem: "Il vivaio numera i pezzi a mano e perde il conto dei difetti nei lotti.",
    presenter: presenterFor("cycles","Ornella · Vivaista"),
    objective: "Automatizzare conteggio e somma con for, range e un accumulatore. Combinare ciclo e condizione.",
    guidedLab: "Contare i pezzi di un lotto usando un ciclo.",
    autonomousProblem: "Sommare i numeri identificativi da 1 al numero di pezzi del lotto.",
    miniBoss: bossFor("cycles","Ispettore dei lotti","Contare i pezzi difettosi nelle posizioni multiple di passo."),
  },
  ...Object.fromEntries(ALL_EXTRA_TOPICS.map(m=>[m.id,{
    title:m.mission,worldId:m.worldId,problem:m.problem,presenter:presenterFor(m.id,m.presenter),objective:m.goal,
    guidedLab:m.practices(0).guided.objective,autonomousProblem:m.practices(0).autonomous.objective,
    miniBoss:bossFor(m.id,m.boss,m.practices(0).boss.objective)
  }]))
} as Record<Topic,MissionScenario>;
export const MISSION_REQUIREMENTS = {
  steps: WORLD_STEPS,
  quizLength: QUIZ_LENGTH,
  quizPass: QUIZ_PASS,
  manualAdvanceAfterExecution: true,
  miniBossAfterAutonomousPass: true,
  distinctLevelBoss: true,
} as const;

export function missionWorld(scenario: MissionScenario) {
  const world = PLAYABLE_WORLDS.find(item => item.id === scenario.worldId);
  if (!world || world.rooms.length !== 5) throw Error("Missione senza cinque reparti: " + scenario.title);
  return world;
}
export function missionBackground(scenario: MissionScenario, stepIndex: number, baseUrl: string) {
  const step = WORLD_STEPS[stepIndex];
  return step ? worldRoomUrl(missionWorld(scenario), step.roomIndex, baseUrl) : null;
}
export function validateMissionScenario(scenario: MissionScenario): boolean {
  const texts = [scenario.title, scenario.problem, scenario.objective, scenario.guidedLab, scenario.autonomousProblem,
    scenario.presenter.name, scenario.miniBoss.name, scenario.miniBoss.challenge];
  if (texts.some(value => !value.trim())) return false;
  const actors = [scenario.presenter, scenario.miniBoss];
  if (actors.some(actor => !actor.atlas.trim() || actor.frameSize <= 0 || actor.baseline <= 0 || actor.baseline > actor.frameSize)) return false;
  if (scenario.presenter.atlas === scenario.miniBoss.atlas) return false;
  if (scenario.miniBoss.frameBaselines?.some(b=>b<=0||b>scenario.miniBoss.frameSize)) return false;
  if (scenario.presenter.talkFrames[0] < 0 || scenario.presenter.talkFrames[1] < scenario.presenter.talkFrames[0] ||
      scenario.miniBoss.challengeFrame < 0 || scenario.miniBoss.victoryFrame < 0) return false;
  try {
    const world = missionWorld(scenario);
    return world.rooms.every(room => room.name.trim() && room.file.trim()) && new Set(world.rooms.map(room => room.file)).size === 5;
  } catch { return false; }
}
