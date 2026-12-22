import { CHARACTERS, CHARACTER_IDS, readCharacter, type CharacterId } from "./characters";
import { canEnterFactory, canFightLevelBoss, careerSnapshot, readLevelBoss } from "./career";
import { readProgress, missionStorageKey, missionDraftKey } from "../learning/VariablesMission";
import { TOPIC_ORDER, EXTRA_TOPIC_IDS } from "../learning/pythonModules";
import { TOPIC_NAMES, type Topic } from "../learning/conditions";
import { readExamCertificate } from "../learning/finalExamLogic";
import { SCENE_STORAGE_KEY, getUnlockedRouteIndex, restoreSceneIndex } from "./supermarketProgress";
import { SUPERMARKET_ROUTE } from "./SupermarketEnvironment";

export type Destination = {character:CharacterId;kind:"mission";topic:Topic}|{character:CharacterId;kind:"boss"|"exam"|"placement"|"courses"};
export const RESUME_KEY="code-quest:last-activity:v1";
export const MOTION_KEY="code-quest:reduced-motion:v1";
export const sceneKey=(id:CharacterId,topic:Topic)=>(topic==="variables"?SCENE_STORAGE_KEY:SCENE_STORAGE_KEY+":"+topic)+(id==="nerd"?"":":"+id);
export function stored(key:string){try{return localStorage.getItem(key);}catch{return null;}}
export function saveDestination(d:Destination){try{localStorage.setItem(RESUME_KEY,JSON.stringify(d));}catch{/* storage unavailable */}}
export function reducedMotion(){return stored(MOTION_KEY)==="true"||window.matchMedia("(prefers-reduced-motion: reduce)").matches;}
export function readCareer(id:CharacterId){
 return careerSnapshot(readProgress(id),readProgress(id,"conditions"),readProgress(id,"cycles"),readLevelBoss(id),Object.fromEntries(EXTRA_TOPIC_IDS.map(t=>[t,readProgress(id,t)])),Boolean(readExamCertificate(id)));
}
export function topicUnlocked(id:CharacterId,t:Topic){
 if(t==="variables")return true;
 if(t==="conditions")return readProgress(id).bossDone;
 return canEnterFactory(readProgress(id),readProgress(id,"conditions"),readLevelBoss(id))&&TOPIC_ORDER.slice(2,TOPIC_ORDER.indexOf(t)).every(topic=>readProgress(id,topic).bossDone);
}
export function validDestination(value:unknown):Destination|null{
 if(!value||typeof value!=="object")return null;
 const d=value as Destination;
 if(!CHARACTER_IDS.includes(d.character))return null;
 if(d.kind==="mission")return TOPIC_ORDER.includes(d.topic)&&topicUnlocked(d.character,d.topic)?d:null;
 if(d.kind==="boss")return canFightLevelBoss(readProgress(d.character),readProgress(d.character,"conditions"))?d:null;
 if(d.kind==="exam")return readCareer(d.character).examUnlocked?d:null;
 return d.kind==="placement"||d.kind==="courses"?d:null;
}
// Old versions did not save global navigation. Prefer the selected character
// and the first unfinished unlocked mission, rather than resetting any data.
function legacyDestination(id:CharacterId):Destination|null{
 const hasData=TOPIC_ORDER.some(t=>stored(missionStorageKey(id,t))!==null||stored(missionDraftKey(id,t))!==null||stored(sceneKey(id,t))!==null||readProgress(id,t).briefingDone);
 if(!hasData&&!readLevelBoss(id)&&!readExamCertificate(id))return null;
 for(const topic of TOPIC_ORDER){
  if(topic==="cycles"&&canFightLevelBoss(readProgress(id),readProgress(id,"conditions"))&&!readLevelBoss(id))return {character:id,kind:"boss"};
  if(topicUnlocked(id,topic)&&!readProgress(id,topic).bossDone)return {character:id,kind:"mission",topic};
 }
 if(readCareer(id).examUnlocked)return {character:id,kind:"exam"};
 return {character:id,kind:"courses"};
}
export function readDestination():Destination|null{
 try{const saved=validDestination(JSON.parse(stored(RESUME_KEY)??"null"));if(saved)return saved;}catch{/* corrupt checkpoint */}
 const selected=readCharacter();
 return legacyDestination(selected)??CHARACTER_IDS.filter(id=>id!==selected).map(legacyDestination).find((d): d is Destination=>d!==null)??null;
}
export function destinationLabel(d:Destination){
 if(d.kind==="mission"){
  const i=restoreSceneIndex(stored(sceneKey(d.character,d.topic)),getUnlockedRouteIndex(readProgress(d.character,d.topic)));
  return "Python · "+TOPIC_NAMES[d.topic]+" · "+SUPERMARKET_ROUTE[i].label;
 }
 return "Python · "+({boss:"Boss del Terminale Centrale",exam:"Esame finale",placement:"Test di livello",courses:"Scelta missione"}[d.kind]);
}
export function destinationHero(d:Destination|null){return d?CHARACTERS[d.character].name:"Nessuna partita salvata";}
