import type { Result } from "./types";
const RESULTS="codequest.assessments.v1", RECENT="codequest.assessment-recent.v1";
function read<T>(key:string,fallback:T):T { try { const v=localStorage.getItem(key); return v?JSON.parse(v) as T:fallback; } catch { return fallback; } }
export function getResult(id:string):Result|null { return read<Record<string,Result>>(RESULTS,{})[id]??null; }
export function saveResult(result:Result):void { const all=read<Record<string,Result>>(RESULTS,{}); all[result.courseId]=result; try{localStorage.setItem(RESULTS,JSON.stringify(all));}catch{/* Session remains usable. */} }
export function getRecent(id:string):string[] { return read<Record<string,string[]>>(RECENT,{})[id]??[]; }
export function saveRecent(id:string,ids:string[]):void { const all=read<Record<string,string[]>>(RECENT,{}); all[id]=ids.slice(-18); try{localStorage.setItem(RECENT,JSON.stringify(all));}catch{/* Rotation is best-effort. */} }
