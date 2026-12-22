import { useState } from "react";
import { CHARACTERS, CHARACTER_IDS, readCharacter, type CharacterId } from "../game/characters";
export default function CharacterSelect({ onChoose,onBack }: { onChoose: (id: CharacterId) => void;onBack?:()=>void }) {
 const [selected, setSelected] = useState<CharacterId>(readCharacter);
 return <main className="app-shell course-shell character-shell">
 <header className="course-top"><img className="game-logo" src={import.meta.env.BASE_URL+"assets/branding/codequest-logo.png"} alt="CODEQUEST" />{onBack&&<button className="scene-back" onClick={onBack}>← Menu principale</button>}</header>
 <h1>Scegli il tuo personaggio</h1><p>Ogni personaggio ha il proprio percorso e i propri progressi.</p>
 <div className="character-grid" role="group" aria-label="Protagonisti">
 {CHARACTER_IDS.map(id => <button key={id} className="character-card" aria-pressed={selected===id} onClick={()=>setSelected(id)}><img src={import.meta.env.BASE_URL+"assets/characters/"+id+"/portrait.png"} alt="" /><strong>{CHARACTERS[id].name}</strong><span>{CHARACTERS[id].description}</span></button>)}</div>
 <button className="mission-primary" onClick={()=>onChoose(selected)}>Conferma e continua →</button></main>
}
