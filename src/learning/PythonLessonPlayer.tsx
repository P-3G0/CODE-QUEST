import {useEffect,useState} from "react";
import type {Topic} from "./conditions";
import traceData from "./pythonLessonTraces.json";
import {PythonPlayground} from "./LessonPlayground";
import {InlineConcepts} from "./TeachingContent";
import "./pythonLessonPlayer.css";

type Step={line:number;event:string;scope:string;variables:{name:string;value:string;type:string}[];output:string;detail?:string|null};
type Demo={title:string;code:string;expected:string;points:string[];input?:string;experiment?:string;steps:Step[]};
function describe(step:Step,code:string):string{
 if(step.event==="finish")return "Il programma è terminato. Le variabili e l'output mostrano lo stato finale.";
 if(step.event==="exception")return "Python ha sollevato "+(step.detail??"un'eccezione")+". Può proseguire se trova un gestore except adatto.";
 if(step.event==="return")return step.detail!=null?"La funzione o il generatore consegna il valore "+step.detail+".":"Il blocco di codice restituisce il controllo al chiamante.";
 const line=code.trim();
 if(/^if |^elif |^while /.test(line))return "Python valuta la condizione. La prossima riga eseguita dipenderà dal suo valore.";
 if(/^for /.test(line))return "Python richiede il prossimo elemento del ciclo. Se non ce ne sono altri, esce dal ciclo.";
 if(/^print\(/.test(line))return "Python calcola gli argomenti di print e li aggiunge all'output.";
 if(/^def |^async def /.test(line))return "Python incontra una definizione di funzione. Il corpo viene eseguito quando viene chiamata.";
 if(/^class /.test(line))return "Python costruisce la classe e ne esegue le definizioni.";
 if(/^return\b|^yield\b/.test(line))return "Python valuta l'espressione prima di consegnarne il valore.";
 if(/^import |^from /.test(line))return "Python importa i nomi necessari dal modulo indicato.";
 if(/^try:/.test(line))return "Python entra nel blocco da controllare per eventuali eccezioni.";
 if(/^except /.test(line))return "Python verifica se questo gestore corrisponde all'eccezione sollevata.";
 if(/^with /.test(line))return "Python entra o esce dal contesto gestito da with.";
 if(/^[A-Za-z_]\w*\s*(?:[+*/-]?=)(?!=)/.test(line))return "Python valuta il lato destro e aggiorna la variabile. Il nuovo valore sarà visibile al passaggio successivo.";
 return "Python esegue l'istruzione evidenziata. Osserva il prossimo passaggio per vedere cosa cambia.";
}

export type PythonLessonPosition={example:number;step:number};
export function normalisePythonLessonPosition(topic:Topic,position:unknown):PythonLessonPosition{
 const p=position as Partial<PythonLessonPosition>|null|undefined;
 const demos=traceData[topic] as Demo[];
 if(!p||!Number.isInteger(p.example)||p.example!<0||p.example!>=demos.length)return {example:0,step:0};
 return {example:p.example!,step:Number.isInteger(p.step)&&p.step!>=0&&p.step!<demos[p.example!].steps.length?p.step!:0};
}
export default function PythonLessonPlayer({topic,position,onPosition}:{topic:Topic;position?:PythonLessonPosition;onPosition?:(p:PythonLessonPosition)=>void}){
 const demos=traceData[topic] as Demo[];
 const [initial]=useState(()=>normalisePythonLessonPosition(topic,position));
 const [ex,setEx]=useState(initial.example),[index,setIndex]=useState(initial.step),[playing,setPlaying]=useState(false);
 // Store deliberate navigation and the end of playback; autoplay itself does not
 // create a cloud write for every frame.
 useEffect(()=>{if(!playing)onPosition?.({example:ex,step:index});},[playing,ex,index,onPosition]);
 const practice=demos.find(d=>d.experiment)!;
 const demo=demos[ex],step=demo.steps[index],last=index===demo.steps.length-1;
 const lines=demo.code.split("\n");
 const previous=demo.steps[index-1];
 const nextExample=(n:number)=>{setPlaying(false);setEx(n);setIndex(0);};
 useEffect(()=>{
  if(!playing)return;
  if(last){setPlaying(false);return;}
  const timer=window.setTimeout(()=>setIndex(i=>Math.min(i+1,demo.steps.length-1)),1700);
  return ()=>window.clearTimeout(timer);
 },[playing,index,last,demo.steps.length]);
 const next=()=>{setPlaying(false);if(last&&ex<demos.length-1)nextExample(ex+1);else if(!last)setIndex(i=>i+1);};
 const back=()=>{setPlaying(false);if(index>0)setIndex(i=>i-1);else if(ex>0){setEx(ex-1);setIndex(demos[ex-1].steps.length-1);}};
 const toggle=()=>{if(playing){setPlaying(false);return;}if(last)setIndex(0);setPlaying(true);};
 return <section className="python-lesson-player" aria-label="Lezione Python interattiva">
  <header className="python-lesson-head">
   <h3>{demo.title}</h3>
   <label>Esempio {ex+1} di {demos.length}<select aria-label="Indice degli esempi Python" value={ex} onChange={e=>nextExample(Number(e.target.value))}>{demos.map((d,i)=><option value={i} key={i}>{i+1}. {d.title}</option>)}</select></label>
  </header>
  <ul className="python-lesson-concepts">{demo.points.map((p,i)=><li key={i}><InlineConcepts text={p}/></li>)}</ul>
  {demo.input&&<p className="python-lesson-input">Dato inserito dall'utente: <code>{demo.input.trim()}</code></p>}
  <div className="python-lesson-controls">
   <div className="python-lesson-progress"><strong>Passaggio {index+1} di {demo.steps.length}</strong><progress max={demo.steps.length} value={index+1} aria-label="Avanzamento esempio"/></div>
   <div className="python-lesson-buttons">
    <button className="scene-back" disabled={index===0&&ex===0} onClick={back}>← Indietro</button>
    <button className="scene-back" onClick={toggle}>{playing?"❚❚ Pausa":"▶ Riproduci"}</button>
    <button className="mission-primary" disabled={last&&ex===demos.length-1} onClick={next}>{last?"Prossimo esempio →":"Avanti →"}</button>
   </div>
  </div>
  <div className="python-lesson-step" aria-live={playing?"off":"polite"}>
   <strong>{step.event==="finish"?"Risultato finale":step.event==="exception"?"Eccezione":step.event==="return"?"Valore consegnato":"Prossima istruzione · riga "+step.line}</strong>
   <p>{describe(step,lines[step.line-1]??"")}</p>
  </div>
  <div className="python-trace-code" role="region" aria-label="Codice Python con riga evidenziata">
   {lines.map((line,i)=><div className={"python-trace-line"+(step.line===i+1&&step.event!=="finish"?" is-current":"")} key={i}><span aria-hidden="true">{i+1}</span><code>{line||" "}</code></div>)}
  </div>
  <div className="python-trace-state">
   <section aria-label="Stato delle variabili"><h4>Variabili {step.scope==="<module>"?"del programma":"· "+step.scope}</h4>
    {step.variables.length?<div className="python-var-list">{step.variables.map(v=><div key={v.name} className={"python-var"+(previous?.scope===step.scope&&previous.variables.some(p=>p.name===v.name&&p.value===v.value)?"":" changed")}><code>{v.name}</code><span>{v.value}</span><small>{v.type}</small></div>)}</div>:<p className="python-trace-empty">Nessun valore semplice ancora visibile in questo blocco.</p>}
   </section>
   <section aria-label="Output accumulato"><h4>Output</h4><pre className="python-output">{step.output||"Nessuna stampa"}</pre></section>
  </div>
  <PythonPlayground key={topic} initial={practice.code} experiment={practice.experiment!}/>
 </section>;
}
