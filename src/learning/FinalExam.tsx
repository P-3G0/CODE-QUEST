import { TIER_NAMES,TIER_LENGTH,TIER_PASS,TIER_XP,type TierExamId } from "./tierExamRules";
import { readTierCertificate,readTierDraft,saveTierDraft,saveTierCertificate,tierQuestions,tierPractice } from "./tierExamLogic";
import { useEffect, useMemo, useRef, useState } from "react";
import type { EvolutionStage } from "../game/evolution";
import { CHARACTERS, type CharacterId } from "../game/characters";
import { TOPIC_NAMES } from "./conditions";
import { EXTRA_TOPIC_IDS } from "./pythonModules";

import { ExtraExercise } from "./ExtraMissionContent";
import { ExerciseError, ExplanationText, QuestionText } from "./TeachingContent";
import { Trophy } from "./CareerCard";
import PlacementCharacter from "./PlacementCharacter";
import FailureReaction from "./FailureReaction";
import CaseResults from "./CaseResults";
import { compareTests, practiceTests, type CaseExecution, type CaseReport } from "./codeVerification";
import { EXAM_LENGTH, EXAM_PASS, EXAM_XP, examQuestions, examScore, finalPractice, emptyExamDraft, readExamDraft, saveExamDraft, readExamCertificate, saveExamCertificate } from "./finalExamLogic";

