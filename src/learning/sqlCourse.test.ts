import {describe,it,expect} from "vitest";
import {existsSync} from "node:fs";
import {execFileSync} from "node:child_process";
import {SQL_MISSIONS,sqlWorld,sqlQuestions,sqlExamQuestions,SQL_EXAM_TASK,SQL_BOSS_TASK} from "./sqlCurriculum";
import {buildSqlProgram} from "./sqlRunner";
import {newSqlProgress,readSqlProgress,writeSqlProgress,sqlXp,sqlCompleted} from "../game/sqlProgress";
import {readAcademy} from "../game/academy";
const execute=(m:typeof SQL_MISSIONS[number],q:string,t:typeof SQL_MISSIONS[number]["tasks"][number])=>JSON.parse(execFileSync("python3",["-c",buildSqlProgram(m,q,t,[0,1,2,7])],{encoding:"utf8"})) as {pass:boolean;error?:string}[];
describe("SQL curriculum",()=>{
 it("uses 12 distinct existing worlds, all five backgrounds and dedicated NPCs",()=>{
  expect(new Set(SQL_MISSIONS.map(m=>m.worldId)).size).toBe(12);
  for(const m of SQL_MISSIONS){
   const w=sqlWorld(m);expect(w.rooms.length).toBe(5);
   for(const f of ["01-ingresso","02-verifica","03-laboratorio","04-scrittura","05-miniboss"])expect(existsSync("public/assets/worlds/"+m.worldId+"/"+f+".webp")).toBe(true);
   for(const actor of [w.presenter,w.miniBoss])expect(existsSync("public/assets/characters/"+actor.atlas)).toBe(true);
  }
 });
 it("provides 20 clear questions per mission and a 30 question final exam",()=>{
  for(const m of SQL_MISSIONS){const q=sqlQuestions(m);expect(q.length).toBe(20);for(const x of q){expect(new Set(x.options).size).toBe(3);expect(x.correctIndex).toBeGreaterThanOrEqual(0);expect(x.correctIndex).toBeLessThan(3);}}
  expect(sqlExamQuestions().length).toBe(30);
 });
 it("executes all 36 authored SQL tasks across four distinct SQLite databases",()=>{
  for(const m of SQL_MISSIONS)for(const t of m.tasks)expect(execute(m,t.query,t).every(x=>x.pass)).toBe(true);
  for(const t of [SQL_EXAM_TASK,SQL_BOSS_TASK])expect(execute(SQL_MISSIONS[3],t.query,t).every(x=>x.pass)).toBe(true);
 },20000);
 it("rejects incorrect results, SQL writes, incorrect column order and hardcoded results",()=>{
  const m=SQL_MISSIONS[0],t=m.tasks[0];
  expect(execute(m,"SELECT id FROM reperti",t).every(x=>!x.pass)).toBe(true);
  expect(execute(m,"DELETE FROM reperti",t).every(x=>!x.pass&&x.error)).toBe(true);
  expect(execute(m,"SELECT nome,id FROM reperti",t).every(x=>!x.pass)).toBe(true);
  expect(execute(m,"SELECT 1,'Teschio'",t).every(x=>!x.pass)).toBe(true);
 });
 it("persists separate SQL character progress, awards once, and aggregates with Python",()=>{
  const mem=new Map<string,string>(),old=globalThis.localStorage;
  Object.defineProperty(globalThis,"localStorage",{configurable:true,value:{getItem:(k:string)=>mem.get(k)??null,setItem:(k:string,v:string)=>mem.set(k,v)}});
  try{const p={...newSqlProgress(),started:true,stage:5,passed:true};expect(writeSqlProgress("nerd",p)).toBe(true);
   expect(sqlCompleted(readSqlProgress("nerd"))).toBe(1);expect(sqlXp(readSqlProgress("nerd"))).toBe(100);expect(sqlXp(readSqlProgress("hacker"))).toBe(0);
   expect(readAcademy("nerd").xp).toBe(100);expect(readAcademy("nerd").awards.filter(a=>a.course==="sql")).toHaveLength(1);
   writeSqlProgress("nerd",{...p,completed:1,stage:0,passed:false});expect(readAcademy("nerd").xp).toBe(100);
  }finally{Object.defineProperty(globalThis,"localStorage",{configurable:true,value:old});}
 });
});
