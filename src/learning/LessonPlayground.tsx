import {useEffect,useRef,useState} from "react";
import PythonEditor from "./PythonEditor";
import {buildSqlProgram,type SqlCase} from "./sqlRunner";
import {demoRows,demoCategories} from "./sqlLessonData";
import {sqlPracticeExample} from "./sqlPracticeExamples";
import type {SqlMission} from "./sqlCurriculum";
import "./lessonPlayground.css";

type Reply={ready:true}|{ok:true;output:string}|{ok:false;error:string};
type Result={output?:string;error?:string;table?:SqlCase};
type Props={language:"Python"|"SQL";initial:string;experiment:string;mission?:SqlMission};
function Playground({language,initial,experiment,mission}:Props){
 const [code,setCode]=useState(initial),[result,setResult]=useState<Result|null>(null),[busy,setBusy]=useState(false);
 const active=useRef<Worker|null>(null),timer=useRef<number|undefined>(undefined);
 const clear=()=>{window.clearTimeout(timer.current);active.current?.terminate();active.current=null;};
 const stop=()=>{clear();setBusy(false);};
 useEffect(()=>()=>{window.clearTimeout(timer.current);active.current?.terminate();active.current=null;},[]);
 const run=()=>{
  if(active.current||!code.trim())return;
  setBusy(true);setResult(null);
  let worker:Worker;
  const fail=(message:string)=>{stop();setResult({error:message});};
  try{
   worker=new Worker(new URL("./python.worker.ts",import.meta.url),{type:"module"});
   active.current=worker;
   const finish=(r:Result)=>{if(active.current!==worker)return;stop();setResult(r);};
   worker.onmessage=(event:MessageEvent<Reply>)=>{
    if(active.current!==worker)return;
    const reply=event.data;
    if("ready" in reply){window.clearTimeout(timer.current);timer.current=window.setTimeout(()=>finish({error:"Tempo di esecuzione superato (10 secondi). Controlla il codice e riprova."}),10000);return;}
    if(!reply.ok){finish({error:reply.error});return;}
    if(language==="SQL"){
     try{const item=(JSON.parse(reply.output) as SqlCase[])[0];if(!item)throw new Error();finish(item.error?{error:item.error}:{table:item});}
     catch{finish({error:"Risultato SQL non leggibile. Riprova."});}
    }else finish({output:reply.output.slice(0,20000)+(reply.output.length>20000?"\n… output limitato": "")});
   };
   worker.onerror=event=>finish({error:event.message||"Errore del motore di esecuzione."});
   timer.current=window.setTimeout(()=>finish({error:"Il motore non si è avviato entro 50 secondi. Riprova."}),50000);
   const payload=mission?buildSqlProgram(mission,code,{prompt:"Laboratorio libero",query:initial},[],{rows:demoRows(mission),categories:demoCategories}):code;
   worker.postMessage({code:payload});
  }catch(error){fail(error instanceof Error?error.message:"Impossibile avviare il laboratorio.");}
 };
 return <div className="lesson-playground">
  <p>{experiment}</p>
  <p className="playground-note">Prevedi il risultato, modifica il codice e verifica cosa succede. Nessun voto, nessun XP. I dati della prova sono separati dai progressi del corso.</p>
  {language==="Python"?<PythonEditor value={code} onChange={v=>{setCode(v);setResult(null);}} disabled={busy} label="Codice del laboratorio libero"/>:<textarea className="python-editor" value={code} onChange={e=>{setCode(e.target.value);setResult(null);}} disabled={busy} aria-label="Query del laboratorio libero" spellCheck={false} autoCorrect="off" autoCapitalize="none"/>}
  <div className="playground-controls">
   <button type="button" className="mission-primary" disabled={busy||!code.trim()} onClick={run}>{busy?"Esecuzione…":"▶ Esegui esperimento"}</button>
   <button type="button" className="scene-back" onClick={()=>{stop();setCode(initial);setResult(null);}}>{busy?"Interrompi e ripristina":"Ripristina esempio"}</button>
  </div>
  {result&&<div className="playground-result" aria-live="polite">
   <strong>{result.error?"Da correggere":"Risultato dell’esperimento"}</strong>
   {result.error?<><pre>{result.error}</pre><p>Leggi il messaggio, controlla il codice e riprova. Non perdi nulla.</p></>:result.table?<><div className="sql-table-scroll" tabIndex={0}><table className="sql-table"><thead><tr>{result.table.columns.map((c,i)=><th key={i}>{c}</th>)}</tr></thead><tbody>{result.table.rows.map((r,i)=><tr key={i}>{r.map((v,j)=><td key={j}>{v===null?<em>NULL</em>:String(v)}</td>)}</tr>)}</tbody></table></div><p>{result.table.rows.length} righe. {result.table.rows.length===0?"Nessuna riga corrisponde.":""}</p></>:<pre>{result.output||"(nessuna stampa)"}</pre>}
  </div>}
 </div>;
}
export function PythonPlayground({initial,experiment}:{initial:string;experiment:string}){
 // Pyodide already runs an event loop; the offline trace uses asyncio.run.
 const browserCode=initial.replace(/^asyncio\.run\(main\(\)\)$/m,"await main()");
 return <details className="lesson-experiment">
  <summary>Prova tu · Laboratorio libero</summary>
  <Playground language="Python" initial={browserCode} experiment={experiment}/>
 </details>;
}
export function SqlPlayground({mission}:{mission:SqlMission}){
 const example=sqlPracticeExample(mission);
 return <section className="lesson-practice">
  <details className="lesson-experiment">
   <summary>Prova tu · {example.goal}</summary>
   <p>{example.concept}</p>
   <div className="playground-warning"><strong>Errore da evitare</strong><p>{example.warning}</p></div>
   <details className="playground-data"><summary>Dati dimostrativi · {mission.table} e categorie</summary>
    <div className="sql-table-scroll" tabIndex={0}><table className="sql-table"><thead><tr>{["id","nome","categoria_id","quantita","valore","stato"].map(c=><th key={c}>{c}</th>)}</tr></thead><tbody>{demoRows(mission).map(r=><tr key={r.id}>{[r.id,r.nome,r.categoria_id,r.quantita,r.valore,r.stato].map((v,i)=><td key={i}>{v===null?<em>NULL</em>:String(v)}</td>)}</tr>)}</tbody></table></div>
    <div className="sql-table-scroll" tabIndex={0}><table className="sql-table"><thead><tr><th>id</th><th>nome</th></tr></thead><tbody>{demoCategories.map(r=><tr key={r.id}><td>{r.id}</td><td>{r.nome}</td></tr>)}</tbody></table></div>
   </details>
   <Playground language="SQL" initial={example.query} experiment={example.experiment} mission={mission}/>
  </details>
 </section>;
}
