import { useRef, useState } from "react";
import { WORLD_CATALOG, WORLD_STEPS, worldRoomUrl, isWorldReady } from "../game/worldCatalog";
import { CHARACTERS, type CharacterId } from "../game/characters";
import "./worldPreview.css";

export default function WorldPreview({ character, onBack }: { character: CharacterId; onBack: () => void }) {
  const stageRef = useRef<HTMLElement>(null);
  const [worldId, setWorldId] = useState(WORLD_CATALOG.find(isWorldReady)?.id ?? WORLD_CATALOG[0].id);
  const [step, setStep] = useState(0);
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const world = WORLD_CATALOG.find(item => item.id === worldId) ?? WORLD_CATALOG[0];
  const active = WORLD_STEPS[step];
  const ready = isWorldReady(world);
  const room = world.rooms[active.roomIndex];
  const url = worldRoomUrl(world, active.roomIndex, import.meta.env.BASE_URL);
  const heroUrl = import.meta.env.BASE_URL + "assets/characters/" + CHARACTERS[character].file;
  return (
    <main className="app-shell course-shell world-preview">
      <header className="course-top">
        <h1>Ambientazioni CODEQUEST</h1>
        <button className="scene-back" onClick={onBack}>← Menu corsi</button>
      </header>
      <p>{WORLD_CATALOG.length} ambientazioni nel nuovo catalogo. Esplora i reparti già disponibili oppure seleziona un ambiente da realizzare.</p>
      <label className="world-select">Ambiente
        <select value={world.id} onChange={event => { setWorldId(event.target.value); setStep(0); setFailedUrl(null); }}>
          {WORLD_CATALOG.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
        </select>
      </label>
      <section ref={stageRef} className="game-panel" aria-label="Anteprima ambiente">
        {!ready ? <div className="world-planned"><h2>{world.title}</h2><p className="world-state">DA REALIZZARE</p><p>Fondali e missione didattica non ancora disponibili.</p></div> : <>
        <div className="game-heading"><h2>{world.title} · {room?.name ?? active.label}</h2><span>{step + 1}/{WORLD_STEPS.length}</span></div>
        <nav className="world-stops" aria-label="Tappe dell'ambiente">
          {WORLD_STEPS.map((item, index) => <button key={item.label} className="scene-back" aria-current={index === step ? "step" : undefined} onClick={() => setStep(index)} disabled={!world.rooms[item.roomIndex]}>{item.label}</button>)}
        </nav>
        <div className="world-stage">
          {url && failedUrl !== url ? <>
            <img key={url} className="world-background" src={url} alt={world.title + " — " + room.name} onError={() => setFailedUrl(url)} />
            <span className="world-hero" role="img" aria-label={CHARACTERS[character].name} style={{ backgroundImage: "url(" + heroUrl + ")" }} />
          </> : <div className="game-overlay error">Fondale non disponibile</div>}
        </div>
        <div className="world-nav">
          <button className="scene-back" disabled={step === 0} onClick={() => setStep(index => Math.max(0, index - 1))}>← Precedente</button>
          <button className="scene-back" disabled={step === WORLD_STEPS.length - 1 || !world.rooms[WORLD_STEPS[step + 1]?.roomIndex]} onClick={() => setStep(index => Math.min(WORLD_STEPS.length - 1, index + 1))}>Successiva →</button>
        </div>
        </>}
      </section>
      <div className="world-cards catalog-cards" aria-label="Catalogo ambientazioni">
        {WORLD_CATALOG.map(item => <button className={"world-card catalog-card"+(isWorldReady(item)?" is-ready":" is-planned")} key={item.id} aria-pressed={item.id === world.id} onClick={() => {setWorldId(item.id);setStep(0);setFailedUrl(null);stageRef.current?.scrollIntoView({ block: "start" });}}>
          <span>{item.title}</span>
          <small className="world-state">{isWorldReady(item)?"Disponibile":"Da realizzare"}</small>
        </button>)}
      </div>
    </main>
  );
}
