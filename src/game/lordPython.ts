import type { CharacterId } from "./characters";
export const LORD_ENCOUNTERS=[
 {id:1,threshold:500,questions:10,reward:50,title:"Il primo avvertimento",taunt:"Credi di saper programmare? Dimostrami che hai davvero imparato le basi!"},
 {id:2,threshold:1000,questions:12,reward:75,title:"La vendetta del serpente",taunt:"Le tue variabili non mi spaventano più. Sai anche organizzare il tuo codice?"},
 {id:3,threshold:2000,questions:16,reward:100,title:"L'assalto al sistema",taunt:"I miei bug si moltiplicano. Vediamo se sai domarli!"},
 {id:4,threshold:3000,questions:20,reward:125,title:"L'ultimo avvertimento",taunt:"Hai quasi raggiunto il mio covo. Prima dello scontro finale, superami ancora una volta!"}
] as const;
export type LordEncounterId=typeof LORD_ENCOUNTERS[number]["id"];
export function lordEncounter(id:LordEncounterId){return LORD_ENCOUNTERS.find(e=>e.id===id)!;}
export function isLordEncounterId(id:unknown):id is LordEncounterId{return LORD_ENCOUNTERS.some(e=>e.id===id);}
export function lordUnlocked(id:LordEncounterId,completed:readonly boolean[]){const n=lordEncounter(id).threshold/100;return completed.length>=n&&completed.slice(0,n).every(Boolean);}
export function lordPass(id:LordEncounterId){return Math.ceil(lordEncounter(id).questions*.9);}
export const lordRewardXP=(awards:readonly LordEncounterId[])=>LORD_ENCOUNTERS.filter(e=>awards.includes(e.id)).reduce((sum,e)=>sum+e.reward,0);
const key=(character:CharacterId,id:LordEncounterId)=>"code-quest:lord-python:win:v1:"+character+":"+id;
export function readLordWins(character:CharacterId):LordEncounterId[]{try{return LORD_ENCOUNTERS.filter(e=>localStorage.getItem(key(character,e.id))==="won").map(e=>e.id);}catch{return [];}}
export function saveLordWin(character:CharacterId,id:LordEncounterId):boolean{try{localStorage.setItem(key(character,id),"won");return true;}catch{return false;}}
export type LordDraft={attempt:number;answers:number[];selected:number|null};
const draftKey=(character:CharacterId,id:LordEncounterId)=>"code-quest:lord-python:draft:v1:"+character+":"+id;
export function emptyLordDraft(attempt=0):LordDraft{return {attempt,answers:[],selected:null};}
export function readLordDraft(character:CharacterId,id:LordEncounterId):LordDraft{
 try{const d=JSON.parse(localStorage.getItem(draftKey(character,id))??"null") as LordDraft|null;
 if(d&&Number.isInteger(d.attempt)&&d.attempt>=0&&Array.isArray(d.answers)&&d.answers.length<=lordEncounter(id).questions&&d.answers.every(a=>Number.isInteger(a)&&a>=0&&a<4)&&(d.selected===null||(d.answers.length<lordEncounter(id).questions&&Number.isInteger(d.selected)&&d.selected>=0&&d.selected<4)))return d;
 }catch{/* fresh draft */}
 return emptyLordDraft();
}
export function saveLordDraft(character:CharacterId,id:LordEncounterId,draft:LordDraft){try{localStorage.setItem(draftKey(character,id),JSON.stringify(draft));}catch{/* in-memory fallback */}}
