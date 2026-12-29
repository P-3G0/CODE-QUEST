import {describe,it,expect} from "vitest";
import {aggregateAcademy,readAcademy,type CourseProgress} from "./academy";
import {COURSE_CATALOG,courseStorageKey} from "./courseCatalog";
import {careerSnapshot} from "./career";
import {saveDestination,lastActivity,validDestination,RESUME_KEY} from "./navigation";
const record=(course:CourseProgress["course"],xp:number,completed:number):CourseProgress=>({course,xp,completed,total:10,level:2,rank:"Apprendista",certified:false,bossWon:false,started:true,checkpoint:null,awards:[{course,id:course+":award1",symbol:"★",name:"Premio",description:"Prova"}]});
describe("academy: independent courses, global career",()=>{
 it("adds XP and missions across courses without duplicated awards",()=>{
  const py=record("python",400,4),sql=record("sql",300,3);
  const a=aggregateAcademy([py,sql,py]);
  expect(a).toMatchObject({xp:700,completed:7,started:2,evolution:3});
  expect(a.awards).toHaveLength(2);
 });
 it("does not grant a course certificate or completion merely by adding global XP",()=>{
  const a=aggregateAcademy([record("python",1000,10),record("sql",1000,10)]);
  expect(a.certificates).toBe(0);expect(a.coursesCompleted).toBe(0);
 });
 it("keeps the existing Python career exactly when it is the only started course",()=>{
  const won={bossDone:true,xp:100};const career=careerSnapshot(won,won);
  const a=readAcademy("nerd",career);
  expect(a.xp).toBe(career.xp);expect(a.level).toBe(career.level);expect(a.awards.map(x=>x.name)).toHaveLength(career.trophies.length);
  expect(COURSE_CATALOG.filter(c=>c.available).map(c=>c.id)).toEqual(["python","sql"]);
  expect(a.courses.map(c=>c.course)).toEqual(["python","sql"]);
 });
 it("scopes checkpoints by character and course; accepts old Python saves without a course ID",()=>{
  const memory=new Map<string,string>(),old=globalThis.localStorage;
  Object.defineProperty(globalThis,"localStorage",{configurable:true,value:{getItem:(k:string)=>memory.get(k)??null,setItem:(k:string,v:string)=>memory.set(k,v)}});
  try{
   expect(validDestination({character:"nerd",kind:"mission",topic:"variables"})).not.toBeNull();
   expect(validDestination({character:"nerd",kind:"mission",topic:"variables",course:"sql"})).toBeNull();
   saveDestination({character:"nerd",kind:"sql",course:"sql"});expect(lastActivity("nerd")).toBeNull();
   saveDestination({character:"nerd",kind:"mission",topic:"variables"});
   saveDestination({character:"hacker",kind:"mission",topic:"variables"});
   expect(JSON.parse(memory.get(courseStorageKey("nerd","python","checkpoint"))!).course).toBe("python");
   expect(memory.has(courseStorageKey("nerd","sql","checkpoint"))).toBe(true);
   expect(JSON.parse(memory.get(courseStorageKey("nerd","sql","checkpoint"))!).kind).toBe("sql");
   expect(lastActivity("nerd")?.character).toBe("nerd");
   expect(lastActivity("hacker")?.character).toBe("hacker");
   expect(JSON.parse(memory.get(RESUME_KEY)!).character).toBe("hacker");
  }finally{Object.defineProperty(globalThis,"localStorage",{configurable:true,value:old});}
 });
});
