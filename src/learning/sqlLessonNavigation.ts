import type {SqlDemo} from "./sqlLessonData";
export type LessonPosition={demo:number;step:number};
export function normalizeLessonPosition(demos:readonly SqlDemo[],value:unknown):LessonPosition{
 if(!value||typeof value!=="object")return {demo:0,step:0};
 const {demo,step}=value as Partial<LessonPosition>;
 if(typeof demo!=="number"||typeof step!=="number"||!Number.isInteger(demo)||!Number.isInteger(step)||demo<0||demo>=demos.length||step<0||step>=demos[demo].steps.length)return {demo:0,step:0};
 return {demo,step};
}
export function moveLessonPosition(demos:readonly SqlDemo[],value:LessonPosition,direction:1|-1):LessonPosition|null{
 const p=normalizeLessonPosition(demos,value),last=demos[p.demo].steps.length-1;
 if(direction===1)return p.step<last?{demo:p.demo,step:p.step+1}:p.demo<demos.length-1?{demo:p.demo+1,step:0}:null;
 return p.step>0?{demo:p.demo,step:p.step-1}:p.demo>0?{demo:p.demo-1,step:demos[p.demo-1].steps.length-1}:null;
}
export function lessonStepDuration(description:string):number{
 // Time to read the explanation, not a fixed rapid slideshow.
 return Math.min(12500,Math.max(5000,1500+description.trim().split(/\s+/).length*300));
}
