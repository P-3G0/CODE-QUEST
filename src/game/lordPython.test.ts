import {describe,expect,it} from "vitest";
import {LORD_ENCOUNTERS,lordUnlocked,lordPass,lordRewardXP,readLordWins,saveLordWin,readLordDraft,saveLordDraft} from "./lordPython";
import {careerSnapshot} from "./career";
import {lordQuestions} from "../learning/lordPythonQuiz";
import {ALL_TOPIC_ORDER} from "../learning/pythonModules";
describe("Lord Python encounters",()=>{
 it("unlocks at the four mission XP milestones, with no gaps or bonus XP shortcuts",()=>{
  for(const e of LORD_ENCOUNTERS){
   const n=e.threshold/100;
   expect(lordUnlocked(e.id,Array(n-1).fill(true))).toBe(false);
   expect(lordUnlocked(e.id,Array(n).fill(true))).toBe(true);
   expect(lordUnlocked(e.id,[false,...Array(n).fill(true)])).toBe(false);
   expect(lordPass(e.id)).toBe(Math.ceil(e.questions*.9));
   const questions=lordQuestions(e.id,0);
   expect(questions).toHaveLength(e.questions);
   expect(questions.every(q=>ALL_TOPIC_ORDER.slice(0,n).includes(q.topic)&&q.correctIndex>=0&&q.correctIndex<q.options.length)).toBe(true);
   expect(lordQuestions(e.id,0)).toEqual(questions);
  }
 });
 it("awards each sigil once and never uses bonus XP to unlock the final boss",()=>{
  expect(lordRewardXP([1,1,2])).toBe(125);
  const c=careerSnapshot({bossDone:true,xp:100},undefined,undefined,false,{},false,[],[1,1,2]);
  expect(c).toMatchObject({missionXP:100,xp:225,bossUnlocked:false,lordAwards:[1,2]});
  expect(c.trophies.filter(t=>t.startsWith("lord-python"))).toHaveLength(2);
 });
 it("persists draft and wins per hero and encounter, without overwriting existing saves",()=>{
  const values=new Map<string,string>(),original=globalThis.localStorage;
  Object.defineProperty(globalThis,"localStorage",{configurable:true,value:{getItem:(k:string)=>values.get(k)??null,setItem:(k:string,v:string)=>values.set(k,v)}});
  try{expect(readLordWins("nerd")).toEqual([]);expect(saveLordWin("nerd",1)).toBe(true);expect(saveLordWin("nerd",1)).toBe(true);expect(readLordWins("nerd")).toEqual([1]);expect(readLordWins("hacker")).toEqual([]);saveLordDraft("nerd",2,{attempt:2,answers:[0,1],selected:2});expect(readLordDraft("nerd",2)).toEqual({attempt:2,answers:[0,1],selected:2});expect(readLordDraft("hacker",2).answers).toEqual([]);}finally{Object.defineProperty(globalThis,"localStorage",{configurable:true,value:original});}
 });
});
