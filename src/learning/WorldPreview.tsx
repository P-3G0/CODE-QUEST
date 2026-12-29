import { roomPlacement } from "../game/roomPlacement";
import { heroBaseline } from "../game/actorBaselines";
import { SUPERMARKET_LAYOUT, SUPERMARKET_WORLD, SUPERMARKET_SPRITES } from "../game/SupermarketEnvironment";
import { heroAtlasFile, heroBackgroundSize, type EvolutionStage } from "../game/evolution";
import type { CourseNode } from "./courseRoute";
import { TOPIC_NAMES, type Topic } from "./conditions";
import { MISSION_SCENARIOS, missionWorld } from "./missionContract";
import { useRef, useState } from "react";
import { WORLD_CATALOG, WORLD_STEPS, worldRoomUrl, worldExtraRoomUrl, isWorldReady, hasWorldArt } from "../game/worldCatalog";
import { SQL_MISSIONS } from "./sqlCurriculum";
import { futureWorld,futureEncounterFlip } from "../game/futureWorlds";
import { CHARACTERS, type CharacterId } from "../game/characters";
import "./worldPreview.css";

export default function WorldPreview({ character, onBack, backLabel="← Menu corsi", courseNodes=[], onPlayTopic, stage:heroStage=1, examUnlocked=false, certified=false, onPlayExam }: { character: CharacterId; onBack: () => void;backLabel?:string; courseNodes?:CourseNode[]; onPlayTopic?:(topic:Topic)=>void;stage?:EvolutionStage;examUnlocked?:boolean;certified?:boolean;onPlayExam?:()=>void }) {
  const stageRef = useRef<HTMLElement>(null);
  const [worldId, setWorldId] = useState("supermarket");
  const [step, setStep] = useState(0);
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const world = WORLD_CATALOG.find(item => item.id === worldId) ?? WORLD_CATALOG[0];
  const active = WORLD_STEPS[step];
  const ready = hasWorldArt(world);
  const future = futureWorld(world.id);
  const sqlIndex=SQL_MISSIONS.findIndex(m=>m.worldId===world.id);
  const room = world.rooms[active.roomIndex];
  const url = worldRoomUrl(world, active.roomIndex, import.meta.env.BASE_URL);
  const placement=roomPlacement(world.id,step);
  const extraUrl=worldExtraRoomUrl(world,import.meta.env.BASE_URL);
  const heroTop=100*(placement.floorY/SUPERMARKET_WORLD.height-SUPERMARKET_LAYOUT.playerHeight*heroBaseline(character,heroStage)/SUPERMARKET_SPRITES.nerd.frameSize);
  const heroUrl = import.meta.env.BASE_URL + "assets/characters/" + heroAtlasFile(character,heroStage);
  // Preview actual encounter sprites even for locked missions; no progress is changed.
  const scenario=Object.values(MISSION_SCENARIOS).find(m=>m.worldId===world.id) ?? future;
  const encounter=step===0?scenario?.presenter:step===5?scenario?.miniBoss:undefined;
  const encounterHeight=step===5?SUPERMARKET_LAYOUT.directorHeight:SUPERMARKET_LAYOUT.customerHeight;
  const encounterTop=encounter?100*(placement.floorY/SUPERMARKET_WORLD.height-encounterHeight*encounter.baseline/encounter.frameSize):0;
  const encounterSize=encounter?.atlas.endsWith(".png")?"200% 200%":"400% 100%";
  return (
    <main className="app-shell course-shell world-preview">
      <header className="course-top">
        <h1>Ambientazioni CODEQUEST</h1>
        <button className="scene-back" onClick={onBack}>{backLabel}</button>
      </header>
      <p>{WORLD_CATALOG.length} ambientazioni nel nuovo catalogo. Esplora i reparti, inclusi quelli in attesa di associazione a una missione.</p>
      {courseNodes.length>0&&<section className="world-route" aria-label="Mappa del percorso Python"><header><h2>MAPPA PYTHON</h2><p>{courseNodes.filter(n=>n.progress.bossDone).length}/{courseNodes.length} missioni completate · il percorso si sblocca in ordine.</p></header><ol className="world-route-path">
      {courseNodes.map((node,i)=>{const location=missionWorld(MISSION_SCENARIOS[node.topic]);return <li key={node.topic} style={{gridRow:Math.floor(i/3)+1,gridColumn:Math.floor(i/3)%2===0?i%3+1:3-i%3}} className={node.progress.bossDone?"route-complete":node.unlocked?"route-open":"route-locked"}><button className="route-location" aria-pressed={location.id===worldId} onClick={()=>{setWorldId(location.id);setStep(0);setFailedUrl(null);stageRef.current?.scrollIntoView({block:"start"});}}><img loading="lazy" src={worldRoomUrl(location,0,import.meta.env.BASE_URL)??""} alt=""/><span className="route-location-info"><strong>{i+1} · {TOPIC_NAMES[node.topic]}</strong><span>{location.title}</span><small>{node.progress.bossDone?"✓ Completata":node.unlocked?"◆ Disponibile":"🔒 Bloccata"}</small></span></button>{i===1&&<small className="route-gate">↓ Boss del Terminale Centrale</small>}</li>;})}
      </ol><div className="exam-map-node"><strong>ESAME FONDAMENTI {certified?"✓ Superato":""}</strong>{examUnlocked?<button className="mission-primary" onClick={onPlayExam}>{certified?"Attestato":"Affronta l’esame →"}</button>:<span>🔒 Completa le 15 missioni dei fondamenti</span>}</div></section>}
      <label className="world-select">Ambiente
        <select value={world.id} onChange={event => { setWorldId(event.target.value); setStep(0); setFailedUrl(null); }}>
          {WORLD_CATALOG.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
        </select>
      </label>
      <section ref={stageRef} className="game-panel" aria-label="Anteprima ambiente">
        {!ready ? <div className="world-planned"><h2>{world.title}</h2><p className="world-state">DA REALIZZARE</p><p>Fondali e missione didattica non ancora disponibili.</p></div> : <>
        {future&&<div className="future-banner" role="status">{sqlIndex>=0?"SQL · Missione "+(sqlIndex+1)+" · "+SQL_MISSIONS[sqlIndex].topic:"Da associare · ambientazione e personaggi pronti"}</div>}
        <div className="game-heading"><h2>{world.title} · {room?.name ?? active.label}</h2><span>{step + 1}/{WORLD_STEPS.length}</span></div>
        <nav className="world-stops" aria-label="Tappe dell'ambiente">
          {WORLD_STEPS.map((item, index) => <button key={item.label} className="scene-back" aria-current={index === step ? "step" : undefined} onClick={() => setStep(index)} disabled={!world.rooms[item.roomIndex]}>{item.label}</button>)}
        </nav>
        <div className="world-stage">
          {url && failedUrl !== url ? <>
            <img key={url} className="world-background" src={url} alt={world.title + " — " + room.name} onError={() => setFailedUrl(url)} />
            <span className="world-hero" role="img" aria-label={CHARACTERS[character].name} style={{ backgroundImage: "url(" + heroUrl + ")",backgroundSize:heroBackgroundSize(heroStage),left:`${placement.x/SUPERMARKET_WORLD.width*100}%`,top:`${heroTop}%` }} />
            {encounter&&<span className={"world-encounter"+(future&&futureEncounterFlip(world.id,step===0?"presenter":"boss")?" npc-flipped":"")} role="img" aria-label={encounter.name} style={{backgroundImage:`url(${import.meta.env.BASE_URL}assets/characters/${encounter.atlas})`,backgroundSize:encounterSize,left:`${placement.targetX/SUPERMARKET_WORLD.width*100}%`,top:`${encounterTop}%`,width:`${encounterHeight*SUPERMARKET_WORLD.height/SUPERMARKET_WORLD.width*100}%`}}/>}
          </> : <div className="game-overlay error">Fondale non disponibile</div>}
        </div>
        {encounter&&<div className="world-encounter-name"><p>{step===0?"Briefing":"Mini-Boss"} · {encounter.name}</p>{future&&<><p>{step===0?future.briefing:future.miniBoss.taunt}</p><details className="future-poses"><summary>Visualizza le quattro pose</summary><img src={import.meta.env.BASE_URL+"assets/characters/"+encounter.atlas} alt={"Quattro pose di "+encounter.name}/></details></>}</div>}
        {extraUrl&&world.extraRoom&&<details className="future-extra-room" key={world.id}><summary>Scena extra · {world.extraRoom.name}</summary><img src={extraUrl} alt={world.title+" — "+world.extraRoom.name}/></details>}
        <div className="world-nav">{courseNodes.filter(n=>MISSION_SCENARIOS[n.topic].worldId===world.id&&n.unlocked).map(n=><button key={n.topic} className="mission-primary" onClick={()=>onPlayTopic?.(n.topic)}>Entra nella missione →</button>)}
          <button className="scene-back" disabled={step === 0} onClick={() => setStep(index => Math.max(0, index - 1))}>← Precedente</button>
          <button className="scene-back" disabled={step === WORLD_STEPS.length - 1 || !world.rooms[WORLD_STEPS[step + 1]?.roomIndex]} onClick={() => setStep(index => Math.min(WORLD_STEPS.length - 1, index + 1))}>Successiva →</button>
        </div>
        </>}
      </section>
      <h2>Catalogo completo</h2><div className="world-cards catalog-cards" aria-label="Catalogo ambientazioni">
        {WORLD_CATALOG.map(item => <button className={"world-card catalog-card"+(isWorldReady(item)?" is-ready":SQL_MISSIONS.some(m=>m.worldId===item.id)?" is-sql":hasWorldArt(item)?" is-unassigned":" is-planned")} key={item.id} aria-pressed={item.id === world.id} onClick={() => {setWorldId(item.id);setStep(0);setFailedUrl(null);stageRef.current?.scrollIntoView({ block: "start" });}}>
          <span>{item.title}</span>
          <small className="world-state">{isWorldReady(item)?"Disponibile · Python":SQL_MISSIONS.some(m=>m.worldId===item.id)?"SQL":hasWorldArt(item)?"Da associare":"Da realizzare"}</small>
        </button>)}
      </div>
    </main>
  );
}

