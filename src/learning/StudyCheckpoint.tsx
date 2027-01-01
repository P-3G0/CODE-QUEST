import {useState} from "react";
import "./studyMode.css";
export type StudyQuestion={prompt:string;options:string[];answer:string;why:string;code?:string};
export function studyQuestion(prompt:string,answer:string,alternatives:string[],why:string,code?:string):StudyQuestion{
 const options=[...new Set([answer,...alternatives])].slice(0,3);
 const shift=[...prompt].reduce((n,c)=>n+c.charCodeAt(0),0)%options.length;
 return {prompt,answer,code,options:[...options.slice(shift),...options.slice(0,shift)],why};
}
export function StudyCheckpoint({questions}:{questions:[StudyQuestion,StudyQuestion]}){
 const [index,setIndex]=useState(0),[choice,setChoice]=useState<string|null>(null);
 const question=questions[index];
 return <section className="study-check" aria-label="Checkpoint di comprensione">
  <header><span className="study-kicker">◆ CHECKPOINT · {index+1}/2</span><span className="study-check-dots" aria-hidden="true">{questions.map((_,i)=><i key={i} className={i<=index?"lit":""}/>)}</span></header>
  <h4>Mini-sfida</h4>
  <p className="study-note">Allenamento senza penalità o XP.</p>
  <p className="study-question">{question.prompt}</p>
  {question.code&&<pre className="study-question-code"><code>{question.code}</code></pre>}
  <div className="study-options">{question.options.map(opt=><button type="button" className={"study-option"+(choice!==null&&opt===question.answer?" correct":choice===opt?" wrong":"")} aria-pressed={choice===opt} disabled={choice!==null} onClick={()=>setChoice(opt)} key={opt}>{opt}</button>)}</div>
  {choice!==null&&<div className={"study-feedback"+(choice===question.answer?" success":" retry")} role="status"><strong>{choice===question.answer?"✓ Esatto!":"Non ancora: osserva la risposta evidenziata."}</strong><p>{question.why}</p></div>}
  {choice!==null&&<div className="study-actions">{choice!==question.answer?<button type="button" className="scene-back" onClick={()=>setChoice(null)}>Riprova</button>:<span className="study-complete">✓ Risposta corretta</span>}{index===0?<button type="button" className="mission-primary" onClick={()=>{setIndex(1);setChoice(null);}}>Esercizio 2 →</button>:<span className="study-complete" role="status">◆ Checkpoint completato</span>}</div>}
 </section>;
}
export function focusStudy(){requestAnimationFrame(()=>{const target=document.querySelector(".study-checkpoint-screen, .study-theory-screen, .study-lesson, .sql-lesson:not(.sql-lesson-compact)");target?.scrollIntoView({block:"start",behavior:"auto"});});}
