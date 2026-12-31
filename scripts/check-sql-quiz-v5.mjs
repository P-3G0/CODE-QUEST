import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {createServer} from "vite";
const vite=await createServer({server:{middlewareMode:true},appType:"custom"});
try {
 const {SQL_MISSIONS,SQL_QUIZ_VERSION,sqlQuestions,sqlExamQuestions}=await vite.ssrLoadModule("/src/learning/sqlCurriculum.ts");
 const {sqlReadCases,sqlClauseSolutions}=await vite.ssrLoadModule("/src/learning/sqlQuizV5.ts");
 assert.equal(SQL_QUIZ_VERSION,5);
 const cases=[],clauses=[];
 for(const m of SQL_MISSIONS){
   const initial=sqlReadCases(m,0)[0];
   clauses.push({...initial,solutions:sqlClauseSolutions(m)});
   for(let a=0;a<14;a++){
     const qs=sqlQuestions(m,a);
     assert.equal(qs.length,20);
     assert.deepEqual(qs,sqlQuestions(m,a,5));
     for(const kind of ["concept","read","complete","debug","puzzle"])assert.equal(qs.filter(q=>q.kind===kind).length,4,m.id+" "+kind);
     const reads=sqlReadCases(m,a);
     assert.equal(reads.length,4);
     for(const c of reads){assert.equal(c.question.options[c.question.correctIndex],c.expected);assert.ok(qs.some(q=>q.question===c.question.question&&q.code===c.query));cases.push(c);}
     for(let v=1;v<=4;v++)assert.equal(sqlQuestions(m,a,v).length,20);
   }
 }
 for(let a=0;a<14;a++) assert.deepEqual(sqlExamQuestions(a,5),sqlExamQuestions(a,4));
 const driver=`
import json,sqlite3,sys
data=json.load(sys.stdin)
def db(c):
    con=sqlite3.connect(':memory:')
    t='"'+c['table'].replace('"','""')+'"'
    con.execute(f'CREATE TABLE {t}(id INTEGER,nome TEXT,categoria_id INTEGER,quantita INTEGER,valore INTEGER,stato TEXT)')
    con.execute('CREATE TABLE categorie(id INTEGER,nome TEXT)')
    con.executemany(f'INSERT INTO {t} VALUES (:id,:nome,:categoria_id,:quantita,:valore,:stato)',c['rows'])
    con.executemany('INSERT INTO categorie VALUES (:id,:nome)',c['categories'])
    return con
def show(v):
    return 'NULL' if v is None else str(v)
for c in data['cases']:
    with db(c) as con:
        cur=con.execute(c['query'])
        rows=cur.fetchall()
        mode=c['mode']
        actual=str(len(rows)) if mode=='count' else str(len(cur.description)) if mode=='column-count' else ' | '.join(k[0] for k in cur.description) if mode=='columns' else ', '.join(' | '.join(map(show,row)) for row in rows) or 'Nessuna riga'
        assert actual==c['expected'],(c['table'],c['query'],actual,c['expected'])
for c in data['clauses']:
    with db(c) as con:
        for q in c['solutions']: con.execute(q).fetchall()
print('PASS',len(data['cases']),'SQL result questions and',sum(len(c['solutions']) for c in data['clauses']),'correct clause solutions')
`;
 const r=spawnSync("python3",["-c",driver],{input:JSON.stringify({cases,clauses}),encoding:"utf8",timeout:20000});
 assert.equal(r.status,0,r.stderr);console.log(r.stdout.trim());
} finally {await vite.close();}
