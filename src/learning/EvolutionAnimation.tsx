import { useEffect,useId,useRef,useState,type CSSProperties } from "react";
import { CHARACTERS,type CharacterId } from "../game/characters";
import { EVOLUTION_COLORS,EVOLUTION_NAMES,heroPortraitFile,type EvolutionStage } from "../game/evolution";
import { reducedMotion } from "../game/navigation";

export type EvolutionTransition={character:CharacterId;from:EvolutionStage;to:EvolutionStage};
const base=import.meta.env.BASE_URL+"assets/characters/";
export default function EvolutionAnimation({transition,replay=false,onFinish}:{transition:EvolutionTransition;replay?:boolean;onFinish:()=>void}){
 const {character,from,to}=transition;
 const dialog=useRef<HTMLDialogElement>(null),before=useRef<HTMLImageElement>(null),after=useRef<HTMLImageElement>(null);
 const titleId=useId();
 const [reduced]=useState(()=>typeof window!=="undefined"&&reducedMotion());
 const [playing,setPlaying]=useState(false),[revealed,setRevealed]=useState(false);
 useEffect(()=>{
  const el=dialog.current;if(!el)return;
  if(!el.open)el.showModal();
  const previous=document.body.style.overflow;document.body.style.overflow="hidden";
  let alive=true,started=false;
  let revealTimer:number|undefined,closeTimer:number|undefined;
  const start=()=>{
   if(!alive||started)return;started=true;setPlaying(true);
   if(reduced)setRevealed(true);
   else revealTimer=window.setTimeout(()=>setRevealed(true),2250);
   if(!replay)closeTimer=window.setTimeout(()=>{if(el.open)el.close();},reduced?1800:5200);
  };
  // Do not start the transformation before its two portraits can be painted.
  const fallback=window.setTimeout(start,1200);
  Promise.allSettled([before.current?.decode(),after.current?.decode()]).then(()=>{window.clearTimeout(fallback);start();});
  return ()=>{alive=false;window.clearTimeout(fallback);window.clearTimeout(revealTimer);window.clearTimeout(closeTimer);document.body.style.overflow=previous;};
 },[reduced,replay]);
 const name=CHARACTERS[character].name;
 return <dialog ref={dialog} className={"evolution-dialog"+(reduced?" evolution-reduced":"")+(playing?" evolution-playing":"")} aria-label="Evoluzione personaggio" aria-describedby={titleId} onClose={onFinish} style={{"--evolution-glow":EVOLUTION_COLORS[to]} as CSSProperties} data-from={from} data-to={to} data-replay={replay?"true":"false"}>
  <div className="evolution-dialog-content">
   <p className="evolution-kicker">{replay?"RIVEDI EVOLUZIONE":"NUOVA EVOLUZIONE SBLOCCATA"}</p>
   <h2 id={titleId}>{name}</h2>
   <div className="evolution-stage-transition"><span>{from}/5 · {EVOLUTION_NAMES[from]}</span><span aria-hidden="true">→</span><strong>{to}/5 · {EVOLUTION_NAMES[to]}</strong></div>
   <div className="evolution-transformation">
    <div className="evolution-platform" aria-hidden="true"/>
    <div className="evolution-aura" aria-hidden="true"/>
    <img ref={before} className="evolution-old" src={base+heroPortraitFile(character,from)} alt={name+" · "+EVOLUTION_NAMES[from]}/>
    <img ref={after} className="evolution-new" src={base+heroPortraitFile(character,to)} alt={name+" · "+EVOLUTION_NAMES[to]}/>
    <div className="evolution-energy" aria-hidden="true">{Array.from({length:12},(_,i)=><i key={i} style={{"--particle":i} as CSSProperties}/>)}</div>
   </div>
   <p className="evolution-message" role="status">{revealed?EVOLUTION_NAMES[to]+"!":"Trasformazione in corso…"}</p>
   <button type="button" className="mission-primary evolution-dismiss" onClick={()=>dialog.current?.close()}>{revealed?(replay?"Chiudi":"Continua"):"Salta animazione"}</button>
  </div>
 </dialog>;
}
