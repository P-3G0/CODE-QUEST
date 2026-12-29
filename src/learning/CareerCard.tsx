import { heroPortraitFile, EVOLUTION_COLORS } from "../game/evolution";
import { useEffect, useRef, type ReactNode } from "react";
import { CHARACTERS, type CharacterId } from "../game/characters";
import type { AcademyProfile, AcademyAward } from "../game/academy";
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
export default function CareerCard({career,character,compact=false,academy}:{career:Career;character:CharacterId;compact?:boolean;academy?:AcademyProfile}){
 const profile=academy??career;
 const awards=academy?.awards??career.trophies.map(id=>({id:"python:"+id,course:"python" as const,...TROPHIES[id]}));
 return <section className={"career-card"+(compact?" career-compact":"")} aria-label="Progressi e inventario">
  <div className="career-profile"><div className={"career-portrait"+(profile.evolution>1?" evolved":"")}><img src={import.meta.env.BASE_URL+"assets/characters/"+heroPortraitFile(character,profile.evolution)} alt={CHARACTERS[character].name}/>{profile.evolution>1&&<span className="evolution-star" style={{color:EVOLUTION_COLORS[profile.evolution]}} aria-label={"Evoluzione "+profile.evolution}>★</span>}</div><div><p className="eyebrow">LIVELLO {profile.level} · {profile.rank}</p><h2>{CHARACTERS[character].name}</h2><p className="evolution-title" style={{color:EVOLUTION_COLORS[profile.evolution]}}>{profile.evolution}/5 · {profile.evolutionName}</p><strong className="career-xp">{profile.xp} XP</strong>{academy&&<small className="academy-xp-label">Carriera globale</small>}</div></div>
  <h3>{compact?"Traguardi":"Inventario"} · {awards.length} oggetti</h3>
  {awards.length?<div className="trophy-grid">{(compact?awards.slice(-1):awards).map(award=><Award award={award} key={award.id}/>)}</div>:<p>Completa il primo mini-Boss per conquistare un oggetto-conoscenza.</p>}
  {compact&&awards.length>1&&<details className="dashboard-details"><summary>Mostra gli altri traguardi ({awards.length-1})</summary><div className="trophy-grid">{awards.slice(0,-1).map(award=><Award award={award} key={award.id}/>)}</div></details>}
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
