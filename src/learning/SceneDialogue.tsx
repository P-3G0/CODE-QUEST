import { useCallback,useEffect,useRef,useState,type CSSProperties } from "react";
import { reducedMotion } from "../game/navigation";
import { dialoguePages,speechDuration,type DialogueActor,type DialogueLine } from "./sceneDialogue";
import "./sceneDialogue.css";

export type Speak=(actor:DialogueActor|null,duration:number)=>void;
/** CSS actors use the same timed speech cue as Phaser actors. Stop on unmount,
 * on hiding or during gameplay reactions. */
export function useSpeaking(){
 const [speaking,setSpeaking]=useState<DialogueActor|null>(null);
 const timer=useRef<number|undefined>(undefined);
 const speak=useCallback<Speak>((actor,duration)=>{
  window.clearTimeout(timer.current);
  if(!actor||!duration||reducedMotion()){setSpeaking(null);return;}
  setSpeaking(actor);timer.current=window.setTimeout(()=>setSpeaking(null),duration);
 },[]);
 useEffect(()=>()=>window.clearTimeout(timer.current),[]);
 return {speaking,speak};
}
export default function SceneDialogue({lines,onSpeak}:{lines:readonly DialogueLine[];onSpeak?:Speak}){
 const pages=dialoguePages(lines);
 const [index,setIndex]=useState(0),[hidden,setHidden]=useState(false),[replay,setReplay]=useState(0);
 const page=pages[Math.min(index,pages.length-1)];
 const actor=page?.actor,text=page?.text;
 useEffect(()=>{
  if(!hidden&&actor&&text)onSpeak?.(actor,speechDuration(text));
  else onSpeak?.(null,0);
  return()=>onSpeak?.(null,0);
 },[actor,text,index,hidden,replay,onSpeak]);
 if(!page)return null;
 if(hidden)return <button className="dialogue-reopen" type="button" onClick={()=>setHidden(false)}>💬 Riapri dialogo</button>;
 return <section className={"scene-dialogue dialogue-"+page.actor} aria-label="Dialogo nella scena" style={{"--dialogue-tail":Math.max(7,Math.min(93,(page.x-4)/.92))+"%"} as CSSProperties}>
  <header className="dialogue-header"><strong>{page.name}</strong><button type="button" aria-label="Nascondi dialogo" title="Nascondi dialogo" onClick={()=>setHidden(true)}>×</button></header>
  <p className="dialogue-text" aria-live="polite" key={index}>{page.text}</p>
  <div className="dialogue-nav"><button type="button" aria-label="Battuta precedente" disabled={index===0} onClick={()=>setIndex(i=>Math.max(0,i-1))}>‹</button><span>{index+1}/{pages.length}</span><button type="button" aria-label="Rianima battuta" title="Rianima battuta" onClick={()=>setReplay(n=>n+1)}>↻</button>{index<pages.length-1?<button type="button" aria-label="Battuta successiva" onClick={()=>setIndex(i=>i+1)}>›</button>:<button type="button" aria-label="Chiudi dialogo" onClick={()=>setHidden(true)}>✓</button>}</div>
 </section>;
}
