import type { CharacterId } from "./characters";
import { courseStorageKey } from "./courseCatalog";
import { SQL_MISSIONS, SQL_STAGES } from "../learning/sqlCurriculum";

export type SqlProgress={started:boolean;completed:number;stage:number;attempt:number;answers:number[];selected:number|null;draft:string;passed:boolean;certified:boolean;bossWon:boolean};
export const newSqlProgress=():SqlProgress=>({started:false,completed:0,stage:0,attempt:0,answers:[],selected:null,draft:"",passed:false,certified:false,bossWon:false});
export function readSqlProgress(id:CharacterId):SqlProgress{
 try{
  const v=JSON.parse(localStorage.getItem(courseStorageKey(id,"sql","progress"))??"null") as SqlProgress|null;
  if(!v||typeof v.started!=="boolean"||!Number.isInteger(v.completed)||v.completed<0||v.completed>SQL_MISSIONS.length||!Number.isInteger(v.stage)||v.stage<0||v.stage>6||!Number.isInteger(v.attempt)||v.attempt<0||!Array.isArray(v.answers)||v.answers.length>30||v.answers.some(a=>!Number.isInteger(a)||a<0||a>2)||!(v.selected===null||Number.isInteger(v.selected)&&v.selected>=0&&v.selected<=2)||typeof v.draft!=="string"||typeof v.passed!=="boolean"||typeof v.certified!=="boolean"||typeof v.bossWon!=="boolean")return newSqlProgress();
  if(v.certified&&v.completed!==SQL_MISSIONS.length||v.bossWon&&!v.certified)return newSqlProgress();
  return v;
 }catch{return newSqlProgress();}
}
export function writeSqlProgress(id:CharacterId,v:SqlProgress){try{localStorage.setItem(courseStorageKey(id,"sql","progress"),JSON.stringify(v));return true;}catch{return false;}}
export const sqlCompleted=(p:SqlProgress)=>Math.min(SQL_MISSIONS.length,p.completed+Number(p.stage===5&&p.passed&&!p.certified));
export const sqlXp=(p:SqlProgress)=>sqlCompleted(p)*100+(p.certified?250:0)+(p.bossWon?150:0);
export function sqlCheckpointLabel(p:SqlProgress){
 if(p.bossWon)return "Percorso completato";
 if(p.certified)return "Barone Query · Boss finale";
 if(p.completed===SQL_MISSIONS.length)return "Esame finale SQL";
 return SQL_MISSIONS[p.completed].topic+" · "+SQL_STAGES[Math.min(p.stage,5)];
}
