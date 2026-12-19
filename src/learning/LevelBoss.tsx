import { useEffect, useMemo, useRef, useState } from "react";
import { CHARACTERS, type CharacterId } from "../game/characters";
import { LEVEL_BOSS_XP, saveLevelBoss } from "../game/career";
import { conditionCaseProgram, matchesCaseOutput } from "./conditions";
import { levelBossCases, levelBossStructure } from "./levelBossLogic";
import PlacementCharacter from "./PlacementCharacter";
import { Trophy } from "./CareerCard";
import "./worldPreview.css";

export default function LevelBoss({character,won,onBack,onVictory,onNext}:{character:CharacterId;won:boolean;onBack:()=>void;onVictory:()=>void;onNext:()=>void}){
 const [code,setCode]=useState(()=>{try{return localStorage.getItem("code-quest:level-boss:draft:"+character)??"";}catch{return "";}});
 const [running,setRunning]=useState(false),[error,setError]=useState(""),[output,setOutput]=useState("");
 const rewardRef=useRef<HTMLDivElement>(null);
 const reaction=useMemo(()=>({outcome:"win" as const,count:0}),[]);
 useEffect(()=>{if(won)rewardRef.current?.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});},[won]);
 const worker=useRef<Worker|null>(null),timer=useRef<number|undefined>(undefined),busy=useRef(false);
 useEffect(()=>()=>{worker.current?.terminate();window.clearTimeout(timer.current);},[]);
 const run=()=>{
  if(busy.current||won)return;
  if(!levelBossStructure(code)){setError("Combina moltiplicazione, if/else, and e print().");return;}
  busy.current=true;setRunning(true);setError("");setOutput("");
  const w=new Worker(new URL("./python.worker.ts",import.meta.url),{type:"module"});worker.current=w;
  const finish=()=>{window.clearTimeout(timer.current);w.terminate();worker.current=null;busy.current=false;setRunning(false);};
  const fail=(message:string)=>{finish();setError(message);};
  timer.current=window.setTimeout(()=>fail("Caricamento del motore Python scaduto."),30000);
  w.onmessage=(event:MessageEvent<{ready:true}|{ok:true;output:string}|{ok:false;error:string}>)=>{
   const data=event.data;
   if("ready" in data){window.clearTimeout(timer.current);timer.current=window.setTimeout(()=>fail("Tempo di esecuzione superato."),10000);return;}
   finish();
   if(!data.ok){setError(data.error);return;}
   setOutput(data.output);
   if(!matchesCaseOutput(data.output,levelBossCases)){setError("Una o più delle otto prove non sono corrette. Controlla quantità non valide, prezzo zero, soglia inclusiva e tessera.");return;}
   if(!saveLevelBoss(character)){setError("Vittoria non salvata: memoria locale non disponibile. Riprova.");return;}
   onVictory();
  };
  w.onerror=()=>fail("Errore di caricamento del motore Python.");
  w.postMessage({code:conditionCaseProgram(code,levelBossCases)});
 };
 const base=import.meta.env.BASE_URL;
 return <main className="app-shell level-boss-shell">
  <header className="topbar"><div><p className="eyebrow">PYTHON · SUPERAMENTO LIVELLO 1</p><h1>La Cassa Centrale</h1></div><button className="scene-back menu-return" disabled={running} onClick={onBack}>← Menu corsi</button></header>
  <div className="game-panel"><div className="game-heading"><h2>{won?"BOSS SCONFITTO":"BOSS FINALE"}</h2></div><div className="world-stage boss-arena"><img className="world-background" src={base+"assets/worlds/supermarket/05-cassa.webp"} alt="Casse del supermercato"/>
  <span className="world-hero" style={{backgroundImage:"url("+base+"assets/characters/"+CHARACTERS[character].file+")"}} role="img" aria-label={CHARACTERS[character].name}/>
  <div className={"central-boss"+(won?" central-boss-won":"")} aria-label="Terminale della cassa centrale"><div className="central-boss-screen"><strong>{won?"✓":"!"}</strong><span>{won?"SISTEMA OK":"ERRORE"}</span></div><div className="central-boss-controls"><i/><i/><i/></div></div></div></div>
  <section className="mission-card"><div className="mission-content">{won?<><div ref={rewardRef} className="victory-banner" role="status"><p className="eyebrow">LIVELLO 1 COMPLETATO</p><h2>BOSS SCONFITTO!</h2><div className="victory-character"><PlacementCharacter character={character} reaction={reaction}/></div><Trophy id="supermarket"/><strong className="career-xp">+{LEVEL_BOSS_XP} XP · Livello 2 sbloccato</strong><p>Hai ottenuto la medaglia e il nuovo distintivo del personaggio.</p></div><button className="mission-primary" onClick={onNext}>Entra nella fabbrica di occhi di vetro →</button></>:<>
   <h3>Il programma definitivo</h3><p>La cassa centrale deve verificare gli ordini e calcolare lo sconto. Combina variabili, calcoli e condizioni in un unico programma.</p><p>Il sistema fornisce <code>prezzo</code>, <code>quantita</code> (numeri interi) e <code>tessera</code> (booleano). Non assegnare questi dati. Stampa una sola riga per ogni ordine:</p><ol><li>Se prezzo è negativo o quantità è minore o uguale a zero, stampa <strong>ERRORE</strong>.</li><li>Altrimenti calcola il totale (prezzo × quantità).</li><li>Se il totale è almeno 20 e tessera è vera, sottrai 3 al totale.</li><li>Stampa il totale finale come numero.</li></ol><p>Il codice viene eseguito su otto casi, inclusi i valori limite. Devono riuscire tutti.</p>
   <textarea className="python-editor" value={code} disabled={running} onChange={e=>{setCode(e.target.value);try{localStorage.setItem("code-quest:level-boss:draft:"+character,e.target.value);}catch{/* no storage */}}} aria-label="Codice per il Boss finale" spellCheck={false} placeholder="# Scrivi il programma da zero"/>
   <button className="mission-primary" disabled={running} onClick={run}>{running?"Verifica del Boss…":"▶ Affronta il Boss finale"}</button>{output&&<pre className="python-output" role="status">{output}</pre>}{error&&<pre className="python-output error" role="alert">{error}</pre>}
  </>}</div></section>
 </main>;
}
