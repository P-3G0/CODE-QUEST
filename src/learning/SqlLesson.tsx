import {useEffect,useLayoutEffect,useRef,useState} from "react";
import type {SqlMission} from "./sqlCurriculum";
import {sqlDemos,type SqlStep} from "./sqlLessonData";
import {SqlCode,SqlTokens} from "./SqlCode";

function AnimatedTable({step,stepIndex}:{step:SqlStep;stepIndex:number}){
 const ref=useRef<HTMLTableSectionElement>(null),previous=useRef(new Map<string,number>());
 useLayoutEffect(()=>{
  const positions=new Map<string,number>();
  const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  for(const node of Array.from(ref.current?.querySelectorAll<HTMLTableRowElement>("tr")??[])){
   const key=node.dataset.rowKey??"",top=node.getBoundingClientRect().top;positions.set(key,top);
   const before=previous.current.get(key);
   if(!reduce&&typeof node.animate==="function") {
    if(before!==undefined&&Math.abs(before-top)>1)node.animate([{transform:"translateY("+(before-top)+"px)",backgroundColor:"#235468"},{transform:"translateY(0)",backgroundColor:""}],{duration:420,easing:"ease-out"});
    else if(before===undefined)node.animate([{opacity:.15,transform:"translateY(6px)"},{opacity:1,transform:"translateY(0)"}],{duration:280,easing:"ease-out"});
   }
  }
  previous.current=positions;
 },[step,stepIndex]);
 const occurrences=new Map<string,number>();
 return <div className="sql-demo-table-wrap"><div className="sql-demo-table-caption"><strong>{stepIndex===0?"Dati di partenza":"Dati dopo questo passaggio"}</strong><span>{step.table.rows.length} {step.table.rows.length===1?"riga":"righe"}</span></div><div className="sql-table-scroll" tabIndex={0}><table className="sql-table sql-demo-table"><thead><tr>{step.table.columns.map((c,i)=><th key={i} className={step.highlight?.includes(c)?"sql-active-cell":""}>{c}</th>)}</tr></thead><tbody ref={ref}>{step.table.rows.map(row=>{const base=JSON.stringify(row),n=occurrences.get(base)??0;occurrences.set(base,n+1);const key=base+":"+n;return <tr key={key} data-row-key={key}>{row.map((v,i)=><td key={i} className={step.highlight?.includes(step.table.columns[i])?"sql-active-cell":""}>{v===null?<em>NULL</em>:String(v)}</td>)}</tr>})}</tbody></table></div>{step.table.rows.length===0&&<p>Nessuna riga corrisponde.</p>}</div>;
}
export default function SqlLesson({mission,compact=false}:{mission:SqlMission;compact?:boolean}){
 const demos=sqlDemos(mission),[demoIndex,setDemoIndex]=useState(0),[stepIndex,setStepIndex]=useState(0),[playing,setPlaying]=useState(false);
 const demo=demos[demoIndex],step=demo.steps[stepIndex],last=stepIndex===demo.steps.length-1;
 useEffect(()=>{if(!playing)return;if(last){setPlaying(false);return;}const timer=window.setTimeout(()=>setStepIndex(i=>i+1),3400);return()=>window.clearTimeout(timer);},[playing,last,stepIndex,demoIndex]);
 const selectDemo=(i:number)=>{setPlaying(false);setDemoIndex(i);setStepIndex(0);};
 const go=(i:number)=>{setPlaying(false);setStepIndex(i);};
 return <section className={"sql-lesson"+(compact?" sql-lesson-compact":"")} aria-label="Lezione SQL interattiva">
  <p className="sql-lesson-intro">Segui il percorso dei dati: la query è scritta nell’ordine della sintassi, ma il database la interpreta secondo un ordine logico diverso. Usa i passaggi o avvia l’animazione.</p>
  <div className="sql-demo-picker" role="group" aria-label="Scegli un esempio">{demos.map((item,i)=><button type="button" className={"scene-back"+(i===demoIndex?" active":"")} aria-pressed={i===demoIndex} onClick={()=>selectDemo(i)} key={item.title}>{item.title}</button>)}</div>
  <div className="sql-demo" key={demoIndex}>
   <div className="sql-demo-goal"><span>OBIETTIVO</span><p>{demo.goal}</p><small>Esempio su cinque record dimostrativi dell’ambientazione; non è il database della prova.</small></div>
   <div className="sql-demo-query" aria-label="Query con clausola attiva">{demo.query.split("\n").map((line,i)=><div className={"sql-demo-line"+(step.lines.includes(i)?" active":"")} key={i}><span aria-hidden="true">{i+1}</span><code><SqlTokens text={line}/></code>{step.lines.includes(i)&&<b aria-label="Clausola in esecuzione">▶</b>}</div>)}</div>
   <div className="sql-demo-step" aria-live="polite">
    <div className="sql-demo-step-top"><span>PASSAGGIO {stepIndex+1}/{demo.steps.length}</span><strong>{step.clause}</strong></div>
    <h3>{step.title}</h3><p>{step.description}</p>
   </div>
   <AnimatedTable step={step} stepIndex={stepIndex}/>
   <div className="sql-demo-controls"><button type="button" className="scene-back" disabled={stepIndex===0} onClick={()=>go(stepIndex-1)}>← Indietro</button><button type="button" className="scene-back" onClick={()=>{if(playing)setPlaying(false);else{if(last)setStepIndex(0);setPlaying(true);}}}>{playing?"❚❚ Pausa":last?"↻ Rivedi":"▶ Riproduci"}</button><button type="button" className="mission-primary" disabled={last} onClick={()=>go(stepIndex+1)}>Avanti →</button></div>
   <div className="sql-demo-progress" aria-label="Passaggi dell’esempio">{demo.steps.map((item,i)=><button type="button" className={i===stepIndex?"active":i<stepIndex?"done":""} aria-current={i===stepIndex?"step":undefined} aria-label={"Passaggio "+(i+1)+": "+item.clause} key={i} onClick={()=>go(i)}>{i+1}</button>)}</div>
   <div className="sql-demo-tip"><strong>Da ricordare</strong><p>{demo.tip}</p></div>
  </div>
  {!compact&&<details className="sql-lesson-recap"><summary>Riepilogo della lezione</summary><p>{mission.lesson}</p><SqlCode text={demo.query}/></details>}
 </section>;
}
