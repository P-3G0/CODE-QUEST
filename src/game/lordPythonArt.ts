import type {LordEncounterId} from "./lordPython";
export type LordForm=LordEncounterId|5;
export type LordPose="idle"|"taunt"|"triumph"|"defeat";
export const LORD_FORMS:Record<LordForm,string>={1:"Scienziato Pazzo",2:"Genio Bionico",3:"Professor Cyber",4:"Tiranno Cibernetico",5:"Cyber-Imperatore"};
const frames:Record<LordPose,number>={idle:0,taunt:1,triumph:2,defeat:3};
export const lordAtlasFile=(form:LordForm)=>`assets/characters/lord-python/form-${form}.webp`;
export const lordFrame=(pose:LordPose)=>frames[pose];
export const lordArenaFile="assets/worlds/lord-python/arena.webp";
export function lordQuizPose(won:boolean,done:boolean,passed:boolean,selected:number|null,correctIndex?:number):LordPose{
 if(won||(done&&passed))return "defeat";
 if(done)return "triumph";
 if(selected!==null)return selected===correctIndex?"taunt":"triumph";
 return "idle";
}
export function lordFinalPose(won:boolean,playerLost:boolean,running:boolean):LordPose{return won?"defeat":playerLost?"triumph":running?"taunt":"idle";}
