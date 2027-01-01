import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {createServer} from "vite";
const vite=await createServer({server:{middlewareMode:true},appType:"custom"});
try {
 const {SQL_MISSIONS}=await vite.ssrLoadModule("/src/learning/sqlCurriculum.ts");
 const {sqlPracticeExample}=await vite.ssrLoadModule("/src/learning/sqlPracticeExamples.ts");
 const {buildSqlProgram}=await vite.ssrLoadModule("/src/learning/sqlRunner.ts");
 const {demoRows,demoCategories}=await vite.ssrLoadModule("/src/learning/sqlLessonData.ts");
 for(const m of SQL_MISSIONS){
  const example=sqlPracticeExample(m),dataset={rows:demoRows(m),categories:demoCategories},task={prompt:"Laboratorio",query:example.query};
  assert.ok(example.concept&&example.warning&&example.experiment,m.id);
  const run=query=>{
   const r=spawnSync("python3",["-c",buildSqlProgram(m,query,task,[],dataset)],{encoding:"utf8",timeout:10000});
   assert.equal(r.status,0,r.stderr);return JSON.parse(r.stdout)[0];
  };
  const original=run(example.query);
  assert.ok(original.pass&&!original.error&&original.rows.length>0,m.id+" example "+JSON.stringify(original));
  const read=run("SELECT COUNT(*) AS totale FROM "+m.table);
  assert.deepEqual(read.rows,[[5]],m.id+" exact demonstration data");
  const invalid=run("SELECT nonexistent FROM "+m.table);
  assert.ok(invalid.error,m.id+" invalid query");
  const write=run("DELETE FROM "+m.table);
  assert.ok(write.error,m.id+" read-only guard");
 }
 console.log("PASS 12 independent SQL practice examples, exact demo data, read-only and error cases");
}finally{await vite.close();}
