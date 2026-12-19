import { useEffect, useMemo, useRef } from "react";
import PlacementCharacter from "./PlacementCharacter";
import { CHARACTERS, type CharacterId } from "../game/characters";
import { TROPHIES, type Career, type TrophyId } from "../game/career";
export function Trophy({id}:{id:TrophyId}){
 const item=TROPHIES[id];
 return <div className={"quest-trophy trophy-"+id}><span className="trophy-icon" aria-hidden="true">{item.symbol}</span><div><strong>{item.name}</strong><small>{item.description}</small></div></div>;
}
export default function CareerCard({career,character}:{career:Career;character:CharacterId}){
 return <section className="career-card" aria-label="Progressi e inventario">
  <div className="career-profile"><div className={"career-portrait"+(career.level>1?" evolved":"")}><img src={import.meta.env.BASE_URL+"assets/characters/"+character+"/portrait.png"} alt={CHARACTERS[character].name}/>{career.level>1&&<span className="evolution-star" aria-label="Medaglia conquistata">★</span>}</div><div><p className="eyebrow">LIVELLO {career.level} · {career.rank}</p><h2>{CHARACTERS[character].name}</h2><strong className="career-xp">{career.xp} XP</strong></div></div>
  <h3>Inventario · {career.trophies.length} oggetti</h3>
  {career.trophies.length?<div className="trophy-grid">{career.trophies.map(id=><Trophy id={id} key={id}/>)}</div>:<p>Completa il primo mini-Boss per conquistare un oggetto-conoscenza.</p>}
 </section>;
}
export function MissionVictory({id,characterName,character}:{id:TrophyId;characterName:string;character:CharacterId}){
 const ref=useRef<HTMLElement>(null);
 const reaction=useMemo(()=>({outcome:"win" as const,count:0}),[]);
 useEffect(()=>{ref.current?.scrollIntoView({block:"start",behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});},[]);
 return <section ref={ref} className="victory-banner" role="status"><p className="eyebrow">MISSIONE COMPLETATA</p><h2>VITTORIA!</h2><div className="victory-character"><PlacementCharacter character={character} reaction={reaction}/></div><p>{characterName} ha conquistato un nuovo oggetto.</p><Trophy id={id}/><strong className="career-xp">100 XP · salvati nella missione</strong></section>;
}
