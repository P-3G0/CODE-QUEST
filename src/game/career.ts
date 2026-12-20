import { EXTRA_TOPICS, EXTRA_TOPIC_IDS, type ExtraTopic } from "../learning/pythonModules";
import type { CharacterId } from "./characters";
import type { Topic } from "../learning/conditions";
export type MissionMark = {bossDone:boolean; xp:number};
export const LEVEL_BOSS_XP=150;
export type TrophyId=Topic|"supermarket";
export const TROPHIES:Record<TrophyId,{symbol:string;name:string;description:string}> = {
 variables:{symbol:"VAR",name:"Chip delle variabili",description:"Conserva i dati e calcola i totali"},
 conditions:{symbol:"IF",name:"Chiave delle condizioni",description:"Sblocca le decisioni e le regole"},
 supermarket:{symbol:"★",name:"Medaglia del Terminale Centrale",description:"Boss finale del livello 1 sconfitto"},
 cycles:{symbol:"FOR",name:"Ingranaggio dei cicli",description:"Ripetizione e controllo dei lotti"}, ...Object.fromEntries(EXTRA_TOPICS.map(m=>[m.id,m.reward]))
} as Record<TrophyId,{symbol:string;name:string;description:string}>;
const empty = {bossDone:false,xp:0};
const validXP=(m:MissionMark)=>m.bossDone?100:Math.max(0,Math.min(75,Number.isFinite(m.xp)?Math.floor(m.xp):0));
export const canFightLevelBoss=(variables:MissionMark,conditions:MissionMark)=>variables.bossDone&&conditions.bossDone;
export const canEnterFactory=(variables:MissionMark,conditions:MissionMark,bossWon:boolean)=>canFightLevelBoss(variables,conditions)&&bossWon;
export function careerSnapshot(variables:MissionMark=empty,conditions:MissionMark=empty,cycles:MissionMark=empty,bossWon=false,extra:Partial<Record<ExtraTopic,MissionMark>>={}){
 const trophies:TrophyId[]=[];
 if(variables.bossDone)trophies.push("variables");
 if(conditions.bossDone)trophies.push("conditions");
 if(bossWon)trophies.push("supermarket");
 if(cycles.bossDone)trophies.push("cycles");
 for(const id of EXTRA_TOPIC_IDS)if(extra[id]?.bossDone)trophies.push(id);
 const complete=canEnterFactory(variables,conditions,bossWon)&&cycles.bossDone&&EXTRA_TOPIC_IDS.every(id=>extra[id]?.bossDone);
 return {xp:EXTRA_TOPIC_IDS.reduce((sum,id)=>sum+validXP(extra[id]??empty),0)+validXP(variables)+validXP(conditions)+validXP(cycles)+(bossWon?LEVEL_BOSS_XP:0),level:complete?3:bossWon?2:1,rank:complete?"Python completato":bossWon?"Tecnico dei sistemi":"Principiante",trophies,factoryUnlocked:canEnterFactory(variables,conditions,bossWon),bossUnlocked:canFightLevelBoss(variables,conditions)};
}
export type Career = ReturnType<typeof careerSnapshot>;
const bossKey=(character:CharacterId)=>"code-quest:level-boss:supermarket:v1:"+character;
export function readLevelBoss(character:CharacterId):boolean{try{return localStorage.getItem(bossKey(character))==="won";}catch{return false;}}
export function saveLevelBoss(character:CharacterId):boolean{try{localStorage.setItem(bossKey(character),"won");return true;}catch{return false;}}
