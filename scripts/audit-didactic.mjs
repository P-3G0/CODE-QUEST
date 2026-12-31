// Reproducible sample of the current question banks, with no player data.
// Run: node scripts/audit-didactic.mjs
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {createServer} from "vite";

const vite=await createServer({server:{middlewareMode:true},appType:"custom"});
const rows=[];
const key=q=>[q.question,q.code??"",q.puzzle?.solution??""].join("|").replace(/\s+/g," ").trim();
function audit(course,id,get,total=20){
  const sets=Array.from({length:6},(_,a)=>get(a));
  const keys=sets.map(s=>s.map(key));
  let duplicates=0,overlap=0,maxSame=0,puzzles=0;
  const explanations=[];
  for(const [a,qs] of sets.entries()){
    assert.equal(qs.length,total,course+" "+id+" length");
    assert.deepEqual(qs,get(a),course+" "+id+" deterministic draft");
    duplicates+=total-new Set(keys[a]).size;
    const hist=new Map();
    for(const q of qs){
      assert.ok(q.question.trim()&&q.explanation.trim(),course+" "+id+" missing teaching content");
      hist.set(q.question,(hist.get(q.question)??0)+1);
      if(q.puzzle){puzzles++;assert.ok(q.puzzle.solution.trim(),id+" empty puzzle");}
      else{
        assert.equal(q.options.length,course==="Python"?4:3,id+" answer count");
        assert.equal(new Set(q.options).size,q.options.length,id+" duplicate answers");
        assert.ok(Number.isInteger(q.correctIndex)&&q.correctIndex>=0&&q.correctIndex<q.options.length,id+" invalid answer index");
      }
      explanations.push(q.explanation.split(/\s+/).length);
    }
    maxSame=Math.max(maxSame,...hist.values());
    if(a)overlap+=keys[a].filter(x=>keys[a-1].includes(x)).length;
    if(course==="Python")for(const level of ["Base","Intermedio","Applicazione","Avanzato"])
      assert.equal(qs.filter(q=>q.difficulty===level).length,5,id+" difficulty balance");
    assert.equal(qs.filter(q=>q.puzzle).length,total===20?4:0,id+" puzzle count");
  }
  rows.push({course,id,questions:sets.length*total,unique:new Set(keys.flat()).size,duplicates,repeatNext:Math.round(overlap/5*10)/10,maxSame,puzzles:puzzles/6,medianExplanationWords:explanations.sort((a,b)=>a-b)[Math.floor(explanations.length/2)]});
}
try{
  const {ALL_TOPIC_ORDER}=await vite.ssrLoadModule("/src/learning/pythonModules.ts");
  const {questionsForTopic}=await vite.ssrLoadModule("/src/learning/questionBank.ts");
  const {SQL_MISSIONS,sqlQuestions,sqlExamQuestions}=await vite.ssrLoadModule("/src/learning/sqlCurriculum.ts");
  const {sqlDemos,demoRows,demoCategories}=await vite.ssrLoadModule("/src/learning/sqlLessonData.ts");
  for(const id of ALL_TOPIC_ORDER)audit("Python",id,a=>questionsForTopic(id,0,a));
  for(const m of SQL_MISSIONS)audit("SQL",m.id,a=>sqlQuestions(m,a));
  audit("SQL","final-exam",a=>sqlExamQuestions(a),30);
  console.table(rows);
  for(const row of rows.filter(r=>r.course==="SQL"&&r.id!=="final-exam")){
    assert.equal(row.duplicates,0,row.id+" SQL duplicate questions");
    assert.ok(row.repeatNext<=8,row.id+" SQL consecutive overlap: "+row.repeatNext);
  }
  const demos=SQL_MISSIONS.flatMap(m=>sqlDemos(m).map(d=>({
    mission:m.id,title:d.title,table:m.table,rows:demoRows(m),categories:demoCategories,query:d.query,expected:d.steps.at(-1).table
  })));
  const driver=`
import collections,json,re,sqlite3,sys
demos=json.load(sys.stdin)
for d in demos:
    con=sqlite3.connect(':memory:')
    t='"'+d['table'].replace('"','""')+'"'
    con.execute(f'CREATE TABLE {t}(id INTEGER,nome TEXT,categoria_id INTEGER,quantita INTEGER,valore INTEGER,stato TEXT)')
    con.execute('CREATE TABLE categorie(id INTEGER,nome TEXT)')
    con.executemany(f'INSERT INTO {t} VALUES (:id,:nome,:categoria_id,:quantita,:valore,:stato)',d['rows'])
    con.executemany('INSERT INTO categorie VALUES (:id,:nome)',d['categories'])
    cur=con.execute(d['query'])
    actual=[list(r) for r in cur.fetchall()]
    expected=d['expected']['rows']
    assert [c[0] for c in cur.description]==d['expected']['columns'],d['title']+' columns'
    # Only an outer ORDER BY promises display order; otherwise compare multisets.
    if re.search(r'(?im)^ORDER BY ',d['query']):
        assert actual==expected,(d['title'],actual,expected)
    else:
        assert collections.Counter(map(tuple,actual))==collections.Counter(map(tuple,expected)),d['title']
    con.close()
print('PASS',len(demos),'SQL lesson snapshots')
`;
  const r=spawnSync("python3",["-c",driver],{input:JSON.stringify(demos),encoding:"utf8",timeout:10000});
  assert.equal(r.status,0,r.stderr);console.log(r.stdout.trim());
  const dup=rows.reduce((n,r)=>n+r.duplicates,0);
  // Current known debt: report, but do not claim perfect diversity or break
  // an existing save. Tighten this gate as each versioned bank is improved.
  assert.ok(dup<=17,"More exact repeats than the 31/12/2026 audit baseline: "+dup);
  console.log("PASS",rows.reduce((n,r)=>n+r.questions,0),"sampled questions; known duplicate instances:",dup);
}finally{await vite.close();}
