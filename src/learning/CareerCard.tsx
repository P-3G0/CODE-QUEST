import { heroPortraitFile, EVOLUTION_COLORS, EVOLUTION_NAMES, type EvolutionStage } from "../game/evolution";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { CHARACTERS, type CharacterId } from "../game/characters";
import type { AcademyProfile, AcademyAward } from "../game/academy";
import { COURSE_CATALOG } from "../game/courseCatalog";
import EvolutionAnimation from "./EvolutionAnimation";
import {REWARD_ART_FILE,REWARD_ART_COLUMNS,REWARD_ART_ROWS,rewardArtPosition} from "../game/rewardArt";
import { TROPHIES, type Career, type TrophyId } from "../game/career";
function RewardIcon({id,symbol}:{id:string;symbol:string}){
 const position=rewardArtPosition(id);
 return position===null?<span className="trophy-icon" aria-hidden="true">{symbol}</span>:<span className="trophy-icon reward-art" aria-hidden="true" data-reward-art={id} style={{backgroundImage:`url(${import.meta.env.BASE_URL}${REWARD_ART_FILE})`,backgroundPosition:position,backgroundSize:`${REWARD_ART_COLUMNS*100}% ${REWARD_ART_ROWS*100}%`}}/>;
}
export function Trophy({id}:{id:TrophyId}){
 const item=TROPHIES[id];
 return <div className={"quest-trophy trophy-"+id}><RewardIcon id={"python:"+id} symbol={item.symbol}/><div><strong>{item.name}</strong><small>{item.description}</small></div></div>;
}
export function Award({award}:{award:AcademyAward}){
 return <div className={"quest-trophy trophy-"+award.id.split(":").slice(-1)[0]}><RewardIcon id={award.id} symbol={award.symbol}/><div><strong>{award.name}</strong><small>{award.description}</small></div></div>;
}

const EVOLUTION_STAGES:EvolutionStage[]=[1,2,3,4,5];
export function CharacterProfile({character,career,academy,awards,onClose}:{character:CharacterId;career:Career;academy?:AcademyProfile;awards:AcademyAward[];onClose:()=>void}){
 const ref=useRef<HTMLDialogElement>(null),titleId=useId();
 const [replay,setReplay]=useState(false);
 const profile=academy??career;
 const courses=academy?.courses.filter(c=>c.started||c.xp>0||c.completed>0||c.awards.length>0)??[];
 const groups=COURSE_CATALOG.map(course=>({course,items:awards.filter(award=>award.course===course.id)})).filter(group=>group.items.length>0);
 const next=profile.evolution===1?"Sblocca l’evoluzione successiva completando 3 missioni o sconfiggendo un boss finale.":profile.evolution===2?"Prossimo traguardo: 7 missioni completate.":profile.evolution===3?"Prossimo traguardo: 12 missioni completate.":profile.evolution===4?"Prossimo traguardo: ottieni un attestato.":"Evoluzione massima raggiunta!";
 useEffect(()=>{
  const dialog=ref.current;if(!dialog)return;
  if(!dialog.open)dialog.showModal();
  const previous=document.body.style.overflow;document.body.style.overflow="hidden";
  return ()=>{document.body.style.overflow=previous;};
 },[]);
 return <><dialog ref={ref} className="character-sheet" aria-labelledby={titleId} onClose={onClose} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close();}}>
  <div className="character-sheet-inner">
   <header className="character-sheet-header"><h2 id={titleId}>Scheda personaggio</h2><button type="button" className="scene-back character-sheet-close" aria-label="Chiudi scheda personaggio" onClick={()=>ref.current?.close()}>✕</button></header>
   <div className="character-sheet-layout">
    <div className="character-sheet-identity">
     <div className="character-sheet-hero" style={{borderColor:EVOLUTION_COLORS[profile.evolution]}}><img src={import.meta.env.BASE_URL+"assets/characters/"+heroPortraitFile(character,profile.evolution)} alt={CHARACTERS[character].name+" · "+profile.evolutionName}/></div>
     <div className="character-sheet-name"><h3>{CHARACTERS[character].name}</h3><span style={{color:EVOLUTION_COLORS[profile.evolution]}}>{profile.evolutionName} · Livello {profile.level}</span><strong className="character-sheet-xp">{profile.xp} XP</strong><small>Esperienza globale</small>{profile.evolution>1&&<button type="button" className="scene-back evolution-replay" onClick={()=>setReplay(true)}>▶ Rivedi evoluzione</button>}</div>
     <section className="character-sheet-evolution" aria-label="Evoluzione personaggio"><h3>Evoluzione {profile.evolution}/5</h3><ol>{EVOLUTION_STAGES.map(stage=><li key={stage} className={stage===profile.evolution?"evolution-current":stage<profile.evolution?"evolution-unlocked":"evolution-locked"} aria-current={stage===profile.evolution?"step":undefined}><span style={{color:stage<=profile.evolution?EVOLUTION_COLORS[stage]:undefined}}>{stage}</span><small>{EVOLUTION_NAMES[stage]}</small></li>)}</ol><p>{next}</p></section>
     {academy&&<div className="character-sheet-stats"><div><strong>{academy.completed}</strong><small>Missioni</small></div><div><strong>{academy.started}</strong><small>Corsi iniziati</small></div><div><strong>{academy.certificates}</strong><small>Attestati</small></div></div>}
    </div>
    <div className="character-sheet-records">
     <section aria-label="Corsi del personaggio"><h3>I miei corsi</h3>
      {courses.length?courses.map(c=>{const course=COURSE_CATALOG.find(item=>item.id===c.course);return <article className="character-course" key={c.course}><div className="character-course-heading">{course&&<img src={import.meta.env.BASE_URL+course.icon} alt=""/>}<h4>{course?.title??c.course}</h4><strong>{c.xp} XP</strong></div><div className="character-course-progress"><span>{c.completed}/{c.total} missioni</span><span>{c.bossWon?"Concluso":"In corso"}</span></div><progress value={c.completed} max={Math.max(1,c.total)} aria-label={"Avanzamento "+(course?.title??c.course)}/>{c.checkpoint&&!c.bossWon&&<small>{c.checkpoint}</small>}</article>;}):<p className="character-sheet-empty">{academy?"Non hai ancora iniziato un corso.":"Python · "+career.xp+" XP"}</p>}
     </section>
     <section aria-label="Inventario del personaggio"><h3>Inventario · {awards.length} oggetti</h3>
      {groups.length?groups.map(({course,items})=><section className="character-inventory-group" key={course.id} aria-label={"Oggetti "+course.title}><h4><img src={import.meta.env.BASE_URL+course.icon} alt=""/>{course.title} <small>{items.length}</small></h4><div className="trophy-grid">{items.map(award=><Award key={award.id} award={award}/>)}</div></section>):<p className="character-sheet-empty">Non hai ancora conquistato oggetti.</p>}
     </section>
    </div>
   </div>
  </div>
 </dialog>{replay&&profile.evolution>1&&<EvolutionAnimation transition={{character,from:(profile.evolution-1) as EvolutionStage,to:profile.evolution}} replay onFinish={()=>setReplay(false)}/>}</>;
}

