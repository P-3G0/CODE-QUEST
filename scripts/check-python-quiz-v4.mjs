import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {mkdtempSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {createServer} from "vite";
const vite=await createServer({server:{middlewareMode:true},appType:"custom"});
const directory=mkdtempSync(join(tmpdir(),"cq-quiz-v4-"));
try {
 const {ALL_TOPIC_ORDER}=await vite.ssrLoadModule("/src/learning/pythonModules.ts");
 const {questionsForTopic,QUIZ_BANK_VERSION}=await vite.ssrLoadModule("/src/learning/questionBank.ts");
 const {pythonScenarioCases}=await vite.ssrLoadModule("/src/learning/pythonQuizV4.ts");
 assert.equal(QUIZ_BANK_VERSION,4);
 let count=0,sampled=0;
 for(const topic of ALL_TOPIC_ORDER){
  const cases=pythonScenarioCases(topic);
  assert.equal(cases.length,8);
  for(const c of cases){
   assert.equal(new Set([c.correct,c.other,c.c,c.d]).size,4,topic+" "+c.goal);
   const code=c.code.replace("___",c.correct);
   const r=spawnSync("python3",["-c",code],{cwd:directory,encoding:"utf8",timeout:5000});
   assert.equal(r.status,0,topic+" "+c.goal+"\n"+r.stderr);
   assert.equal(r.stdout.trim(),c.expected.trim(),topic+" "+c.goal);
   count++;
  }
  for(const run of [0,1,7,13,22])for(const attempt of [0,1,3,8]){
   const qs=questionsForTopic(topic,run,attempt);
   assert.deepEqual(qs,questionsForTopic(topic,run,attempt,4));
   assert.equal(qs.length,20);
   for(const kind of ["concept","read","complete","debug","puzzle"])assert.equal(qs.filter(q=>q.kind===kind).length,4,topic+" "+kind);
   for(const level of ["Base","Intermedio","Applicazione","Avanzato"])assert.equal(qs.filter(q=>q.difficulty===level).length,5);
   assert.equal(new Set(qs.map(q=>[q.question,q.code,q.puzzle?.solution].join("|").replace(/\s+/g," "))).size,20,topic+" repeated question");
   for(const q of qs){assert.equal(new Set(q.options).size,4);assert.ok(q.correctIndex>=0&&q.correctIndex<4);}
   for(const version of [1,2,3])assert.equal(questionsForTopic(topic,run,attempt,version).length,20);
   sampled+=qs.length;
  }
 }
 console.log("PASS",count,"Python executable solutions and",sampled,"sampled v4 questions");
}finally{rmSync(directory,{recursive:true,force:true});await vite.close();}
