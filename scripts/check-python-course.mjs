import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {mkdtempSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {EXTRA_TOPIC_IDS,PYTHON_MODULES,practiceProgram,matchesPractice,expectedPracticeOutput} from "../src/learning/pythonModules.ts";
import {moduleQuestions} from "../src/learning/pythonQuiz.ts";
function run(code){const r=spawnSync("python3",["-c",code],{encoding:"utf8",timeout:5000});assert.equal(r.status,0,r.stderr+"\n"+code);return r.stdout.trim();}
let count=0;
const lessonDir=mkdtempSync(join(tmpdir(),"codequest-lessons-"));
try {
 for(const [id,module] of Object.entries(PYTHON_MODULES))for(const lesson of module.lessons){
  const r=spawnSync("python3",["-c",lesson.example],{encoding:"utf8",input:"4\n",cwd:lessonDir,timeout:5000});
  assert.equal(r.status,0,id+" "+lesson.title+" "+r.stderr);
  assert.equal(r.stdout.trim(),lesson.result.replace(/^Con input 4: /,"").trim(),id+" "+lesson.title);
  count++;
 }
}finally{rmSync(lessonDir,{recursive:true,force:true});}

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
