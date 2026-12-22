import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {existsSync,mkdtempSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {createServer} from "vite";
const vite=await createServer({server:{middlewareMode:true},appType:"custom"});
const directory=mkdtempSync(join(tmpdir(),"cq-extension-"));
let count=0;
try{
 const {ADVANCED_MODULES,ADVANCED_TOPIC_IDS}=await vite.ssrLoadModule("/src/learning/advancedModules.ts");
 const {practiceProgram,expectedPracticeOutput}=await vite.ssrLoadModule("/src/learning/pythonModules.ts");
 const {advancedQuestions}=await vite.ssrLoadModule("/src/learning/advancedQuiz.ts");
 const {tierPractice,tierQuestions}=await vite.ssrLoadModule("/src/learning/tierExamLogic.ts");
 const {TIER_IDS,TIER_LENGTH}=await vite.ssrLoadModule("/src/learning/tierExamRules.ts");
 const {MISSION_SCENARIOS,missionWorld}=await vite.ssrLoadModule("/src/learning/missionContract.ts");
 const run=(code,exp,label)=>{
  const driver="import ast,asyncio,inspect\ncode="+JSON.stringify(code)+"\nx=eval(compile(code,'<test>','exec',flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT),{'__name__':'__main__'})\nif inspect.isawaitable(x): asyncio.run(x)";
  const r=spawnSync("python3",["-c",driver],{cwd:directory,encoding:"utf8",timeout:5000});
  assert.equal(r.status,0,label+" "+r.stderr);assert.equal(r.stdout.trim(),exp.trim(),label);count++;
 };
 for(const id of ADVANCED_TOPIC_IDS){
  const m=ADVANCED_MODULES[id],scenario=MISSION_SCENARIOS[id];
  for(const a of [scenario.presenter,scenario.miniBoss])assert.ok(existsSync("public/assets/characters/"+a.atlas),a.atlas);
  for(const room of missionWorld(scenario).rooms)assert.ok(existsSync("public/assets/worlds/"+m.worldId+"/"+room.file),room.file);
  for(const l of m.lessons)run(l.example,l.result,id+" "+l.title);
  for(const seed of [0,1,7,18])for(const p of Object.values(m.practices(seed)))run(practiceProgram(p.solution,p),expectedPracticeOutput(p),id+" "+p.title);
  for(const seed of [0,7])for(const attempt of [0,1]){
   const qs=advancedQuestions(id,seed,attempt);
   assert.equal(qs.length,20);
   for(const q of qs){assert.equal(new Set(q.options).size,4);if(q.code)run(q.code,q.options[q.correctIndex],id+" "+q.question);}
  }
 }
 for(const t of TIER_IDS)for(const seed of [0,1,7,18]){
  assert.equal(tierQuestions(t,seed).length,TIER_LENGTH(t));
  const p=tierPractice(t,seed);assert.equal(p.cases.length,10);
  run(practiceProgram(p.solution,p),expectedPracticeOutput(p),t);
 }
 console.log("PASS",count,"advanced lessons, practice programs, executable quiz traces and tier finals.");
}finally{rmSync(directory,{recursive:true,force:true});await vite.close();}
