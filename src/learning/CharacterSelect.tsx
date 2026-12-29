import { CHARACTERS, CHARACTER_IDS, type CharacterId } from "../game/characters";
export default function CharacterSelect({ onChoose,onBack,backLabel="← Menu principale" }: { onChoose: (id: CharacterId) => void;onBack?:()=>void;backLabel?:string }) {
 return <main className="app-shell course-shell character-shell">
 <header className="course-top"><img className="game-logo" src={import.meta.env.BASE_URL+"assets/branding/codequest-logo.png"} alt="CODEQUEST" />{onBack&&<button className="scene-back" onClick={onBack}>{backLabel}</button>}</header>
 <h1>Scegli il tuo personaggio</h1><p>Tocca un personaggio per accedere al suo percorso. I progressi sono separati.</p>
 <div className="character-grid" role="group" aria-label="Protagonisti">
 {CHARACTER_IDS.map(id => <button key={id} className="character-card" onClick={()=>onChoose(id)}><img src={import.meta.env.BASE_URL+"assets/characters/"+id+"/portrait.png"} alt="" /><strong>{CHARACTERS[id].name}</strong><span>{CHARACTERS[id].description}</span></button>)}</div>
 </main>
}
