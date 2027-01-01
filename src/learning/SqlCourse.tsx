import {useEffect,useRef,useState} from "react";
import { SQL_MISSIONS,SQL_STAGES,SQL_EXAM_TASK,SQL_BOSS_TASK,SQL_QUIZ_VERSION,sqlWorld,sqlBackground,sqlRows,CATEGORIES,sqlQuestions,sqlExamQuestions,type SqlMission,type SqlTask } from "./sqlCurriculum";
import { readSqlProgress,writeSqlProgress,sqlCheckpointLabel,sqlXp,sqlCompleted,restartSqlMission,sqlPractice,activeSqlQuizVersion,type SqlProgress } from "../game/sqlProgress";
import { readAcademy } from "../game/academy";
import { readCareer,saveDestination } from "../game/navigation";
import { CHARACTERS,type CharacterId } from "../game/characters";
import { runSql,type SqlRun } from "./sqlRunner";
import CareerCard,{Award} from "./CareerCard";
import {futureEncounterFlip} from "../game/futureWorlds";
import PlacementCharacter,{type PlacementReaction} from "./PlacementCharacter";
import QuizInteraction from "./QuizInteraction";
import CodePuzzle from "./CodePuzzle";
import MissionActions from "./MissionActions";
import SceneDialogue,{useSpeaking} from "./SceneDialogue";
import SqlLesson from "./SqlLesson";
import {formatSql} from "./sqlFormat";
import "./sqlCourse.css";
const base=import.meta.env.BASE_URL;
function DataTable({columns,rows}:{columns:string[];rows:(string|number|null)[][]}){
 return <div className="sql-table-scroll" tabIndex={0}><table className="sql-table"><thead><tr>{columns.map((c,i)=><th key={i}>{c}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i}>{r.map((v,j)=><td key={j}>{v===null?<em>NULL</em>:String(v)}</td>)}</tr>)}</tbody></table>{!rows.length&&<p>Nessuna riga.</p>}</div>;
}
function DataPanel({mission,variant}:{mission:SqlMission;variant:number}){
 return <section className="sql-data" aria-label="Dati disponibili"><h3>Dati disponibili</h3><p>Tabella <code>{mission.table}</code> · <strong>id</strong> chiave primaria; <code>categoria_id</code> si collega a <code>categorie.id</code>.</p><DataTable columns={["id","nome","categoria_id","quantita","valore","stato"]} rows={sqlRows(mission,variant).map(r=>[r.id,r.nome,r.categoria_id,r.quantita,r.valore,r.stato])}/><details><summary>Tabella <code>categorie</code></summary><DataTable columns={["id","nome"]} rows={CATEGORIES.map(c=>[c.id,c.nome])}/></details></section>;
}
export default function SqlCourse({character,onHome,onCourses,onProgress}:{character:CharacterId;onHome:()=>void;onCourses:()=>void;onProgress:()=>void}){
 const {speaking,speak}=useSpeaking();
 const [mainProgress,setMainProgress]=useState(()=>readSqlProgress(character));
 const [practice,setPractice]=useState<SqlProgress|null>(null);
 const p=practice??mainProgress;
 const practiceRun=useRef(mainProgress.attempt+1);
 const [dashboard,setDashboard]=useState(true);
 const [walk,setWalk]=useState<"exit"|"enter"|null>(null);
 const walkTimer=useRef<number|undefined>(undefined),walkBusy=useRef(false),visual=useRef<HTMLDivElement>(null);
 useEffect(()=>()=>{window.clearTimeout(walkTimer.current);},[]);
 const [reaction,setReaction]=useState<PlacementReaction|null>(null);
 const [review,setReview]=useState(false);
 const [result,setResult]=useState<SqlRun|null>(null);
 const [busy,setBusy]=useState(false),[ready,setReady]=useState(false),[saveError,setSaveError]=useState(false);
 const worker=useRef<Worker|null>(null),count=useRef(0),running=useRef(false),mounted=useRef(true);
 useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;worker.current?.terminate();};},[]);
 const commit=(next:SqlProgress)=>{if(practice){setPractice(next);return;}setMainProgress(next);setSaveError(!writeSqlProgress(character,next));if(sqlXp(next)!==sqlXp(mainProgress)||next.started!==mainProgress.started)onProgress();};
 const clearActivity=()=>{setReaction(null);setResult(null);setReview(false);};
 const leavePractice=()=>{setPractice(null);clearActivity();setDashboard(true);};
 const restart=()=>{const next=restartSqlMission(p);if(!next)return false;if(practice)setPractice(next);else{if(!writeSqlProgress(character,next)){setSaveError(true);return false;}setSaveError(false);setMainProgress(next);}clearActivity();setDashboard(false);return true;};
 const startPractice=(index:number)=>{const next=sqlPractice(mainProgress,index,practiceRun.current++);if(!next)return;setPractice(next);clearActivity();setDashboard(false);};
 const react=(ok:boolean)=>setReaction({outcome:ok?"win":"loss",count:count.current++});
 const exam=p.completed===SQL_MISSIONS.length&&!p.certified,boss=p.certified&&!p.bossWon,complete=p.bossWon;
 const inLesson=!exam&&!boss&&!complete&&p.stage===1;
 useEffect(()=>{if(!dashboard&&inLesson){window.scrollTo({top:0,behavior:"auto"});}},[dashboard,inLesson,p.completed,p.attempt]);
 const mission=SQL_MISSIONS[Math.min(p.completed,SQL_MISSIONS.length-1)];
 const world=sqlWorld(mission), career=readCareer(character),academy=readAcademy(character,career);
 const quizVersion=activeSqlQuizVersion(p),legacyQuiz=quizVersion!==SQL_QUIZ_VERSION;
 const questions=exam?sqlExamQuestions(p.attempt,quizVersion):sqlQuestions(mission,p.attempt,quizVersion);
 const quizTotal=exam?30:20,pass=Math.ceil(quizTotal*.9);
 const score=p.answers.reduce((n,a,i)=>n+Number(a===questions[i]?.correctIndex),0);
 const quizFinished=p.answers.length===quizTotal;
 const task:SqlTask=exam?SQL_EXAM_TASK:boss?SQL_BOSS_TASK:mission.tasks[p.stage===3?0:p.stage===4?1:2];
 const inGuided=!exam&&!boss&&p.stage===3;
 // Legacy in-progress edited queries remain editable, while untouched starter
 // queries migrate to the block exercise.
 const guidedPuzzle=inGuided&&!p.passed?(p.guidedPuzzle===null?null:Array.isArray(p.guidedPuzzle)?p.guidedPuzzle:p.draft===task.query?[]:null):null;
 const dataMission=exam||boss?SQL_MISSIONS[3]:mission;
 const variant=exam?6:boss?9:p.stage===3?0:p.stage===4?1:4;
 const nextStage=(stage:number)=>{
  if(walkBusy.current)return;
  const apply=()=>{setResult(null);setReview(false);setReaction(null);commit({...p,stage,passed:false,selected:null,lessonPosition:undefined,...(stage===2?{quizVersion:SQL_QUIZ_VERSION}:{}),draft:"",quizBlocks:[],guidedPuzzle:stage===3?[]:undefined});};
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||exam||boss){apply();return;}
  walkBusy.current=true;setReaction(null);setWalk("exit");
  visual.current?.scrollIntoView({block:"start",behavior:"auto"});
  walkTimer.current=window.setTimeout(()=>{if(!mounted.current)return;apply();setWalk("enter");walkTimer.current=window.setTimeout(()=>{if(!mounted.current)return;setWalk(null);walkBusy.current=false;},650);},650);
 };
 const begin=()=>{saveDestination({character,kind:"sql",course:"sql"});if(!p.started)commit({...p,started:true});setDashboard(false);};
 const answer=(i:number)=>{if(p.selected!==null||quizFinished)return;react(i===questions[p.answers.length].correctIndex);commit({...p,selected:i,quizVersion});};
 const nextAnswer=()=>{if(p.selected===null)return;setReview(false);const answers=[...p.answers,p.selected];if(answers.length===quizTotal)react(answers.reduce((n,a,i)=>n+Number(a===questions[i].correctIndex),0)>=pass);else setReaction(null);commit({...p,answers,selected:null,quizBlocks:[]});};
 const retry=()=>{setReaction(null);commit({...p,answers:[],selected:null,attempt:p.attempt+1,passed:false,quizBlocks:[],quizVersion:SQL_QUIZ_VERSION});};
 const verify=async()=>{
  if(running.current||p.passed||guidedPuzzle!==null||!p.draft.trim())return;
  running.current=true;setBusy(true);setResult(null);
  try{
   if(!worker.current)worker.current=new Worker(new URL("./python.worker.ts",import.meta.url),{type:"module"});
   const r=await runSql(worker.current,dataMission,p.draft,task,p.stage===3&&!exam&&!boss?[variant]:[variant,variant+1,variant+2,variant+3],()=>setReady(true));
   if(!mounted.current)return;
   setResult(r);
   if(!r.ok){worker.current?.terminate();worker.current=null;setReady(false);react(false);return;}
   const ok=r.cases.every(c=>c.pass);
   react(ok);
   if(ok){
    if(exam){commit({...p,certified:true,stage:0,answers:[],selected:null,draft:"",passed:false});setDashboard(true);}
    else if(boss){commit({...p,bossWon:true,passed:true});}
    else commit({...p,passed:true});
   }
  }catch(e){if(mounted.current){setResult({ok:false,error:e instanceof Error?e.message:"Errore SQLite"});react(false);worker.current?.terminate();worker.current=null;setReady(false);}}
  finally{running.current=false;if(mounted.current)setBusy(false);}
 };
 const progressNext=()=>{
  if(practice){leavePractice();return;}
  const completed=p.completed+1;
  commit({...p,completed,stage:0,attempt:0,quizVersion:SQL_QUIZ_VERSION,answers:[],selected:null,draft:"",passed:false});setReaction(null);setResult(null);setReview(false);setDashboard(true);
 };
 const stageTitle=complete?"Boss sconfitto":boss?"Barone Query · Boss finale":exam?"Esame SQL":SQL_STAGES[Math.min(p.stage,5)];
 const canRestart=!exam&&!boss&&!complete&&!(p.stage===5&&p.passed)&&p.started;
 const restartControl=canRestart?<MissionActions key={p.completed+":"+p.attempt} onRestart={restart} disabled={busy||!!walk} practice={!!practice}/>:null;
 const npc=!exam&&!boss&&!complete?(p.stage===0?world.presenter:p.stage===5?world.miniBoss:null):null;
 const npcRole=p.stage===0?"presenter":"boss";
 const npcFrame=p.stage===5&&p.passed?3:p.stage===5&&reaction?.outcome==="loss"?2:0;
 const npcFlip=futureEncounterFlip(world.id,npcRole,npcFrame);
 const mixedTalk=world.id==="jurassic-pork"&&npcRole==="boss";
 const npcTalking=!!npc&&!p.passed&&!busy&&!(npcRole==="boss"&&reaction?.outcome==="loss")&&speaking===npcRole;
 if(dashboard)return <main className="app-shell course-shell sql-shell"><header className="course-top"><img className="game-logo" src={base+"assets/branding/codequest-logo.png"} alt="CODEQUEST"/><div className="course-actions"><button className="scene-back" onClick={onCourses}>I miei corsi</button><button className="scene-back" onClick={onHome}>← Menu principale</button></div></header>
  <div className="dashboard-heading"><div><p className="eyebrow">SQL · INTERROGAZIONI CON SQLITE</p><h1>Il tuo percorso</h1></div><img src={base+"sql-logo.svg"} alt="SQL"/></div>
  <div className="dashboard-grid"><CareerCard career={career} character={character} academy={academy} compact/><section className="dashboard-current"><div className="dashboard-progress"><strong>{sqlCompleted(p)}/{SQL_MISSIONS.length} missioni · {sqlXp(p)} XP SQL</strong><progress value={sqlCompleted(p)} max={SQL_MISSIONS.length}/></div><h2>{sqlCheckpointLabel(p)}</h2>{!exam&&!boss&&!complete&&<><p>{world.title}</p><img className="dashboard-world" src={sqlBackground(mission,p.stage,base)} alt={world.title}/></>}{p.certified&&<p>✓ Attestato SQL conquistato</p>}{p.bossWon?<p>✓ Barone Query sconfitto. Percorso concluso.</p>:<button className="mission-primary sql-resume" onClick={begin}>{!p.started?"Inizia SQL →":exam?"Affronta l’esame SQL →":boss?"Affronta il Boss finale →":"Prosegui il percorso →"}</button>}{restartControl}</section></div>
  <details className="dashboard-details"><summary>Gestisci missioni</summary>{SQL_MISSIONS.map((m,i)=><div className="course-mission-row" key={m.id}><div><strong>{i+1} · {m.topic}</strong><p>{sqlWorld(m).title}</p><small>{i<sqlCompleted(p)?"✓ Completata":i===p.completed?"Disponibile":"🔒 Da sbloccare"}</small></div>{i<sqlCompleted(mainProgress)&&<MissionActions onPractice={()=>startPractice(i)}/>}</div>)}</details>
  {saveError&&<p role="alert">Salvataggio non disponibile sul dispositivo.</p>}
 </main>;
 const reviewButton=<button type="button" className="scene-back sql-review-button" aria-expanded={review} onClick={()=>setReview(v=>!v)}>{review?"Chiudi ripasso":"Ripassa la lezione"}</button>;
 const menuButton=<button className="scene-back" disabled={busy||!!walk} onClick={()=>{if(practice)leavePractice();else{setDashboard(true);clearActivity();}}}>{practice?"Torna al percorso":"Menu corsi"}</button>;
 return <main className={"app-shell sql-shell sql-play"+(inLesson?" sql-lesson-shell":"")}>
  {!inLesson&&<><header className="mission-topbar"><div className="mission-title"><p className="eyebrow">{practice?"SQL · ALLENAMENTO (senza XP)":"SQL"} · {exam||boss||complete?"ARCHIVIO CENTRALE":mission.topic.toUpperCase()}</p><h1>{exam||boss||complete?stageTitle:world.title}</h1><p className="mission-stage">{exam||boss||complete?stageTitle:p.stage+"/5 · "+stageTitle} · {academy.xp} XP</p></div>{menuButton}</header>
  {restartControl}</>}
  <div className="sql-layout">
   <div ref={visual} className={"sql-visual"+(walk?" sql-walk-"+walk:"")} style={!exam&&!boss&&!complete?{backgroundImage:"url("+sqlBackground(mission,p.stage,base)+")"}:undefined}><PlacementCharacter character={character} stage={academy.evolution} reaction={reaction} walking={!!walk} showName={false}/>{npc&&<div className={"sql-npc"+(npcFlip?" npc-flipped":"")+(npcTalking?(mixedTalk?" sql-npc-speaking-mixed":" sql-npc-speaking"):"")} role="img" aria-label={npc.name} style={{backgroundImage:"url("+base+"assets/characters/"+npc.atlas+")",backgroundPosition:`${npcFrame*100/3}% 0`}}/>}{(exam||boss||complete)&&<div className={"sql-terminal"+(boss&&speaking==="boss"&&!busy?" sql-terminal-speaking":"")}><span>SQL</span><strong>{exam?"ESAME":complete?"VITTORIA":"BARONE QUERY"}</strong></div>}{!walk&&(npc&&!(p.stage===5&&p.passed)||boss)&&<SceneDialogue key={boss?"sql-final":mission.id+":"+p.stage} lines={[boss?{name:"Barone Query",text:"I miei archivi custodiscono ogni record! Dimostra che sai unire le tabelle e non perdere nessuna categoria.",actor:"boss",x:72}:p.stage===0?{name:world.presenter.name,text:world.briefing,actor:"presenter",x:75}:{name:world.miniBoss.name,text:world.miniBoss.taunt,actor:"boss",x:75}]} onSpeak={speak}/>}</div>
   <section className="mission-card sql-activity" aria-label="Attività SQL" inert={!!walk}><div className="mission-content">
   {complete?<div className="victory-banner"><h2>BOSS SCONFITTO!</h2><p>{CHARACTERS[character].name} ha sconfitto il boss finale. +150 XP.</p><Award award={{id:"sql:barone",course:"sql",symbol:"★",name:"Sigillo del Barone Query",description:"Boss finale SQL sconfitto"}}/><button className="mission-primary" onClick={()=>setDashboard(true)}>Torna al percorso</button></div>
   :!exam&&!boss&&p.stage===0?<><p className="eyebrow">BRIEFING · {world.presenter.name}</p><h2>{mission.topic}</h2><p><strong>Obiettivo:</strong> risolvi il problema consultando il database con SQL.</p><button className="mission-primary" onClick={()=>nextStage(1)}>Ho capito, iniziamo →</button></>
   :!exam&&!boss&&p.stage===1?<><header className="study-heading"><span className="study-kicker">SQL · MODALITÀ STUDIO</span><h2 className="sql-lesson-title">{mission.topic}</h2></header><SqlLesson key={mission.id} mission={mission} position={p.lessonPosition} onPositionChange={lessonPosition=>commit({...p,lessonPosition})} onFinish={()=>nextStage(2)}/><footer className="sql-lesson-footer">{menuButton}{restartControl}</footer></>
   :(exam&&p.stage<4||!exam&&!boss&&p.stage===2)?<>
    <h2>{exam?"Esame finale SQL · Teoria":"Verifica · "+mission.topic}</h2><p>Soglia: {pass}/{quizTotal} risposte corrette.</p>
    {quizFinished?<><div className={"quiz-status "+(score>=pass?"is-correct":"is-incorrect")} role="status">{score>=pass?"VERIFICA SUPERATA":"VERIFICA NON SUPERATA"} · {score}/{quizTotal}</div><div className={exam?"":"quiz-action-row"}><button className="mission-primary" onClick={score>=pass?()=>nextStage(exam?4:3):retry}>{score>=pass?(exam?"Vai alla prova pratica →":"Vai al laboratorio →"):"Ripeti la verifica →"}</button>{!exam&&reviewButton}</div></>
    :<QuizInteraction language="sql" secondaryAction={!exam?reviewButton:undefined} feedbackExtra={!exam?<details className="sql-feedback-review"><summary>Rivedi un esempio spiegato passo per passo</summary><SqlLesson key={mission.id} mission={mission} compact/></details>:undefined} {...questions[p.answers.length]} selectedIndex={p.selected} puzzleSelection={p.quizBlocks??[]} onPuzzleChange={ids=>commit({...p,quizBlocks:ids})} index={p.answers.length} total={quizTotal} label="ESERCIZIO" onAnswer={answer} onNext={nextAnswer} nextLabel={p.answers.length===quizTotal-1?"Vedi risultato":"Prossimo esercizio"}/>}
    {!exam&&<>{!quizFinished&&p.selected===null&&reviewButton}{review&&<div className="sql-full-review"><SqlLesson key={mission.id} mission={mission} compact/></div>}</>}
    {legacyQuiz&&<div className="placement-summary quiz-bank-notice"><strong>Nuove domande disponibili</strong><p>Puoi finire questa verifica con le risposte già date oppure ricominciare solo la verifica con gli esercizi diversificati. Le missioni completate, i tuoi XP e le ricompense non cambiano.</p><button type="button" className="scene-back" onClick={retry}>Ricomincia solo la verifica</button></div>}
   </>:<>
    <h2>{exam?"Esame SQL · Prova pratica":boss?"Barone Query · Sfida finale":p.stage===3?"Laboratorio guidato":p.stage===4?"Scrittura autonoma":"Mini-Boss · "+world.miniBoss.name}</h2>
    
    <div className="exercise-brief"><h3>Obiettivo</h3><p>{task.prompt}</p><p>Restituisci esattamente le colonne richieste{task.ordered?", nell’ordine richiesto":""}. Il database è in sola lettura.</p></div>
    <DataPanel mission={dataMission} variant={variant}/>
    {p.passed&&!exam&&!boss&&p.stage===5?<div className="victory-banner"><h2>VITTORIA!</h2>{practice?<p>Allenamento completato · nessun XP aggiuntivo</p>:<><Award award={{id:"sql:"+mission.id,course:"sql",symbol:"SQL",name:mission.award,description:mission.topic}}/><p>+100 XP · Oggetto conquistato</p></>}<button className="mission-primary" onClick={progressNext}>{practice?"Torna al percorso":p.completed===SQL_MISSIONS.length-1?"Vai all’esame SQL →":"Prossima missione →"}</button></div>:<>
    {guidedPuzzle!==null?<CodePuzzle solution={task.query} language="sql" seed={p.attempt} selected={guidedPuzzle} onChange={ids=>commit({...p,guidedPuzzle:ids,draft:""})} onComplete={code=>{setResult(null);commit({...p,draft:formatSql(code),guidedPuzzle:null});}}/>:<>
    {inGuided&&<><h3>2 · Modifica ed esegui la query</h3>{!p.passed&&<button type="button" className="scene-back" disabled={busy} onClick={()=>{setResult(null);commit({...p,guidedPuzzle:[],draft:""});}}>Ricomponi i blocchi</button>}</>}
    <label className="sql-editor-label" htmlFor="sql-editor">Query SQL</label><textarea id="sql-editor" className="python-editor sql-editor" value={p.draft} disabled={busy||p.passed} onChange={e=>{setResult(null);commit({...p,draft:e.target.value});}} spellCheck={false} autoCapitalize="off" autoCorrect="off" placeholder="SELECT ... FROM ..."/>
    {!p.passed&&<div className="sql-editor-toolbar"><button type="button" className="scene-back sql-format-button" disabled={busy||!p.draft.trim()} onClick={()=>{setResult(null);commit({...p,draft:formatSql(p.draft)});}}>Formatta query</button>{["SELECT","FROM","WHERE","JOIN","GROUP BY","ORDER BY"].map(k=><button type="button" className="scene-back" disabled={busy} key={k} onClick={()=>{const e=document.getElementById("sql-editor") as HTMLTextAreaElement;const a=e.selectionStart,b=e.selectionEnd;commit({...p,draft:p.draft.slice(0,a)+k+" "+p.draft.slice(b)});requestAnimationFrame(()=>{e.focus();e.setSelectionRange(a+k.length+1,a+k.length+1);});}}>{k}</button>)}</div>}
    {!p.passed&&<button className="mission-primary" disabled={busy||!p.draft.trim()} onClick={verify}>{busy?(ready?"Verifica in corso…":"Avvio SQLite…"):"▶ Esegui e verifica query"}</button>}
    </>}
    {result&&<div className="sql-result" role="status">{result.ok?<><h3>{result.cases.filter(c=>c.pass).length}/{result.cases.length} casi superati</h3>{result.cases[0]?.error?<p role="alert">{result.cases[0].error}</p>:<DataTable columns={result.cases[0]?.columns??[]} rows={result.cases[0]?.rows??[]}/>}<p>Righe attese nel caso visibile: {result.cases[0]?.expectedRows}. {result.cases.every(c=>c.pass)?"Query corretta.":"Controlla colonne, filtri, valori e ordinamento; puoi riprovare."}</p></>:<p role="alert">{result.error}</p>}</div>}
    {p.passed&&<div className="quiz-status is-correct">QUERY CORRETTA</div>}{p.passed&&!exam&&!boss&&p.stage<5&&<button className="mission-primary" onClick={()=>nextStage(p.stage+1)}>{p.stage===3?"Ho imparato la query →":"Vai al Mini-Boss →"}</button>}
    {!exam&&!boss&&<><button className="scene-back" onClick={()=>setReview(!review)}>Ripassa la lezione</button>{review&&<SqlLesson key={mission.id} mission={mission} compact/>}</>}
    </>}
   </>}
   {saveError&&<p role="alert">Attenzione: impossibile salvare i progressi.</p>}
   </div></section>
  </div>
 </main>;
}

