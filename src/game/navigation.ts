import { isLordEncounterId, lordUnlocked, readLordWins, type LordEncounterId } from "./lordPython";
import { TIER_IDS,TIER_NAMES,TIER_TOPICS,tierOf,type TierExamId } from "../learning/tierExamRules";
import { readTierCertificate } from "../learning/tierExamLogic";
import { CHARACTERS, CHARACTER_IDS, readCharacter, type CharacterId } from "./characters";
import { canEnterFactory, careerSnapshot, readLevelBoss } from "./career";
import { readProgress, missionStorageKey, missionDraftKey } from "../learning/VariablesMission";
import { ALL_TOPIC_ORDER as TOPIC_ORDER, ALL_EXTRA_TOPIC_IDS as EXTRA_TOPIC_IDS } from "../learning/pythonModules";
import { TOPIC_NAMES, type Topic } from "../learning/conditions";
import { readExamCertificate } from "../learning/finalExamLogic";
import { SCENE_STORAGE_KEY, getUnlockedRouteIndex, restoreSceneIndex } from "./supermarketProgress";
import { MISSION_SCENARIOS, missionBackground, missionWorld } from "../learning/missionContract";
import { readSqlProgress, sqlCheckpointLabel } from "./sqlProgress";
import { SQL_MISSIONS, sqlBackground } from "../learning/sqlCurriculum";
import { courseStorageKey } from "./courseCatalog";
import { SUPERMARKET_ROUTE } from "./SupermarketEnvironment";

export type PythonDestination = ({character:CharacterId;kind:"mission";topic:Topic}|{character:CharacterId;kind:"boss"|"exam"|"placement"|"courses"}|{character:CharacterId;kind:"tier-exam";tier:TierExamId}|{character:CharacterId;kind:"lord-python";encounter:LordEncounterId}) & {course?:"python"};
export type Destination = PythonDestination | {character:CharacterId;kind:"sql";course:"sql"};
export const RESUME_KEY="code-quest:last-activity:v1";
export const MOTION_KEY="code-quest:reduced-motion:v1";
export const sceneKey=(id:CharacterId,topic:Topic)=>(topic==="variables"?SCENE_STORAGE_KEY:SCENE_STORAGE_KEY+":"+topic)+(id==="nerd"?"":":"+id);
export function stored(key:string){try{return localStorage.getItem(key);}catch{return null;}}
export function saveDestination(d:Destination){try{if(d.kind==="sql"){const value=JSON.stringify(d);localStorage.setItem(RESUME_KEY,value);localStorage.setItem(courseStorageKey(d.character,"sql","checkpoint"),value);return;}const value=JSON.stringify({...d,course:"python"});localStorage.setItem(RESUME_KEY,value);if(d.kind!=="courses"){localStorage.setItem(RESUME_KEY+":"+d.character,value);localStorage.setItem(courseStorageKey(d.character,"python","checkpoint"),value);}}catch{/* storage unavailable */}}
export function reducedMotion(){return stored(MOTION_KEY)==="true"||window.matchMedia("(prefers-reduced-motion: reduce)").matches;}
export function readCareer(id:CharacterId){
 return careerSnapshot(readProgress(id),readProgress(id,"conditions"),readProgress(id,"cycles"),readLevelBoss(id),Object.fromEntries(EXTRA_TOPIC_IDS.map(t=>[t,readProgress(id,t)])),Boolean(readExamCertificate(id)),TIER_IDS.filter(t=>Boolean(readTierCertificate(id,t))),readLordWins(id));
}
export function lordAvailable(id:CharacterId,encounter:LordEncounterId){return readLordWins(id).includes(encounter)||lordUnlocked(encounter,TOPIC_ORDER.map(t=>readProgress(id,t).bossDone));}
export function topicUnlocked(id:CharacterId,t:Topic){
 const tier=tierOf(t);
 if(tier){if(!readCareer(id).examUnlocked||!readExamCertificate(id))return false;
 const index=TIER_IDS.indexOf(tier);if(TIER_IDS.slice(0,index).some(x=>!readTierCertificate(id,x)))return false;}
 if(t==="variables")return true;
 if(t==="conditions")return readProgress(id).bossDone;
 return canEnterFactory(readProgress(id),readProgress(id,"conditions"),readLevelBoss(id))&&TOPIC_ORDER.slice(2,TOPIC_ORDER.indexOf(t)).every(topic=>readProgress(id,topic).bossDone);
}
export function tierExamUnlocked(id:CharacterId,t:TierExamId){
 if(!readCareer(id).examUnlocked||!readExamCertificate(id))return false;
 const i=TIER_IDS.indexOf(t);if(i<0||TIER_IDS.slice(0,i).some(k=>!readTierCertificate(id,k)))return false;
 return (t==="general"?TOPIC_ORDER:[...TIER_IDS.slice(0,i).flatMap(k=>k==="general"?[]:TIER_TOPICS[k]),...TIER_TOPICS[t]]).every(k=>readProgress(id,k).bossDone);
}
export function validDestination(value:unknown):Destination|null{
 if(!value||typeof value!=="object")return null;
 const d=value as Destination;
 if(!CHARACTER_IDS.includes(d.character))return null;
 if(d.kind==="sql")return d.course==="sql"?d:null;
 if(d.course!==undefined&&d.course!=="python")return null;
 if(d.kind==="mission")return TOPIC_ORDER.includes(d.topic)&&topicUnlocked(d.character,d.topic)?d:null;
 if(d.kind==="boss")return readCareer(d.character).bossUnlocked?d:null;
 if(d.kind==="lord-python")return isLordEncounterId(d.encounter)&&lordAvailable(d.character,d.encounter)?d:null;
 if(d.kind==="tier-exam")return TIER_IDS.includes(d.tier)&&tierExamUnlocked(d.character,d.tier)?d:null;
 if(d.kind==="exam")return readCareer(d.character).examUnlocked?d:null;
 return d.kind==="placement"||d.kind==="courses"?d:null;
}
// Old versions did not save global navigation. Prefer the selected character
// and the first unfinished unlocked mission, rather than resetting any data.
function legacyDestination(id:CharacterId):Destination|null{
 const hasData=TOPIC_ORDER.some(t=>stored(missionStorageKey(id,t))!==null||stored(missionDraftKey(id,t))!==null||stored(sceneKey(id,t))!==null||readProgress(id,t).briefingDone);
 if(!hasData&&!readLevelBoss(id)&&!readExamCertificate(id))return null;
 for(const topic of TOPIC_ORDER){
  if(topicUnlocked(id,topic)&&!readProgress(id,topic).bossDone)return {character:id,kind:"mission",topic};
 }
 for(const tier of TIER_IDS)if(tierExamUnlocked(id,tier)&&!readTierCertificate(id,tier))return {character:id,kind:"tier-exam",tier};
 if(readCareer(id).examUnlocked&&!readExamCertificate(id))return {character:id,kind:"exam"};
 if(readCareer(id).bossUnlocked&&!readLevelBoss(id))return {character:id,kind:"boss"};
 return {character:id,kind:"courses"};
}
export function readDestination():Destination|null{
 try{const saved=validDestination(JSON.parse(stored(RESUME_KEY)??"null"));if(saved)return saved;}catch{/* corrupt checkpoint */}
 const selected=readCharacter();
 return legacyDestination(selected)??CHARACTER_IDS.filter(id=>id!==selected).map(legacyDestination).find((d): d is Destination=>d!==null)??null;
}
export function destinationLabel(d:Destination){
 if(d.kind==="sql")return "SQL · "+sqlCheckpointLabel(readSqlProgress(d.character));
 if(d.kind==="mission"){
  const i=restoreSceneIndex(stored(sceneKey(d.character,d.topic)),getUnlockedRouteIndex(readProgress(d.character,d.topic)));
  return "Python · "+TOPIC_NAMES[d.topic]+" · "+SUPERMARKET_ROUTE[i].label;
 }
 if(d.kind==="tier-exam")return "Python · "+TIER_NAMES[d.tier];
 if(d.kind==="lord-python")return "Python · Lord Python · Incontro "+d.encounter;
 return "Python · "+({boss:"Lord Python · Boss finale",exam:"Esame finale",placement:"Test di livello",courses:"Il tuo percorso"}[d.kind]);
}
export function destinationHero(d:Destination|null){return d?CHARACTERS[d.character].name:"Nessuna partita salvata";}


