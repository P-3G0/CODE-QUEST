import { heroPortraitFile, EVOLUTION_COLORS } from "../game/evolution";
import { useEffect, useRef, type ReactNode } from "react";
import { CHARACTERS, type CharacterId } from "../game/characters";
import { TROPHIES, type Career, type TrophyId } from "../game/career";
export function Trophy({id}:{id:TrophyId}){
 const item=TROPHIES[id];
 return <div className={"quest-trophy trophy-"+id}><span className="trophy-icon" aria-hidden="true">{item.symbol}</span><div><strong>{item.name}</strong><small>{item.description}</small></div></div>;
}
export default function CareerCard({career,character,compact=false}:{career:Career;character:CharacterId;compact?:boolean}){
 return <section className={"career-card"+(compact?" career-compact":"")} aria-label="Progressi e inventario">
  <div className="career-profile"><div className={"career-portrait"+(career.evolution>1?" evolved":"")}><img src={import.meta.env.BASE_URL+"assets/characters/"+heroPortraitFile(character,career.evolution)} alt={CHARACTERS[character].name}/>{career.evolution>1&&<span className="evolution-star" style={{color:EVOLUTION_COLORS[career.evolution]}} aria-label={"Evoluzione "+career.evolution}>★</span>}</div><div><p className="eyebrow">LIVELLO {career.level} · {career.rank}</p><h2>{CHARACTERS[character].name}</h2><p className="evolution-title" style={{color:EVOLUTION_COLORS[career.evolution]}}>{career.evolution}/5 · {career.evolutionName}</p><strong className="career-xp">{career.xp} XP</strong></div></div>
  <h3>{compact?"Traguardi":"Inventario"} · {career.trophies.length} oggetti</h3>
  {career.trophies.length?<div className="trophy-grid">{(compact?career.trophies.slice(-1):career.trophies).map(id=><Trophy id={id} key={id}/>)}</div>:<p>Completa il primo mini-Boss per conquistare un oggetto-conoscenza.</p>}
  {compact&&career.trophies.length>1&&<details className="dashboard-details"><summary>Mostra gli altri traguardi ({career.trophies.length-1})</summary><div className="trophy-grid">{career.trophies.slice(0,-1).map(id=><Trophy id={id} key={id}/>)}</div></details>}
 </section>;
}
export function MissionVictory({id,characterName,children}:{id:TrophyId;characterName:string;character:CharacterId;children?:ReactNode}){
 const ref=useRef<HTMLElement>(null);
 useEffect(()=>{ref.current?.focus({preventScroll:true});ref.current?.scrollIntoView({block:"start",behavior:"auto"});},[]);
 return <section ref={ref} tabIndex={-1} className="victory-banner mission-reward" aria-label="Ricompensa missione">
  <div role="status"><h2>VITTORIA!</h2><p>{characterName} ha completato la missione.</p><p className="reward-unlocked">OGGETTO CONQUISTATO · AGGIUNTO ALL'INVENTARIO</p><Trophy id={id}/><strong className="career-xp">100 XP complessivi</strong></div>
  {children}
 </section>;
}
