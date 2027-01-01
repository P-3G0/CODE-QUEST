import { sqlRows, CATEGORIES, type SqlMission, type SqlTask } from "./sqlCurriculum";
export type SqlCase={pass:boolean;columns:string[];rows:(string|number|null)[][];error?:string;expectedRows:number};
export type SqlRun={ok:true;cases:SqlCase[]}|{ok:false;error:string};
/** Each case is an isolated in-memory SQLite database. Only SELECT/CTE reads are
 * authorized. No user query is executed as Python source. */
export function buildSqlProgram(mission:SqlMission,query:string,task:SqlTask,variants:number[],demo?:{rows:ReturnType<typeof sqlRows>;categories:readonly {id:number;nome:string}[]}){
 const payload={table:mission.table,query,reference:task.query,ordered:!!task.ordered,categories:demo?.categories??CATEGORIES,datasets:demo?[demo.rows]:variants.map(v=>sqlRows(mission,v))};
 return [
 "import sqlite3, json, collections",
 "payload=json.loads("+JSON.stringify(JSON.stringify(payload))+")",
 "results=[]",
 "for dataset in payload['datasets']:",
 "    db=sqlite3.connect(':memory:')",
 "    db.execute('CREATE TABLE '+payload['table']+' (id INTEGER PRIMARY KEY, nome TEXT, categoria_id INTEGER, quantita INTEGER, valore INTEGER, stato TEXT)')",
 "    db.execute('CREATE TABLE categorie (id INTEGER PRIMARY KEY, nome TEXT)')",
 "    db.executemany('INSERT INTO '+payload['table']+' VALUES (?,?,?,?,?,?)', [(r['id'],r['nome'],r['categoria_id'],r['quantita'],r['valore'],r['stato']) for r in dataset])",
 "    db.executemany('INSERT INTO categorie VALUES (?,?)', [(r['id'],r['nome']) for r in payload['categories']])",
 "    expected_cursor=db.execute(payload['reference'])",
 "    expected=expected_cursor.fetchall()",
 "    result={'pass':False,'columns':[],'rows':[],'expectedRows':len(expected)}",
 "    try:",
 "        if not payload['query'].strip(): raise ValueError('Scrivi una query SELECT.')",
 "        db.execute('PRAGMA query_only=ON')",
 "        allowed={sqlite3.SQLITE_SELECT,sqlite3.SQLITE_READ,sqlite3.SQLITE_FUNCTION,getattr(sqlite3,'SQLITE_RECURSIVE',33)}",
 "        db.set_authorizer(lambda op,a,b,c,d: sqlite3.SQLITE_OK if op in allowed and (b or '').lower()!='load_extension' else sqlite3.SQLITE_DENY)",
 "        budget=[0]",
 "        def interrupt():",
 "            budget[0]+=1",
 "            return 1 if budget[0]>5000 else 0",
 "        db.set_progress_handler(interrupt,1000)",
 "        cursor=db.execute(payload['query'])",
 "        if cursor.description is None: raise ValueError('La query deve restituire righe.')",
 "        actual=cursor.fetchmany(301)",
 "        if len(actual)>300: raise ValueError('Troppe righe (limite 300).')",
 "        result['columns']=[d[0] for d in cursor.description]",
 "        result['rows']=actual",
 "        result['pass']=len(cursor.description)==len(expected_cursor.description) and (actual==expected if payload['ordered'] else collections.Counter(actual)==collections.Counter(expected))",
 "    except Exception as e:",
 "        result['error']=str(e)",
 "    finally:",
 "        db.close()",
 "    results.append(result)",
 "print(json.dumps(results,default=str))"
 ].join("\n");
}
export function runSql(worker:Worker,mission:SqlMission,query:string,task:SqlTask,variants:number[],onReady:()=>void):Promise<SqlRun>{
 return new Promise(resolve=>{
  let done=false;let timer=window.setTimeout(()=>finish({ok:false,error:"Avvio SQLite troppo lento. Riprova."}),50000);
  function finish(r:SqlRun){if(done)return;done=true;window.clearTimeout(timer);worker.onmessage=null;worker.onerror=null;resolve(r);}
  worker.onmessage=e=>{
   if(e.data.ready){onReady();window.clearTimeout(timer);timer=window.setTimeout(()=>finish({ok:false,error:"Query interrotta: limite di tempo superato."}),10000);return;}
   if(!e.data.ok){finish({ok:false,error:e.data.error??"Errore SQLite"});return;}
   try{finish({ok:true,cases:JSON.parse(e.data.output) as SqlCase[]});}catch{finish({ok:false,error:"Impossibile leggere il risultato SQL."});}
  };
  worker.onerror=e=>finish({ok:false,error:e.message||"Errore del motore SQLite."});
  worker.postMessage({code:buildSqlProgram(mission,query,task,variants)});
 });
}