/** A per-character checkpoint, with migration from the old global save. */
export function lastActivity(id:CharacterId):PythonDestination|null{
 for(const key of [RESUME_KEY,courseStorageKey(id,"python","checkpoint"),RESUME_KEY+":"+id]){
  try{const d=validDestination(JSON.parse(stored(key)??"null"));if(d?.character===id&&d.kind!=="courses"&&d.kind!=="sql")return d;}catch{/* corrupt checkpoint */}
 }
 return null;
}
export function courseCheckpoint(id:CharacterId):PythonDestination|null{
 const last=lastActivity(id);
 if(last?.kind==="mission"&&!readProgress(id,last.topic).bossDone)return last;
 if(last?.kind==="exam"&&!readExamCertificate(id))return last;
 if(last?.kind==="tier-exam"&&!readTierCertificate(id,last.tier))return last;
 if(last?.kind==="boss"&&!readLevelBoss(id))return last;
 if(last?.kind==="lord-python"&&!readLordWins(id).includes(last.encounter)&&stored(RESUME_KEY)!==null){
  // Optional encounters are resumed only when they were the active activity.
  try{const active=JSON.parse(stored(RESUME_KEY)??"null");if(active?.kind==="lord-python"&&active.character===id)return last;}catch{/* invalid save */}
 }
 for(const topic of TOPIC_ORDER)if(topicUnlocked(id,topic)&&!readProgress(id,topic).bossDone)return {character:id,kind:"mission",topic};
 if(readCareer(id).examUnlocked&&!readExamCertificate(id))return {character:id,kind:"exam"};
 for(const tier of TIER_IDS)if(tierExamUnlocked(id,tier)&&!readTierCertificate(id,tier))return {character:id,kind:"tier-exam",tier};
 if(readCareer(id).bossUnlocked&&!readLevelBoss(id))return {character:id,kind:"boss"};
 return null;
}
export function checkpointWorld(d:Destination|null){
 return d?.kind==="mission"?missionWorld(MISSION_SCENARIOS[d.topic]).title:null;
}
export function checkpointImage(d:Destination|null,base:string){
 if(d?.kind==="sql"){const p=readSqlProgress(d.character);return p.completed<SQL_MISSIONS.length?sqlBackground(SQL_MISSIONS[p.completed],p.stage,base):null;}
 if(d?.kind!=="mission")return null;
 const i=restoreSceneIndex(stored(sceneKey(d.character,d.topic)),getUnlockedRouteIndex(readProgress(d.character,d.topic)));
 return missionBackground(MISSION_SCENARIOS[d.topic],i,base);
}
