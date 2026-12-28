import { heroAtlasFile, heroBackgroundSize, type EvolutionStage } from "../game/evolution";
import { FinalBossExercise } from "./ExerciseBriefs";
import { ExerciseError } from "./TeachingContent";
import { useEffect, useMemo, useRef, useState } from "react";
import { CHARACTERS, type CharacterId } from "../game/characters";
import { LEVEL_BOSS_XP, saveLevelBoss } from "../game/career";

import { levelBossCases, levelBossStructure } from "./levelBossLogic";
import PlacementCharacter from "./PlacementCharacter";
import FailureReaction from "./FailureReaction";
import CaseResults from "./CaseResults";
import { compareTests, conditionTests, type CaseExecution, type CaseReport } from "./codeVerification";
import { Trophy } from "./CareerCard";
import "./worldPreview.css";

export default function LevelBoss({character,won,onBack,onVictory,onNext,stage=1}:{character:CharacterId;stage?:EvolutionStage;won:boolean;onBack:()=>void;onVictory:()=>void;onNext:()=>void}){
 const [code,setCode]=useState(()=>{try{return localStorage.getItem("code-quest:level-boss:draft:"+character)??"";}catch{return "";}});
 const [running,setRunning]=useState(false),[error,setError]=useState(""),[output,setOutput]=useState("");
 const [reports,setReports]=useState<CaseReport[]>([]);
 const rewardRef=useRef<HTMLDivElement>(null);
 const failureRef=useRef<HTMLDivElement>(null);
 const [lossCount,setLossCount]=useState(0),[showLoss,setShowLoss]=useState(false);
 const markLoss=()=>{setLossCount(n=>n+1);setShowLoss(true);};
 useEffect(()=>{if(showLoss&&error&&!running)failureRef.current?.scrollIntoView({block:"start",behavior:"auto"});},[lossCount,showLoss,error,running]);
 const reaction=useMemo(()=>({outcome:"win" as const,count:0}),[]);
 useEffect(()=>{if(won)rewardRef.current?.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});},[won]);
 const worker=useRef<Worker|null>(null),timer=useRef<number|undefined>(undefined),busy=useRef(false);
 useEffect(()=>()=>{worker.current?.terminate();window.clearTimeout(timer.current);},[]);
 const run=()=>{
  if(busy.current||won)return;
  if(!levelBossStructure(code)){setReports([]);setOutput("");markLoss();setError("Mancano alcune istruzioni richieste.\n- Usa la moltiplicazione.\n- Usa if ed else.\n- Combina le condizioni con and.\n- Stampa con print().");return;}
  busy.current=true;setRunning(true);setError("");setOutput("");setReports([]);setShowLoss(false);
  const tests=conditionTests(code,levelBossCases);
  let w:Worker;
  try{w=new Worker(new URL("./python.worker.ts",import.meta.url),{type:"module"});}catch{busy.current=false;setRunning(false);setError("Impossibile avviare Python. Riprova.");return;}
  worker.current=w;
  const finish=()=>{window.clearTimeout(timer.current);w.terminate();worker.current=null;busy.current=false;setRunning(false);};
  const fail=(message:string)=>{finish();setError(message);};
  timer.current=window.setTimeout(()=>fail("Caricamento del motore Python scaduto."),30000);
  w.onmessage=(event:MessageEvent<{ready:true}|{ok:true;output:string;caseResults?:CaseExecution[]}|{ok:false;error:string}>)=>{
   const data=event.data;
   if("ready" in data){window.clearTimeout(timer.current);timer.current=window.setTimeout(()=>{markLoss();fail("Tempo di esecuzione superato.");},10000);return;}
   finish();
   if(!data.ok){markLoss();setError(data.error);return;}
   setOutput(data.output);
   const report=compareTests(tests,data.caseResults??[]);setReports(report);
   if(!report.every(c=>c.passed)){markLoss();setError("Una o più delle otto prove non sono corrette.\n- Controlla quantità non valide e prezzo zero.\n- Verifica la soglia inclusiva.\n- Controlla l'uso della tessera.");return;}
   if(!saveLevelBoss(character)){setError("Vittoria non salvata: memoria locale non disponibile. Riprova.");return;}
   onVictory();
  };
  w.onerror=()=>fail("Errore di caricamento del motore Python.");
  try{w.postMessage({code,programs:tests.map(t=>t.code)});}catch{fail("Impossibile avviare la verifica. Riprova.");}
 };
 const base=import.meta.env.BASE_URL;
 return <main className="app-shell level-boss-shell">
  <header className="topbar"><div><p className="eyebrow">PYTHON · SFIDA CONCLUSIVA DEL CORSO</p><h1>Il Terminale Centrale</h1></div><button className="scene-back menu-return" disabled={running} onClick={onBack}>← Menu corsi</button></header>
  <div className="game-panel"><div className="game-heading"><h2>{won?"BOSS SCONFITTO":"BOSS FINALE"}</h2></div><div className="world-stage boss-arena"><img className="world-background" src={base+"assets/worlds/centro-estetico-x-manichini/05-miniboss.webp"} alt="Controllo spedizioni del centro estetico per manichini"/>
  <span className="world-hero" style={{backgroundImage:"url("+base+"assets/characters/"+heroAtlasFile(character,stage)+")",backgroundSize:heroBackgroundSize(stage)}} role="img" aria-label={CHARACTERS[character].name}/>
  <div className={"central-boss"+(won?" central-boss-won":"")} aria-label="Terminale centrale delle spedizioni"><div className="central-boss-screen"><strong>{won?"✓":"!"}</strong><span>{won?"SISTEMA OK":"ERRORE"}</span></div><div className="central-boss-controls"><i/><i/><i/></div></div></div></div>
  <section className="mission-card"><div className="mission-content">{won?<><div ref={rewardRef} className="victory-banner" role="status"><p className="eyebrow">CORSO PYTHON COMPLETATO</p><h2>BOSS SCONFITTO!</h2><div className="victory-character"><PlacementCharacter character={character} stage={stage} reaction={reaction}/></div><Trophy id="supermarket"/><strong className="career-xp">+{LEVEL_BOSS_XP} XP · Corso completato</strong><p>Hai ottenuto la medaglia e il nuovo distintivo del personaggio.</p></div><button className="mission-primary" onClick={onNext}>Torna al menu corsi</button></>:<>
   <FinalBossExercise/>
   <textarea className="python-editor" value={code} disabled={running} onChange={e=>{setCode(e.target.value);setReports([]);setError("");setOutput("");setShowLoss(false);try{localStorage.setItem("code-quest:level-boss:draft:"+character,e.target.value);}catch{/* no storage */}}} aria-label="Codice per il Boss finale" spellCheck={false} placeholder="# Scrivi il programma da zero"/>
   <button className="mission-primary" disabled={running} onClick={run}>{running?"Verifica del Boss…":"▶ Affronta il Boss finale"}</button>{output&&<pre className="python-output" role="status">{output}</pre>}{!running&&<CaseResults reports={reports}/>} {error&&<>{showLoss&&<div ref={failureRef}><FailureReaction character={character} count={lossCount-1} stage={stage}/></div>}<ExerciseError message={error}/></>}
  </>}</div></section>
 </main>;
}


