import { heroAtlasFile, heroBackgroundSize, type EvolutionStage } from "../game/evolution";
import { FinalBossExercise } from "./ExerciseBriefs";
import { ExerciseError } from "./TeachingContent";
import { useEffect, useMemo, useRef, useState } from "react";
import { CHARACTERS, type CharacterId } from "../game/characters";
import { LEVEL_BOSS_XP, saveLevelBoss } from "../game/career";
import { conditionCaseProgram, matchesCaseOutput } from "./conditions";
import { levelBossCases, levelBossStructure } from "./levelBossLogic";
import PlacementCharacter from "./PlacementCharacter";
import FailureReaction from "./FailureReaction";
import { Trophy } from "./CareerCard";
import "./worldPreview.css";

export default function LevelBoss({character,won,onBack,onVictory,onNext,stage=1}:{character:CharacterId;stage?:EvolutionStage;won:boolean;onBack:()=>void;onVictory:()=>void;onNext:()=>void}){
 const [code,setCode]=useState(()=>{try{return localStorage.getItem("code-quest:level-boss:draft:"+character)??"";}catch{return "";}});
 const [running,setRunning]=useState(false),[error,setError]=useState(""),[output,setOutput]=useState("");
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
  if(!levelBossStructure(code)){markLoss();setError("Mancano alcune istruzioni richieste.\n- Usa la moltiplicazione.\n- Usa if ed else.\n- Combina le condizioni con and.\n- Stampa con print().");return;}
  busy.current=true;setRunning(true);setError("");setOutput("");setShowLoss(false);
  const w=new Worker(new URL("./python.worker.ts",import.meta.url),{type:"module"});worker.current=w;
  const finish=()=>{window.clearTimeout(timer.current);w.terminate();worker.current=null;busy.current=false;setRunning(false);};
  const fail=(message:string)=>{finish();setError(message);};
  timer.current=window.setTimeout(()=>fail("Caricamento del motore Python scaduto."),30000);
  w.onmessage=(event:MessageEvent<{ready:true}|{ok:true;output:string}|{ok:false;error:string}>)=>{
   const data=event.data;
   if("ready" in data){window.clearTimeout(timer.current);timer.current=window.setTimeout(()=>{markLoss();fail("Tempo di esecuzione superato.");},10000);return;}
   finish();
   if(!data.ok){markLoss();setError(data.error);return;}
   setOutput(data.output);
   if(!matchesCaseOutput(data.output,levelBossCases)){markLoss();setError("Una o più delle otto prove non sono corrette.\n- Controlla quantità non valide e prezzo zero.\n- Verifica la soglia inclusiva.\n- Controlla l'uso della tessera.");return;}
   if(!saveLevelBoss(character)){setError("Vittoria non salvata: memoria locale non disponibile. Riprova.");return;}
   onVictory();
  };
  w.onerror=()=>fail("Errore di caricamento del motore Python.");
  w.postMessage({code:conditionCaseProgram(code,levelBossCases)});
 };
 const base=import.meta.env.BASE_URL;
 return <main className="app-shell level-boss-shell">
  <header className="topbar"><div><p className="eyebrow">PYTHON · SUPERAMENTO LIVELLO 1</p><h1>Il Terminale Centrale</h1></div><button className="scene-back menu-return" disabled={running} onClick={onBack}>← Menu corsi</button></header>
  <div className="game-panel"><div className="game-heading"><h2>{won?"BOSS SCONFITTO":"BOSS FINALE"}</h2></div><div className="world-stage boss-arena"><img className="world-background" src={base+"assets/worlds/centro-estetico-x-manichini/05-miniboss.webp"} alt="Controllo spedizioni del centro estetico per manichini"/>
  <span className="world-hero" style={{backgroundImage:"url("+base+"assets/characters/"+heroAtlasFile(character,stage)+")",backgroundSize:heroBackgroundSize(stage)}} role="img" aria-label={CHARACTERS[character].name}/>
  <div className={"central-boss"+(won?" central-boss-won":"")} aria-label="Terminale centrale delle spedizioni"><div className="central-boss-screen"><strong>{won?"✓":"!"}</strong><span>{won?"SISTEMA OK":"ERRORE"}</span></div><div className="central-boss-controls"><i/><i/><i/></div></div></div></div>
  <section className="mission-card"><div className="mission-content">{won?<><div ref={rewardRef} className="victory-banner" role="status"><p className="eyebrow">LIVELLO 1 COMPLETATO</p><h2>BOSS SCONFITTO!</h2><div className="victory-character"><PlacementCharacter character={character} stage={stage} reaction={reaction}/></div><Trophy id="supermarket"/><strong className="career-xp">+{LEVEL_BOSS_XP} XP · Livello 2 sbloccato</strong><p>Hai ottenuto la medaglia e il nuovo distintivo del personaggio.</p></div><button className="mission-primary" onClick={onNext}>Entra nel vivaio di piante finte →</button></>:<>
   <FinalBossExercise/>
   <textarea className="python-editor" value={code} disabled={running} onChange={e=>{setCode(e.target.value);try{localStorage.setItem("code-quest:level-boss:draft:"+character,e.target.value);}catch{/* no storage */}}} aria-label="Codice per il Boss finale" spellCheck={false} placeholder="# Scrivi il programma da zero"/>
   <button className="mission-primary" disabled={running} onClick={run}>{running?"Verifica del Boss…":"▶ Affronta il Boss finale"}</button>{output&&<pre className="python-output" role="status">{output}</pre>}{error&&<>{showLoss&&<div ref={failureRef}><FailureReaction character={character} count={lossCount-1} stage={stage}/></div>}<ExerciseError message={error}/></>}
  </>}</div></section>
 </main>;
}