export default function CareerCard({career,character,compact=false,academy}:{career:Career;character:CharacterId;compact?:boolean;academy?:AcademyProfile}){
 const [profileOpen,setProfileOpen]=useState(false);
 const portraitTrigger=useRef<HTMLButtonElement>(null);
 const profile=academy??career;
 const awards=academy?.awards??career.trophies.map(id=>({id:"python:"+id,course:"python" as const,...TROPHIES[id]}));
 return <section className={"career-card"+(compact?" career-compact":"")} aria-label="Progressi e inventario">
  <div className="career-profile"><button ref={portraitTrigger} type="button" className={"career-portrait career-portrait-trigger"+(profile.evolution>1?" evolved":"")} aria-label="Apri scheda personaggio" aria-haspopup="dialog" title="Apri scheda personaggio" onClick={()=>setProfileOpen(true)}><img src={import.meta.env.BASE_URL+"assets/characters/"+heroPortraitFile(character,profile.evolution)} alt={CHARACTERS[character].name}/>{profile.evolution>1&&<span className="evolution-star" style={{color:EVOLUTION_COLORS[profile.evolution]}} aria-label={"Evoluzione "+profile.evolution}>★</span>}<span className="career-portrait-expand" aria-hidden="true">↗</span></button><div><p className="eyebrow">LIVELLO {profile.level} · {profile.rank}</p><h2>{CHARACTERS[character].name}</h2><p className="evolution-title" style={{color:EVOLUTION_COLORS[profile.evolution]}}>{profile.evolution}/5 · {profile.evolutionName}</p><strong className="career-xp">{profile.xp} XP</strong>{academy&&<small className="academy-xp-label">Carriera globale</small>}</div></div>
  <h3>{compact?"Traguardi":"Inventario"} · {awards.length} oggetti</h3>
  {awards.length?<div className="trophy-grid">{(compact?awards.slice(-1):awards).map(award=><Award award={award} key={award.id}/>)}</div>:<p>Completa il primo mini-Boss per conquistare un oggetto-conoscenza.</p>}
  {compact&&awards.length>1&&<details className="dashboard-details"><summary>Mostra gli altri traguardi ({awards.length-1})</summary><div className="trophy-grid">{awards.slice(0,-1).map(award=><Award award={award} key={award.id}/>)}</div></details>}
  {profileOpen&&<CharacterProfile character={character} career={career} academy={academy} awards={awards} onClose={()=>{setProfileOpen(false);portraitTrigger.current?.focus({preventScroll:true});}}/>}
 </section>;
}
export function MissionVictory({id,characterName,children,practice=false}:{id:TrophyId;characterName:string;character:CharacterId;children?:ReactNode;practice?:boolean}){
 const ref=useRef<HTMLElement>(null);
 useEffect(()=>{ref.current?.focus({preventScroll:true});ref.current?.scrollIntoView({block:"start",behavior:"auto"});},[]);
 return <section ref={ref} tabIndex={-1} className="victory-banner mission-reward" aria-label="Ricompensa missione">
  <div role="status"><h2>VITTORIA!</h2><p>{characterName} ha completato la missione.</p>{practice?<strong className="career-xp">Allenamento completato · nessun XP aggiuntivo</strong>:<><p className="reward-unlocked">OGGETTO CONQUISTATO · AGGIUNTO ALL’INVENTARIO</p><Trophy id={id}/><strong className="career-xp">100 XP complessivi</strong></>}</div>
  {children}
 </section>;
}
