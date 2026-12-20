import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {EXTRA_TOPIC_IDS,PYTHON_MODULES,practiceProgram,matchesPractice,expectedPracticeOutput} from "../src/learning/pythonModules.ts";
import {moduleQuestions} from "../src/learning/pythonQuiz.ts";
function run(code){const r=spawnSync("python3",["-c",code],{encoding:"utf8",timeout:5000});assert.equal(r.status,0,r.stderr+"\n"+code);return r.stdout.trim();}
let count=0;
for(const id of EXTRA_TOPIC_IDS){
 for(const seed of [0,1,7,16]){
  const m=PYTHON_MODULES[id];
  for(const practice of Object.values(m.practices(seed))){
   const out=run(practiceProgram(practice.solution,practice));
   assert.ok(matchesPractice(out,practice),id+" "+practice.title+" expected "+expectedPracticeOutput(practice)+" actual "+out);
   count++;
  }
  for(const attempt of [0,1,2]){
   const questions=moduleQuestions(id,seed,attempt);
   assert.equal(questions.length,20);
   assert.deepEqual(questions,moduleQuestions(id,seed,attempt));
   for(const q of questions){
    assert.equal(new Set(q.options).size,4);
    if(q.code){const output=run(q.code);assert.equal(output,q.options[q.correctIndex],id+" "+q.code);count++;}
   }
   if(attempt)assert.notDeepEqual(questions,moduleQuestions(id,seed,attempt-1));
  }
 }
 console.log("PASS",id);
}
console.log("PASS",count,"Python programs and quiz traces");
