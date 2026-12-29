import { COURSE_CATALOG, type CourseId } from "./courseCatalog";
import { readCareer, courseCheckpoint, destinationLabel } from "./navigation";
import { ALL_TOPIC_ORDER } from "../learning/pythonModules";
import { readProgress } from "../learning/VariablesMission";
import { readLevelBoss, TROPHIES, type Career } from "./career";
import { evolutionStage, EVOLUTION_NAMES, type EvolutionStage } from "./evolution";
import { readSqlProgress,sqlCompleted,sqlXp,sqlCheckpointLabel } from "./sqlProgress";
import { SQL_MISSIONS } from "../learning/sqlCurriculum";
import type { CharacterId } from "./characters";

export type AcademyAward={id:string;course:CourseId;symbol:string;name:string;description:string};
export type CourseProgress={
 course:CourseId; xp:number; completed:number; total:number; level:number; rank:string;
 certified:boolean; bossWon:boolean; awards:AcademyAward[]; checkpoint:string|null; started:boolean;
};
export type CourseReader=(id:CharacterId)=>CourseProgress;
export type AcademyProfile={
 xp:number; level:number; rank:string; evolution:EvolutionStage; evolutionName:string;
 completed:number; certificates:number; coursesCompleted:number; started:number;
 awards:AcademyAward[]; courses:CourseProgress[];
};
/** Each adapter reads its own authoritative progress. Python keeps its existing
 * storage keys, so opening the academy never migrates or duplicates its XP. */
export function pythonCourse(id:CharacterId,career=readCareer(id)):CourseProgress{
 const completed=ALL_TOPIC_ORDER.filter(t=>readProgress(id,t).bossDone).length;
 const checkpoint=courseCheckpoint(id);
 return {course:"python",xp:career.xp,completed,total:ALL_TOPIC_ORDER.length,level:career.level,rank:career.rank,certified:career.certified,bossWon:readLevelBoss(id),started:career.xp>0||ALL_TOPIC_ORDER.some(t=>readProgress(id,t).briefingDone),checkpoint:checkpoint?destinationLabel(checkpoint).replace(/^Python · /,""):null,awards:career.trophies.map(t=>({id:"python:"+t,course:"python",...TROPHIES[t]}))};
}
export function sqlCourse(id:CharacterId):CourseProgress{
 const p=readSqlProgress(id),completed=sqlCompleted(p);
 const awards:AcademyAward[]=SQL_MISSIONS.slice(0,completed).map(m=>({course:"sql",id:"sql:"+m.id,symbol:"SQL",name:m.award,description:m.topic}));
 if(p.certified)awards.push({course:"sql",id:"sql:certificate",symbol:"SQL+",name:"Attestato SQL",description:"Esame SQL superato"});
 if(p.bossWon)awards.push({course:"sql",id:"sql:barone",symbol:"★",name:"Sigillo del Barone Query",description:"Boss finale SQL sconfitto"});
 return {course:"sql",xp:sqlXp(p),completed,total:SQL_MISSIONS.length,level:p.certified?4:completed>=7?3:completed>=3?2:1,rank:p.bossWon?"Maestro SQL":p.certified?"Specialista SQL":completed>=3?"Apprendista SQL":"Principiante",certified:p.certified,bossWon:p.bossWon,awards,checkpoint:sqlCheckpointLabel(p),started:p.started};
}
const readers:Partial<Record<CourseId,CourseReader>>={python:pythonCourse,sql:sqlCourse};
/** Aggregate independent course snapshots. Duplicate course IDs or award IDs
 * never award extra XP. Course prerequisites remain the adapter's responsibility. */
export function aggregateAcademy(input:readonly CourseProgress[]):AcademyProfile{
 const courses=[...new Map(input.map(c=>[c.course,c])).values()];
 const xp=courses.reduce((sum,c)=>sum+c.xp,0),completed=courses.reduce((sum,c)=>sum+c.completed,0);
 const certificates=courses.filter(c=>c.certified).length;
 const started=courses.filter(c=>c.started||c.xp>0).length;
 const evolution=evolutionStage(completed,courses.some(c=>c.bossWon),certificates>0);
 const top=[...courses].sort((a,b)=>b.level-a.level||b.xp-a.xp)[0];
 const level=started>1?Math.max(evolution,...courses.map(c=>c.level)):top?.level??1;
 const rank=started>1?EVOLUTION_NAMES[evolution]:top?.rank??"Principiante";
 const awards=[...new Map(courses.flatMap(c=>c.awards).map(a=>[a.id,a])).values()];
 return {xp,level,rank,evolution,evolutionName:EVOLUTION_NAMES[evolution],completed,certificates,coursesCompleted:courses.filter(c=>c.completed===c.total&&c.total>0&&c.certified&&c.bossWon).length,started,awards,courses};
}
export function readAcademy(id:CharacterId,pythonCareer?:Career):AcademyProfile{
 return aggregateAcademy(COURSE_CATALOG.flatMap(c=>{const reader=readers[c.id];return c.available&&reader?[c.id==="python"?pythonCourse(id,pythonCareer):reader(id)]:[];}));
}
