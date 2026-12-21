import {describe,expect,it} from "vitest";
import {EXTRA_TOPIC_IDS,TOPIC_ORDER,PYTHON_MODULES} from "./pythonModules";
import {moduleQuestions} from "./pythonQuiz";
import {MISSION_SCENARIOS,validateMissionScenario} from "./missionContract";
import {careerSnapshot} from "../game/career";
describe("complete Python course",()=>{
 it("binds 15 unique topics, scenarios, worlds and rewards",()=>{
 expect(TOPIC_ORDER).toHaveLength(15);
 expect(new Set(TOPIC_ORDER.map(t=>MISSION_SCENARIOS[t].worldId)).size).toBe(15);
 for(const t of TOPIC_ORDER)expect(validateMissionScenario(MISSION_SCENARIOS[t])).toBe(true);
 const won={xp:100,bossDone:true};
 const career=careerSnapshot(won,won,won,true,Object.fromEntries(EXTRA_TOPIC_IDS.map(t=>[t,won])));
 expect(career.xp).toBe(1650);
 expect(career.trophies).toHaveLength(16);
 expect(career.rank).toBe("Pronto per l’esame");
 expect(career.examUnlocked).toBe(true);
 expect(career.certified).toBe(false);
 const certified=careerSnapshot(won,won,won,true,Object.fromEntries(EXTRA_TOPIC_IDS.map(t=>[t,won])),true);
 expect(certified).toMatchObject({xp:1900,evolution:5,certified:true,rank:"Python completato"});
 });
 it("provides deterministic but varied quizzes and progressively difficult 20-item sets",()=>{
 for(const t of EXTRA_TOPIC_IDS){
 const q=moduleQuestions(t,0,0);
 expect(q).toHaveLength(20);
 expect(q).toEqual(moduleQuestions(t,0,0));
 expect(q).not.toEqual(moduleQuestions(t,1,0));
 expect(q).not.toEqual(moduleQuestions(t,0,1));
 expect(q.filter(x=>x.difficulty==="Avanzato")).toHaveLength(5);
 const m=PYTHON_MODULES[t];
 expect(m.practices(0).autonomous.cases.length).toBeGreaterThanOrEqual(4);
 expect(m.practices(0).boss.cases.length).toBeGreaterThanOrEqual(6);
 }
 });
});
