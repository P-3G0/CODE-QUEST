import { useEffect, useState, type ReactNode } from "react";
import { CHARACTERS, CHARACTER_IDS, type CharacterId } from "../game/characters";
import { destinationLabel, destinationHero, courseCheckpoint, checkpointImage, readCareer, reducedMotion, MOTION_KEY, stored, type Destination } from "../game/navigation";
import { readAcademy } from "../game/academy";
import { heroPortraitFile } from "../game/evolution";
import CareerCard from "./CareerCard";

export type MenuView="home"|"choose"|"academy"|"courses"|"sql"|"worlds"|"achievements"|"settings";
const scenes=["supermarket","centro-estetico-x-manichini","vivaio-piante-finte","ufficio","banca"];
const base=import.meta.env.BASE_URL;
export function StartMenu({resume,onContinue,onNavigate,onCloud,cloudStatus}:{onCloud?:()=>void;cloudStatus?:string;resume:Destination|null;onContinue:()=>void;onNavigate:(view:MenuView)=>void}){
 const [frame,setFrame]=useState(0);
 const checkpoint=resume?.kind==="sql"?resume:resume?courseCheckpoint(resume.character):null;
 const backdrop=checkpointImage(checkpoint,base);
 useEffect(()=>{if(resume||reducedMotion())return;const t=window.setInterval(()=>setFrame(n=>(n+1)%scenes.length),6500);return()=>window.clearInterval(t);},[resume?.character]);
 const actions:[string,string,string,MenuView][]=[
  ["▤","I MIEI CORSI","Scegli il corso con il personaggio attivo","academy"],
  ["＋","PERSONAGGI","Scegli il protagonista","choose"],
  ["◇","ESPLORA IL MONDO","Mappa delle ambientazioni","worlds"],
  ["★","I TUOI TRAGUARDI","XP, premi, evoluzioni e attestati","achievements"],
  ["⚙","IMPOSTAZIONI","Animazioni e salvataggi","settings"]
 ];
 return <main className="start-menu" aria-label="Menu principale">
  <div className="start-backdrop" aria-hidden="true">{resume?(backdrop&&<img className="active" src={backdrop} alt=""/>):scenes.map((scene,i)=><img key={scene} className={i===frame?"active":""} src={base+"assets/worlds/"+scene+"/01-ingresso.webp"} alt=""/>)}</div>
  <div className="start-content">
   <header className="start-brand"><img src={base+"assets/branding/codequest-logo.png"} alt="CODEQUEST"/><p>TURNO ZERO</p></header>
   <div className="start-actions">
    <button className="start-action start-continue" disabled={!resume} onClick={onContinue}><span className="start-icon" aria-hidden="true">▶</span><span className="start-action-copy"><strong>CONTINUA</strong><small>{resume?destinationHero(resume)+" · "+destinationLabel(resume.kind==="placement"?resume:checkpoint??resume):"Nessuna partita salvata"}</small></span>{resume&&<img className="start-portrait" src={base+"assets/characters/"+heroPortraitFile(resume.character,readAcademy(resume.character).evolution)} alt=""/>}<span aria-hidden="true">›</span></button>
    {onCloud&&<button className="start-action" onClick={onCloud}><span className="start-icon" aria-hidden="true">☁</span><span className="start-action-copy"><strong>SALVATAGGI CLOUD</strong><small>{cloudStatus??"Salvataggio locale"}</small></span><span aria-hidden="true">›</span></button>}
    {actions.map(([icon,title,description,view])=><button key={view} className="start-action" onClick={()=>onNavigate(view)}><span className="start-icon" aria-hidden="true">{icon}</span><span className="start-action-copy"><strong>{title}</strong><small>{description}</small></span><span aria-hidden="true">›</span></button>)}
   </div>
  </div>
 </main>;
}
export function MenuPage({title,onBack,children}:{title:string;onBack:()=>void;children:ReactNode}){
 return <main className="app-shell course-shell start-subpage"><header className="course-top"><h1>{title}</h1><button className="scene-back" onClick={onBack}>← Menu principale</button></header>{children}</main>;
}
export function Achievements({character,onBack,onExam}:{character:CharacterId;onBack:()=>void;onExam:(id:CharacterId)=>void}){
 const [id,setId]=useState(character);
 const career=readCareer(id);
 return <MenuPage title="I TUOI TRAGUARDI" onBack={onBack}><div className="achievement-select" role="group" aria-label="Scegli protagonista">{CHARACTER_IDS.map(c=><button className="scene-back" key={c} aria-pressed={id===c} onClick={()=>setId(c)}>{CHARACTERS[c].name}</button>)}</div><CareerCard career={career} character={id} academy={readAcademy(id,career)}/>{career.certified&&<button className="mission-primary" onClick={()=>onExam(id)}>Rivedi attestato</button>}</MenuPage>;
}
export function Settings({onBack,onSaves,onCloud,cloudStatus}:{onCloud?:()=>void;cloudStatus?:string;onBack:()=>void;onSaves:()=>void}){
 const [reduced,setReduced]=useState(()=>stored(MOTION_KEY)==="true");
 const [saved,setSaved]=useState(true);
 return <MenuPage title="IMPOSTAZIONI" onBack={onBack}><section className="mission-card"><div className="mission-content"><h2>Animazioni</h2><label className="motion-option"><input type="checkbox" checked={reduced} onChange={e=>{const value=e.target.checked;try{localStorage.setItem(MOTION_KEY,String(value));setReduced(value);setSaved(true);}catch{setSaved(false);}}}/> Riduci i movimenti e le transizioni</label><p>Le preferenze di accessibilità del dispositivo restano sempre rispettate.</p>{!saved&&<p role="alert">Impossibile salvare la preferenza.</p>}<h2>Salvataggi</h2><p>In modalità ospite i progressi restano su questo dispositivo; sono separati per protagonista e corso. Puoi riavviare una singola missione con conferma, senza cancellare gli altri salvataggi.</p><button className="mission-primary" onClick={onSaves}>Gestisci i salvataggi locali</button>{onCloud&&<><h2>Salvataggi cloud</h2><p>{cloudStatus}</p><button className="mission-primary" onClick={onCloud}>Salvataggi cloud</button></>}</div></section></MenuPage>;
}
