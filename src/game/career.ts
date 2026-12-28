import { LORD_ENCOUNTERS, lordRewardXP, type LordEncounterId } from "./lordPython";
import { TIER_XP,type TierExamId } from "../learning/tierExamRules";
import { evolutionStage, EVOLUTION_NAMES } from "./evolution";
import { EXAM_XP } from "../learning/examRules";
import { ALL_EXTRA_TOPICS, EXTRA_TOPIC_IDS, ALL_EXTRA_TOPIC_IDS, type AllExtraTopic } from "../learning/pythonModules";
import type { CharacterId } from "./characters";
import type { Topic } from "../learning/conditions";
export type MissionMark = {bossDone:boolean; xp:number};
export const LEVEL_BOSS_XP=150;
export type TrophyId=Topic|"supermarket"|"python-final"|`exam-${TierExamId}`|`lord-python-${LordEncounterId}`;
export const TROPHIES:Record<TrophyId,{symbol:string;name:string;description:string}> = {
 variables:{symbol:"VAR",name:"Chip delle variabili",description:"Conserva i dati e calcola i totali"},
 conditions:{symbol:"IF",name:"Chiave delle condizioni",description:"Sblocca le decisioni e le regole"},
 supermarket:{symbol:"★",name:"Medaglia del Terminale Centrale",description:"Lord Python · Boss finale del corso sconfitto"},
 "python-final":{symbol:"PY",name:"Sigillo del Maestro Python",description:"Esame conclusivo: teoria e prova pratica superate"},
 "exam-intermediate":{symbol:"M",name:"Medaglia Modalità provvisoria",description:"Esame intermedio superato"},
 "exam-advanced":{symbol:"OC",name:"Medaglia Overclock",description:"Esame avanzato superato"},
 "exam-expert":{symbol:"MX",name:"Medaglia Matrix",description:"Esame esperto superato"},
 "exam-general":{symbol:"PY+",name:"Maestro Python",description:"Esame generale superato"},
 ...Object.fromEntries(LORD_ENCOUNTERS.map(e=>[`lord-python-${e.id}`,{symbol:`LP${e.id}`,name:`Sigillo di Lord Python ${e.id}`,description:e.title}])),
 cycles:{symbol:"FOR",name:"Ingranaggio dei cicli",description:"Ripetizione e controllo dei lotti"}, ...Object.fromEntries(ALL_EXTRA_TOPICS.map(m=>[m.id,m.reward]))
} as Record<TrophyId,{symbol:string;name:string;description:string}>;
const TIER_IDS_FOR_BOSS: readonly TierExamId[]=["intermediate","advanced","expert","general"];
const empty = {bossDone:false,xp:0};
const validXP=(m:MissionMark)=>m.bossDone?100:Math.max(0,Math.min(75,Number.isFinite(m.xp)?Math.floor(m.xp):0));
export const canFightLevelBoss=(variables:MissionMark,conditions:MissionMark,cycles:MissionMark=empty,extra:Partial<Record<AllExtraTopic,MissionMark>>={},generalPassed=false)=>variables.bossDone&&conditions.bossDone&&cycles.bossDone&&ALL_EXTRA_TOPIC_IDS.every(id=>extra[id]?.bossDone)&&generalPassed;
export const canEnterFactory=(variables:MissionMark,conditions:MissionMark,_bossWon:boolean)=>variables.bossDone&&conditions.bossDone;
export function careerSnapshot(variables:MissionMark=empty,conditions:MissionMark=empty,cycles:MissionMark=empty,bossWon=false,extra:Partial<Record<AllExtraTopic,MissionMark>>={},examWon=false,tierAwards:readonly TierExamId[]=[],lordAwards:readonly LordEncounterId[]=[]){
 const trophies:TrophyId[]=[];
 if(variables.bossDone)trophies.push("variables");
 if(conditions.bossDone)trophies.push("conditions");
 if(bossWon)trophies.push("supermarket");
 if(cycles.bossDone)trophies.push("cycles");
 for(const id of ALL_EXTRA_TOPIC_IDS)if(extra[id]?.bossDone)trophies.push(id);
 if(examWon)trophies.push("python-final");
 for(const t of tierAwards)trophies.push(`exam-${t}`);
 for(const e of LORD_ENCOUNTERS)if(lordAwards.includes(e.id))trophies.push(`lord-python-${e.id}`);
 const complete=canEnterFactory(variables,conditions,bossWon)&&cycles.bossDone&&EXTRA_TOPIC_IDS.every(id=>extra[id]?.bossDone);
 const missionCount=Number(variables.bossDone)+Number(conditions.bossDone)+Number(cycles.bossDone)+ALL_EXTRA_TOPIC_IDS.filter(id=>extra[id]?.bossDone).length;
 const certified=complete&&examWon;
 const evolution=evolutionStage(missionCount,bossWon,certified);
 const missionXP=ALL_EXTRA_TOPIC_IDS.reduce((sum,id)=>sum+validXP(extra[id]??empty),0)+validXP(variables)+validXP(conditions)+validXP(cycles);
 return {missionXP,lordAwards:LORD_ENCOUNTERS.filter(e=>lordAwards.includes(e.id)).map(e=>e.id),evolution,evolutionName:EVOLUTION_NAMES[evolution],examUnlocked:complete,certified,xp:tierAwards.reduce((n,t)=>n+TIER_XP(t),0)+(examWon?EXAM_XP:0)+missionXP+lordRewardXP(lordAwards)+(bossWon?LEVEL_BOSS_XP:0),level:certified?4:complete?3:canEnterFactory(variables,conditions,bossWon)?2:1,rank:tierAwards.includes("general")?"Maestro Matrix":certified?"Python completato":complete?"Pronto per l’esame":canEnterFactory(variables,conditions,bossWon)?"Tecnico dei sistemi":"Principiante",trophies,factoryUnlocked:canEnterFactory(variables,conditions,bossWon),bossUnlocked:canFightLevelBoss(variables,conditions,cycles,extra,examWon&&TIER_IDS_FOR_BOSS.every(t=>tierAwards.includes(t)))};
}
export type Career = ReturnType<typeof careerSnapshot>;
const bossKey=(character:CharacterId)=>"code-quest:level-boss:supermarket:v1:"+character;
export function readLevelBoss(character:CharacterId):boolean{try{return localStorage.getItem(bossKey(character))==="won";}catch{return false;}}
export function saveLevelBoss(character:CharacterId):boolean{try{localStorage.setItem(bossKey(character),"won");return true;}catch{return false;}}

