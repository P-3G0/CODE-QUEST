import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createServer } from "vite";
const vite=await createServer({server:{middlewareMode:true},appType:"custom"});
const directory=mkdtempSync(join(tmpdir(),"codequest-final-"));
let count=0;
try{
 const { TOPIC_ORDER, practiceProgram, matchesPractice }=await vite.ssrLoadModule("/src/learning/pythonModules.ts");
 const { addedQuestions, questionsForTopic }=await vite.ssrLoadModule("/src/learning/questionBank.ts");
 const { finalPractice, examQuestions, EXAM_PASS }=await vite.ssrLoadModule("/src/learning/finalExamLogic.ts");
 const { MISSION_SCENARIOS }=await vite.ssrLoadModule("/src/learning/missionContract.ts");
 const { CHARACTER_IDS }=await vite.ssrLoadModule("/src/game/characters.ts");
 const { heroAtlasFile, heroPortraitFile }=await vite.ssrLoadModule("/src/game/evolution.ts");
 const run=code=>{const r=spawnSync("python3",["-c",code],{cwd:directory,encoding:"utf8",timeout:5000});assert.equal(r.status,0,r.stderr+"\n"+code);count++;return r.stdout.trim();};
 for(const topic of TOPIC_ORDER){
  const scenario=MISSION_SCENARIOS[topic];
  for(const a of [scenario.presenter,scenario.miniBoss])assert.ok(existsSync("public/assets/characters/"+a.atlas),a.atlas);
  for(const q of addedQuestions(topic)){
   assert.equal(new Set(q.options).size,4);
   if(q.code)assert.equal(run(q.code),q.options[q.correctIndex],topic+" "+q.question);
  }
  for(const runId of [0,1,7,13,22])for(const attempt of [0,1,3,8]){
   const qs=questionsForTopic(topic,runId,attempt);
   assert.equal(qs.length,20);
   for(const q of qs){assert.equal(new Set(q.options).size,4);assert.ok(q.correctIndex>=0&&q.correctIndex<4);}
  }
 }
 for(const id of CHARACTER_IDS)for(const stage of [2,3,4,5]){
  for(const file of [heroAtlasFile(id,stage),heroPortraitFile(id,stage)])assert.ok(existsSync("public/assets/characters/"+file),file);
 }
 for(const seed of [0,1,7,13,22]){
  const p=finalPractice(seed);
  assert.equal(p.cases.length,10);
  assert.ok(matchesPractice(run(practiceProgram(p.solution,p)),p));
  const qs=examQuestions(seed);
  assert.equal(qs.length,30);
  assert.equal(EXAM_PASS,27);
  for(const topic of TOPIC_ORDER)assert.equal(qs.filter(q=>q.topic===topic).length,2);
 }
 console.log("PASS",count,"new executable quiz traces and final practical programs; all 30 unique NPC atlases and 32 hero evolution files exist.");
}finally{rmSync(directory,{recursive:true,force:true});await vite.close();}