export default function FinalExam({character,onBack,onVictory,tier,stage=1,onFinalBoss}:{character:CharacterId;onBack:()=>void;onVictory:()=>void;tier?:TierExamId;stage?:EvolutionStage;onFinalBoss?:()=>void}){
 const length=tier?TIER_LENGTH(tier):EXAM_LENGTH,pass=tier?TIER_PASS(tier):EXAM_PASS,xp=tier?TIER_XP(tier):EXAM_XP;
 const [draft,setDraft]=useState(()=>tier?readTierDraft(character,tier):readExamDraft(character));
 const [certificate,setCertificate]=useState(()=>tier?readTierCertificate(character,tier):readExamCertificate(character));
 const [started,setStarted]=useState(()=>draft.answers.length>0);
 const [review,setReview]=useState(false);
 const [error,setError]=useState("");
 const [output,setOutput]=useState("");
 const [reports,setReports]=useState<CaseReport[]>([]);
 const [running,setRunning]=useState(false);
 const [practiceLoss,setPracticeLoss]=useState(0);
 const [showPracticeLoss,setShowPracticeLoss]=useState(false);
 const [storageFailed,setStorageFailed]=useState(false);
 const worker=useRef<Worker|null>(null),timer=useRef<number|undefined>(undefined),busy=useRef(false);
 const lastAnswer=useRef(-1),questionRef=useRef<HTMLHeadingElement>(null);
 const resultRef=useRef<HTMLDivElement>(null),practiceFailureRef=useRef<HTMLDivElement>(null);
 const questions=useMemo(()=>tier?tierQuestions(tier,draft.attempt):examQuestions(draft.attempt),[draft.attempt,tier]);
 const practice=useMemo(()=>tier?tierPractice(tier,draft.attempt):finalPractice(draft.attempt),[draft.attempt,tier]);
 const score=examScore(draft.answers,questions);
 const theoryDone=draft.answers.length===length;
 const theoryPassed=theoryDone&&score>=pass;
 const q=questions[draft.answers.length];
 useEffect(()=>{setStorageFailed(!(tier?saveTierDraft(character,tier,draft):saveExamDraft(character,draft)));},[character,draft,tier]);
 useEffect(()=>()=>{worker.current?.terminate();window.clearTimeout(timer.current);},[]);
 useEffect(()=>{if(started&&!theoryDone)questionRef.current?.focus({preventScroll:true});},[started,theoryDone,draft.answers.length]);
 useEffect(()=>{if(started&&theoryDone&&!theoryPassed&&!certificate)resultRef.current?.scrollIntoView({block:"start",behavior:"auto"});},[started,theoryDone,theoryPassed,certificate]);
 useEffect(()=>{if(showPracticeLoss&&error&&!running)practiceFailureRef.current?.scrollIntoView({block:"start",behavior:"auto"});},[practiceLoss,showPracticeLoss,error,running]);
 function answer(i:number){
  const index=draft.answers.length;
  if(theoryDone||lastAnswer.current===index||i<0||i>3)return;
  lastAnswer.current=index;
  setDraft(d=>({...d,answers:[...d.answers,i]}));
 }
 function retry(){lastAnswer.current=-1;setDraft(emptyExamDraft(draft.attempt+1));setReview(false);setError("");setOutput("");setReports([]);setPracticeLoss(0);setShowPracticeLoss(false);setStarted(true);}
 function run(){
  if(!theoryPassed||busy.current||certificate)return;
  busy.current=true;setRunning(true);setError("");setOutput("");setReports([]);setShowPracticeLoss(false);
  const tests=practiceTests(draft.code,practice);
  let w:Worker;
  try{w=new Worker(new URL("./python.worker.ts",import.meta.url),{type:"module"});}catch{busy.current=false;setRunning(false);setError("Impossibile avviare Python. Riprova.");return;}
  worker.current=w;
  const finish=()=>{window.clearTimeout(timer.current);w.terminate();worker.current=null;busy.current=false;setRunning(false);};
  const fail=(message:string)=>{finish();setError(message);};
  timer.current=window.setTimeout(()=>fail("Caricamento del motore Python scaduto."),30000);
  w.onmessage=(event:MessageEvent<{ready:true}|{ok:true;output:string;caseResults?:CaseExecution[]}|{ok:false;error:string}>)=>{
   const data=event.data;
   if("ready" in data){window.clearTimeout(timer.current);timer.current=window.setTimeout(()=>{setShowPracticeLoss(true);setPracticeLoss(n=>n+1);fail("Tempo di esecuzione superato. Controlla i cicli.");},10000);return;}
   finish();
   if(!data.ok){setShowPracticeLoss(true);setPracticeLoss(n=>n+1);setError(data.error);return;}
   setOutput(data.output);
   const report=compareTests(tests,data.caseResults??[]);setReports(report);
   if(!report.every(c=>c.passed)){setShowPracticeLoss(true);setPracticeLoss(n=>n+1);setError(tier?"Non tutti i casi producono il risultato richiesto. Rileggi obiettivo e formato del risultato.":"Non tutti i dieci casi producono il risultato richiesto.\n- Controlla i valori negativi e i testi non numerici.\n- Verifica il file vuoto e le parità tra reparti.\n- Stampa una riga di quattro campi per ogni caso.");return;}
   const saved=tier?saveTierCertificate(character,tier,score):saveExamCertificate(character,score);
   if(!saved){setError("Esame superato ma il salvataggio non è disponibile. Riprova dopo aver ripristinato la memoria locale.");return;}
   setCertificate(saved);onVictory();
  };
  w.onerror=()=>fail("Errore di caricamento di Python.");
  try{w.postMessage({code:draft.code,programs:tests.map(t=>t.code)});}catch{fail("Impossibile avviare la verifica. Riprova.");}
 }
 return <main className="app-shell level-boss-shell final-exam-shell">
  <header className="topbar"><div><p className="eyebrow">PYTHON · ESAME CONCLUSIVO</p><h1>{tier?TIER_NAMES[tier]:"La certificazione del codice"}</h1></div><button className="scene-back menu-return" disabled={running} onClick={onBack}>← Menu corsi</button></header>
  {storageFailed&&!certificate&&<p role="alert">Il browser non consente il salvataggio. I progressi potrebbero non essere recuperabili.</p>}
  {certificate?<section className="mission-card exam-certificate" aria-label="Attestato CODEQUEST"><div className="mission-content">
   <div className="victory-banner"><p className="eyebrow">{tier?TIER_NAMES[tier].toUpperCase():"FONDAMENTI PYTHON CONCLUSI"}</p><h2>ESAME SUPERATO!</h2><PlacementCharacter character={character} stage={5} reaction={null}/><Trophy id={tier?`exam-${tier}`:"python-final"}/><p>{CHARACTERS[character].name} ha superato l’esame {tier?TIER_NAMES[tier]:"dei fondamenti"}.</p><strong className="career-xp">{certificate.score}/{certificate.total} teoria · 10/10 pratica · +{xp} XP</strong><p>Data: {new Date(certificate.passedAt).toLocaleDateString("it-IT")}</p><p>Attestato interno CODEQUEST · non è una certificazione professionale ufficiale.</p></div>
   {onFinalBoss&&<button className="mission-primary" onClick={onFinalBoss}>Affronta il Boss finale →</button>} <button className="mission-primary" onClick={()=>window.print()}>Stampa attestato</button> <button className="scene-back" onClick={onBack}>Torna al menu corsi</button>
  </div></section>:!started?<section className="mission-card"><div className="mission-content">
   <div className="boss-label">ULTIMA SFIDA</div><h2>Dimostra tutto ciò che hai imparato</h2>
   <ul className="teaching-points"><li>{tier?length+" domande cumulative del percorso.":"30 domande cumulative, due per ciascuno dei "+(EXTRA_TOPIC_IDS.length+3)+" argomenti."}</li><li>Soglia: almeno {pass}/{length} risposte corrette (90%).</li><li>Correzioni e spiegazioni alla fine del test, come in un esame.</li><li>Prova pratica finale: codice Python reale, dieci casi da superare.</li><li>Puoi uscire e riprendere. Se non superi la teoria, riprova con una variante.</li></ul>
   <button className="mission-primary" onClick={()=>setStarted(true)}>Inizia esame finale →</button>
  </div></section>:!theoryDone&&q?<section className="mission-card exam-question-card" aria-label="Test finale Python"><div className="mission-content">
   <div className="quiz-progress-header"><span>DOMANDA {draft.answers.length+1} / {length}</span><span>{TOPIC_NAMES[q.topic]} · Tentativo {draft.attempt+1}</span></div>
   <progress className="quiz-progress-bar" max={length} value={draft.answers.length} aria-label="Risposte registrate"/>
   <h3 ref={questionRef} tabIndex={-1} className={"quiz-question"+(q.question.includes("\n")?" quiz-question-multiline":"")}><QuestionText text={q.question}/></h3>{q.code&&<pre className="lesson-code"><code>{q.code}</code></pre>}
   <div className="quiz-options">{q.options.map((option,i)=><button type="button" className="quiz-option" key={i} onClick={()=>answer(i)}><span className="quiz-option-letter">{String.fromCharCode(65+i)}</span><span>{option}</span></button>)}</div>
   <p className="runtime-note">La risposta viene registrata al tocco. Vedrai la correzione a fine test.</p>
  </div></section>:<section className="mission-card" aria-label="Risultato esame e prova pratica"><div className="mission-content">
   <div ref={resultRef} className={"quiz-status "+(theoryPassed?"is-correct":"is-incorrect")} role="status"><strong>{theoryPassed?"TEORIA SUPERATA":"TEORIA DA RIPETERE"} · {score}/{length}</strong></div>
   {!theoryPassed&&<FailureReaction character={character} stage={stage} count={draft.attempt}/>}
   <p>{theoryPassed?"Ora dimostra la competenza pratica. La teoria è salvata.":"Servono almeno "+pass+" risposte corrette. Rileggi le spiegazioni e riprova."}</p>
   <button className="scene-back" onClick={()=>setReview(v=>!v)}>{review?"Nascondi correzioni":"Consulta correzioni e spiegazioni"}</button>
   {review&&<div className="exam-review">{questions.map((item,i)=><section className="teaching-block" key={i}><p className="eyebrow">{i+1} · {TOPIC_NAMES[item.topic]}</p><h4>{item.question}</h4>{item.code&&<pre className="lesson-code">{item.code}</pre>}<p className={draft.answers[i]===item.correctIndex?"exam-correct":"exam-incorrect"}>{draft.answers[i]===item.correctIndex?"✓ Corretta":"✗ La tua risposta: "+item.options[draft.answers[i]]}</p><strong>Risposta corretta: {item.options[item.correctIndex]}</strong><ExplanationText text={item.explanation}/></section>)}</div>}
   {theoryPassed?<><ExtraExercise exercise={practice}/><textarea className="python-editor" value={draft.code} onChange={e=>{setDraft(d=>({...d,code:e.target.value}));setReports([]);setError("");setOutput("");setShowPracticeLoss(false);}} disabled={running} spellCheck={false} aria-label="Codice per l’esame finale" placeholder="# Scrivi il programma da zero"/><button className="mission-primary" onClick={run} disabled={running}>{running?"Verifica del codice…":"▶ Verifica esame finale"}</button>{output&&<pre className="python-output" role="status">{output}</pre>}{!running&&<CaseResults reports={reports}/>} {error&&<>{showPracticeLoss&&<div ref={practiceFailureRef}><FailureReaction character={character} stage={stage} count={practiceLoss-1}/></div>}<ExerciseError message={error}/></>}</>:<button className="mission-primary" onClick={retry}>Riprova l'esame con nuove domande →</button>}
  </div></section>}
 </main>;
}



