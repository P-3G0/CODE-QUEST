import {useEffect,useLayoutEffect,useMemo,useRef,useState} from "react";
import type {SqlMission} from "./sqlCurriculum";
import {sqlDemos,type SqlStep,type SqlDemo} from "./sqlLessonData";
import {SqlPlayground} from "./LessonPlayground";
import {sqlPracticeExample} from "./sqlPracticeExamples";
import {SqlTokens} from "./SqlCode";
import {lessonStepDuration,moveLessonPosition,normalizeLessonPosition,type LessonPosition} from "./sqlLessonNavigation";

import {StudyCheckpoint,studyQuestion,focusStudy} from "./StudyCheckpoint";
import {sqlCoreQuestions} from "./studyCoreContent";
function sqlChecks(demo:SqlDemo,index:number){
 const fresh=sqlCoreQuestions(demo.title);if(fresh)return fresh;
 const final=demo.steps[demo.steps.length-1].table,initial=demo.steps[0].table;
 const count=String(final.rows.length),cols=final.columns.join(", ");
 const q1=studyQuestion("Quante righe restituisce questa query?",count,[String(initial.rows.length),String(final.rows.length+1),String(Math.max(0,final.rows.length-1)),String(final.rows.length+2)],"Il risultato finale contiene "+count+" righe. "+demo.tip);
 const q2=index%2===1&&demo.steps.length>1?studyQuestion("Quale clausola è evidenziata nell’ultimo passaggio?",demo.steps[demo.steps.length-1].clause,[...demo.steps.slice(0,-1).map(s=>s.clause),"WHERE","ORDER BY","FROM","SELECT"],demo.steps[demo.steps.length-1].description):studyQuestion("Quali colonne sono presenti nel risultato, nell’ordine mostrato?",cols,[initial.columns.join(", "),[...final.columns].reverse().join(", "),[...final.columns,"id"].join(", "),"Nessuna colonna"],"Le colonne del risultato sono: "+cols+". "+demo.tip);
 return [q1,q2] as const;
}
function AnimatedTable({step,stepIndex}:{step:SqlStep;stepIndex:number}){
 const ref=useRef<HTMLTableSectionElement>(null),previous=useRef(new Map<string,number>());
 useLayoutEffect(()=>{
  const positions=new Map<string,number>();
  const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  for(const node of Array.from(ref.current?.querySelectorAll<HTMLTableRowElement>("tr")??[])){
   const key=node.dataset.rowKey??"",top=node.getBoundingClientRect().top-(ref.current?.getBoundingClientRect().top??0);positions.set(key,top);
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
type Props={mission:SqlMission;compact?:boolean;position?:LessonPosition;onPositionChange?:(p:LessonPosition)=>void;onFinish?:()=>void};
export default function SqlLesson({mission,compact=false,position,onPositionChange,onFinish}:Props){
 const demos=useMemo(()=>sqlDemos(mission),[mission]);
 const [localPosition,setLocalPosition]=useState<LessonPosition>({demo:0,step:0}),[playing,setPlaying]=useState(false),[checkpoint,setCheckpoint]=useState(false);
 const current=normalizeLessonPosition(demos,onPositionChange?position:localPosition),demoIndex=current.demo,stepIndex=current.step;
 const demo=demos[demoIndex],step=demo.steps[stepIndex],last=stepIndex===demo.steps.length-1;
 const previous=moveLessonPosition(demos,current,-1),next=moveLessonPosition(demos,current,1);
 const lessonRef=useRef<HTMLElement>(null),playerRef=useRef<HTMLDivElement>(null),indexRef=useRef<HTMLDetailsElement>(null);
 const change=(p:LessonPosition)=>{if(onPositionChange)onPositionChange(p);else setLocalPosition(p);};
 const reveal=(example:boolean)=>{
  if(compact)return;
  const target=example?lessonRef.current:playerRef.current;
  if(target&&target.getBoundingClientRect().top<0)target.scrollIntoView({block:"start",behavior:"auto"});
 };
 const go=(p:LessonPosition)=>{setPlaying(false);setCheckpoint(false);change(p);reveal(p.demo!==demoIndex);if(checkpoint)focusStudy();};
 const selectDemo=(i:number)=>{go({demo:i,step:0});if(indexRef.current)indexRef.current.open=false;};
 useEffect(()=>{
  if(!playing)return;
  if(last){setPlaying(false);return;}
  const timer=window.setTimeout(()=>change({demo:demoIndex,step:stepIndex+1}),lessonStepDuration(step.description));
  return()=>window.clearTimeout(timer);
 },[playing,last,stepIndex,demoIndex,step.description]);
 const togglePlay=()=>{
  if(playing){setPlaying(false);return;}
  if(last)change({demo:demoIndex,step:0});
  reveal(false);setPlaying(true);
 };
 const total=demos.reduce((sum,d)=>sum+d.steps.length,0);
 const progress=demos.slice(0,demoIndex).reduce((sum,d)=>sum+d.steps.length,0)+stepIndex+1;
 if(!compact&&checkpoint)return <section className="sql-lesson study-checkpoint-screen" aria-label="Lezione SQL interattiva">
  <header className="study-challenge-head"><button type="button" className="scene-back" onClick={()=>{setCheckpoint(false);focusStudy();}}>← Torna alla spiegazione</button><span className="study-kicker">MICROLEZIONE {demoIndex+1} / {demos.length}</span><h3>{demo.title}</h3></header>
  <StudyCheckpoint key={demoIndex} questions={[...sqlChecks(demo,demoIndex)]}/>
  <div className="study-actions study-next"><button type="button" className="scene-back" onClick={()=>selectDemo(demoIndex)}>↻ Ripeti microlezione</button>{next?<button type="button" className="mission-primary" onClick={()=>go(next)}>Prossimo esempio →</button>:onFinish?<button type="button" className="mission-primary" aria-label="Ho imparato la lezione →" onClick={()=>{setPlaying(false);onFinish();}}>Verifica →</button>:<button type="button" className="mission-primary" onClick={()=>go({demo:0,step:0})}>Rivedi tutto ↻</button>}</div>
  <p className="study-note">Puoi proseguire anche senza rispondere.</p>
 </section>;
 return <section ref={lessonRef} className={"sql-lesson"+(compact?" sql-lesson-compact":"")} aria-label="Lezione SQL interattiva">
  <div className="sql-lesson-heading">
   <div className="sql-lesson-progress-label"><span>{compact?"Esempio":"Microlezione"} {demoIndex+1} di {demos.length}</span><span>{progress}/{total} passaggi</span></div>
   <progress className="sql-lesson-progress" max={total} value={progress} aria-label="Avanzamento nella lezione"/>
   {!compact&&<div className="study-steps" aria-hidden="true">{demos.map((_,i)=><i key={i} className={i<demoIndex?"done":i===demoIndex?"current":""}/>)}</div>}
   <h3>{demo.title}</h3>
   <p className="sql-lesson-goal">{demo.goal}</p>
   {compact&&<details ref={indexRef} className="sql-demo-index"><summary>Indice degli esempi</summary><div role="group" aria-label="Scegli un esempio">{demos.map((item,i)=><button type="button" className={"scene-back"+(i===demoIndex?" active":"")} aria-current={i===demoIndex?"true":undefined} onClick={()=>selectDemo(i)} key={item.title}>{i+1}. {item.title}</button>)}</div></details>}
  </div>
  {!compact&&<section className="study-concept"><h4>Come funziona</h4><p>{sqlPracticeExample(mission).concept}</p><p>{demo.tip}</p></section>}
  <div ref={playerRef} className="sql-demo">
   <div className="sql-demo-toolbar">
    <div className="sql-demo-step-top"><span>Passaggio {stepIndex+1} di {demo.steps.length}</span><strong>{step.clause}</strong></div>
    <div className="sql-demo-controls">
     <button type="button" className="scene-back" disabled={!previous} onClick={()=>previous&&go(previous)} aria-label={stepIndex===0&&previous?"Esempio precedente":"Indietro"}>← Indietro</button>
     <button type="button" className="scene-back sql-demo-play" onClick={togglePlay}>{playing?"❚❚ Pausa":last?"↻ Rivedi":"▶ Riproduci"}</button>
     {last&&!compact?<button type="button" className="mission-primary" onClick={()=>{setPlaying(false);setCheckpoint(true);focusStudy();}}>Esercitati →</button>:next?<button type="button" className="mission-primary" onClick={()=>go(next)}>{last?"Prossimo esempio →":"Avanti →"}</button>:onFinish?<button type="button" className="mission-primary" aria-label="Ho imparato la lezione →" onClick={()=>{setPlaying(false);onFinish();}}>Verifica →</button>:<button type="button" className="mission-primary" onClick={()=>go({demo:0,step:0})}>Rivedi tutto ↻</button>}
    </div>
   </div>
   <div className="sql-demo-step" aria-live="polite">
    <h3>{step.title}</h3><p>{step.description}</p>
   </div>
   <div className="sql-demo-query" aria-label="Query con clausola attiva">{demo.query.split("\n").map((line,i)=><div className={"sql-demo-line"+(step.lines.includes(i)?" active":"")} key={i}><span aria-hidden="true">{i+1}</span><code><SqlTokens text={line}/></code>{step.lines.includes(i)&&<b aria-label="Clausola in esecuzione">▶</b>}</div>)}</div>
   <AnimatedTable step={step} stepIndex={stepIndex} key={demoIndex}/>
   {last&&<div className="sql-demo-tip"><strong>Da ricordare</strong><p>{demo.tip}</p></div>}
  </div>
  {!compact&&last&&<button type="button" className="mission-primary study-start-challenge" onClick={()=>{setPlaying(false);setCheckpoint(true);focusStudy();}}>Metti alla prova →</button>}
  {!compact&&<SqlPlayground mission={mission}/>}
  {!compact&&!next&&<section className="study-concept"><h4>Riepilogo della lezione</h4><p>{mission.lesson}</p></section>}
 </section>;
}
