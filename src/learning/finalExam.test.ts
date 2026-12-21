import {describe,expect,it,vi} from "vitest";
import {TOPIC_ORDER,EXTRA_TOPIC_IDS} from "./pythonModules";
import {questionsForTopic,addedQuestions,legacyQuestions,EXTRA_BANK_SIZE} from "./questionBank";
import {EXAM_LENGTH,EXAM_PASS,examQuestions,examScore,passedExamTheory,finalPractice,readExamCertificate,saveExamCertificate,readExamDraft,saveExamDraft,emptyExamDraft} from "./finalExamLogic";
import {careerSnapshot} from "../game/career";
import {evolutionStage,heroAtlasFile,heroPortraitFile,heroWalkFrames} from "../game/evolution";
import {CHARACTER_IDS} from "../game/characters";

describe("versioned and varied question bank",()=>{
 it("adds eight authored questions per topic and selects balanced difficulty",()=>{
  expect(EXTRA_BANK_SIZE).toBe(120);
  for(const topic of TOPIC_ORDER){
   expect(addedQuestions(topic)).toHaveLength(8);
   for(const run of [0,1,7,23])for(const attempt of [0,1,3]){
    const q=questionsForTopic(topic,run,attempt);
    expect(q).toHaveLength(20);
    expect(q).toEqual(questionsForTopic(topic,run,attempt));
    expect(q).not.toEqual(questionsForTopic(topic,run,attempt+1));
    expect(questionsForTopic(topic,run,attempt,1)).toEqual(legacyQuestions(topic,run,attempt));
    for(const level of ["Base","Intermedio","Applicazione","Avanzato"])expect(q.filter(x=>x.difficulty===level)).toHaveLength(5);
    for(const item of q){expect(item.options).toHaveLength(4);expect(new Set(item.options).size).toBe(4);expect(item.correctIndex).toBeGreaterThanOrEqual(0);expect(item.correctIndex).toBeLessThan(4);expect(item.explanation.trim()).not.toBe("");}
   }
  }
 });
});
describe("Python final exam",()=>{
 it("covers all fifteen topics twice and enforces 90%",()=>{
  const questions=examQuestions(0);
  expect(questions).toHaveLength(EXAM_LENGTH);
  for(const topic of TOPIC_ORDER)expect(questions.filter(x=>x.topic===topic)).toHaveLength(2);
  expect(questions).not.toEqual(examQuestions(1));
  const good=questions.map(x=>x.correctIndex);
  const wrong=(good.map((a,i)=>i<4?(a+1)%4:a));
  expect(examScore(good,questions)).toBe(30);
  expect(passedExamTheory(wrong,questions)).toBe(false);
  expect(passedExamTheory(good.slice(0,29),questions)).toBe(false);
  expect(passedExamTheory(good.map((a,i)=>i<30-EXAM_PASS?(a+1)%4:a),questions)).toBe(true);
  expect(finalPractice(0).cases).toHaveLength(10);
  expect(finalPractice(0).cases).not.toEqual(finalPractice(1).cases);
 });
 it("saves a single certificate per hero only at passing scores, preserves drafts",()=>{
  const data=new Map<string,string>();
  vi.stubGlobal("localStorage",{getItem:(k:string)=>data.get(k)??null,setItem:(k:string,v:string)=>data.set(k,v)});
  try{expect(readExamCertificate("nerd")).toBeNull();expect(saveExamCertificate("nerd",26)).toBeNull();
   const c=saveExamCertificate("nerd",27);expect(c?.score).toBe(27);
   expect(saveExamCertificate("nerd",30)).toEqual(c);expect(readExamCertificate("hacker")).toBeNull();
   const d={...emptyExamDraft(2),answers:[1,2],code:"print(1)"};expect(saveExamDraft("hacker",d)).toBe(true);expect(readExamDraft("hacker")).toEqual(d);
  }finally{vi.unstubAllGlobals();}
 });
 it("unlocks the exam only after all mission trophies, awards 250 XP once and final evolution",()=>{
  const won={xp:100,bossDone:true}, no={xp:0,bossDone:false};
  const all=Object.fromEntries(EXTRA_TOPIC_IDS.map(t=>[t,won]));
  expect(careerSnapshot(won,won,won,false,all).examUnlocked).toBe(false);
  expect(careerSnapshot(won,won,no,true,all).examUnlocked).toBe(false);
  expect(careerSnapshot(won,won,won,true,all)).toMatchObject({examUnlocked:true,certified:false,evolution:4,xp:1650});
  expect(careerSnapshot(won,won,won,true,all,true)).toMatchObject({examUnlocked:true,certified:true,evolution:5,xp:1900});
  expect(careerSnapshot(no,won,won,true,all,true)).toMatchObject({certified:false,examUnlocked:false});
 });
 it("maps five visible stages and real walking files",()=>{
  expect([evolutionStage(0,false,false),evolutionStage(3,true,false),evolutionStage(7,true,false),evolutionStage(12,true,false),evolutionStage(15,true,true)]).toEqual([1,2,3,4,5]);
  for(const id of CHARACTER_IDS)for(const stage of [2,3,4,5] as const){
   expect(heroAtlasFile(id,stage)).toBe(id+"/evolution-"+stage+".webp");
   expect(heroPortraitFile(id,stage)).toBe(id+"/evolution-"+stage+"-portrait.webp");
   expect(heroWalkFrames(stage)).toEqual([1,2,3,2]);
  }
 });
});
