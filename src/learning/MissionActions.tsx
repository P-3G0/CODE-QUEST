import {useState} from "react";
import "./missionActions.css";
export default function MissionActions({onRestart,onPractice,disabled=false,practice=false}:{onRestart?:()=>boolean;onPractice?:()=>void;disabled?:boolean;practice?:boolean}){
 const [confirm,setConfirm]=useState(false),[error,setError]=useState(false);
 if(onPractice)return <button type="button" className="scene-back mission-action" disabled={disabled} onClick={onPractice}>ALLENATI</button>;
 if(!onRestart)return null;
 return <div className="mission-management-actions"><button type="button" className="scene-back mission-action" disabled={disabled} onClick={()=>{setConfirm(v=>!v);setError(false);}}>RICOMINCIA MISSIONE</button>
 {confirm&&<div className="reset-confirm" role="group" aria-label="Conferma riavvio missione"><p>Riparti dal briefing con nuovi esercizi. {practice?"Le risposte e il codice dell’allenamento saranno azzerati.":"Le risposte, il codice e gli eventuali XP parziali di questa missione saranno azzerati. Le missioni completate, i loro premi e gli altri corsi restano intatti."}</p><div className="course-actions"><button type="button" className="mission-primary" disabled={disabled} onClick={()=>{if(onRestart()){setConfirm(false);setError(false);}else setError(true);}}>Conferma riavvio</button><button type="button" className="scene-back" onClick={()=>setConfirm(false)}>Annulla</button></div>{error&&<p role="alert">Riavvio non eseguito. Verifica che il salvataggio sia disponibile.</p>}</div>}
 </div>;
}
