import {describe,expect,it,vi} from "vitest";
import {ADVANCED_TOPIC_IDS,ADVANCED_MODULES} from "./advancedModules";
import {ALL_TOPIC_ORDER} from "./pythonModules";
import {advancedQuestions} from "./advancedQuiz";
import {TIER_IDS,TIER_LENGTH,TIER_PASS,TIER_TOPICS} from "./tierExamRules";
import {tierQuestions,tierPractice,saveTierCertificate,readTierCertificate,readTierDraft,saveTierDraft} from "./tierExamLogic";
import {emptyExamDraft,saveExamCertificate,readExamCertificate} from "./finalExamLogic";
describe("Python extension",()=>{
 it("covers all 31 topics without replacing the 15 foundation topics",()=>{
  expect(ALL_TOPIC_ORDER).toHaveLength(31);
  expect(new Set(ALL_TOPIC_ORDER).size).toBe(31);
  expect(ADVANCED_TOPIC_IDS).toHaveLength(16);
  for(const id of ADVANCED_TOPIC_IDS){
   const qs=advancedQuestions(id,0,0);
   expect(qs).toHaveLength(20);
   expect(qs).not.toEqual(advancedQuestions(id,0,1));
   for(const difficulty of ["Base","Intermedio","Applicazione","Avanzato"])expect(qs.filter(q=>q.difficulty===difficulty)).toHaveLength(5);
   for(const q of qs){expect(new Set(q.options).size).toBe(4);expect(q.correctIndex).toBeGreaterThanOrEqual(0);expect(q.correctIndex).toBeLessThan(4);}
   expect(ADVANCED_MODULES[id].practices(0).autonomous.cases.length).toBeGreaterThanOrEqual(4);
  }
 });
 it("requires 90% and covers each module in separate exams",()=>{
  for(const t of TIER_IDS){
   const qs=tierQuestions(t,2);
   expect(qs).toHaveLength(TIER_LENGTH(t));
   expect(TIER_PASS(t)).toBe(t==="general"?36:18);
   expect(new Set(qs.map(q=>q.topic))).toEqual(new Set(t==="general"?ALL_TOPIC_ORDER:TIER_TOPICS[t]));
   expect(tierPractice(t,0).cases).toHaveLength(10);
   expect(tierPractice(t,0).cases).not.toEqual(tierPractice(t,1).cases);
  }
 });
 it("preserves foundation certificates and saves separate drafts and awards",()=>{
  const data=new Map<string,string>();
  vi.stubGlobal("localStorage",{getItem:(k:string)=>data.get(k)??null,setItem:(k:string,v:string)=>data.set(k,v)});
  try{const base=saveExamCertificate("nerd",27);expect(saveTierCertificate("nerd","intermediate",17)).toBeNull();
   expect(saveTierCertificate("nerd","intermediate",18)?.score).toBe(18);
   expect(readTierCertificate("nerd","expert")).toBeNull();
   expect(readTierCertificate("hacker","intermediate")).toBeNull();
   expect(readExamCertificate("nerd")).toEqual(base);
   const d={...emptyExamDraft(2),answers:[1,2],code:"print(1)"};
   expect(saveTierDraft("nerd","expert",d)).toBe(true);
   expect(readTierDraft("nerd","expert")).toEqual(d);
  }finally{vi.unstubAllGlobals();}
 });
});
