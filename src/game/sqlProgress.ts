import type { LessonPosition } from "../learning/sqlLessonNavigation";
import type { CharacterId } from "./characters";
import { courseStorageKey } from "./courseCatalog";
import { SQL_MISSIONS, SQL_STAGES,SQL_QUIZ_VERSION,type SqlQuizVersion } from "../learning/sqlCurriculum";

export type SqlProgress={started:boolean;completed:number;stage:number;attempt:number;answers:number[];selected:number|null;draft:string;passed:boolean;certified:boolean;bossWon:boolean;quizVersion?:SqlQuizVersion;guidedPuzzle?:number[]|null;quizBlocks?:number[];lessonPosition?:LessonPosition};
export const newSqlProgress=():SqlProgress=>({started:false,completed:0,stage:0,attempt:0,answers:[],selected:null,draft:"",passed:false,certified:false,bossWon:false,quizVersion:SQL_QUIZ_VERSION});
/** Keep saved answer indexes tied to their original bank. A fresh quiz always uses the latest version. */
export function activeSqlQuizVersion(p:Pick<SqlProgress,"answers"|"selected"|"quizVersion">):SqlQuizVersion{
 if(!p.answers.length&&p.selected===null)return SQL_QUIZ_VERSION;
 return p.quizVersion===5?5:p.quizVersion===4?4:p.quizVersion===3?3:p.quizVersion===2?2:1;
}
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

/** Restart the unfinished mission only; completed missions and awards are immutable. */
export function restartSqlMission(p:SqlProgress):SqlProgress|null{
 if(p.completed>=SQL_MISSIONS.length||p.certified||p.bossWon||p.stage===5&&p.passed)return null;
 return {...p,started:true,stage:0,attempt:p.attempt+1,answers:[],selected:null,draft:"",passed:false,quizVersion:SQL_QUIZ_VERSION,guidedPuzzle:undefined,quizBlocks:[],lessonPosition:undefined};
}
/** An independent training run; never write it over the career checkpoint. */
export function sqlPractice(p:SqlProgress,index:number,attempt:number):SqlProgress|null{
 if(!Number.isInteger(index)||index<0||index>=sqlCompleted(p))return null;
 return {...newSqlProgress(),started:true,completed:index,attempt};
}

