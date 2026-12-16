export type CharacterId = "nerd" | "brillante" | "impiegato" | "ribelle";

type Character = {
  id: CharacterId;
  name: string;
  role: string;
  description: string;
  mark: string;
  color: string;
  evolution: [string, string, string, string, string];
};

const characters: Character[] = [
  { id: "nerd", name: "Il Nerd Tranquillo", role: "Il gamer strategico", description: "Hoodie, occhiali, qualche brufolo, snack e Coca-Cola: sembra distratto, ma nota dettagli che sfuggono a tutti.", mark: "🎮", color: "cyan", evolution: ["Gamer fuori forma", "Apprendista smanettone", "Hacker da cameretta", "Operatore d'élite", "Leggenda digitale"] },
  { id: "brillante", name: "La Mente Brillante", role: "La logica del gruppo", description: "Capelli magenta, cuffie e mente analitica. Trova connessioni dove gli altri vedono soltanto confusione.", mark: "🧠", color: "magenta", evolution: ["Talento naturale", "Apprendista analista", "Hacker brillante", "Stratega d'élite", "Architetta digitale"] },
  { id: "impiegato", name: "Il Preciso", role: "Il metodo prima di tutto", description: "Camicia bianca, cravatta e occhiali spessi. Ama procedure, ordine e fogli di calcolo perfettamente allineati.", mark: "💼", color: "blue", evolution: ["Impiegato modello", "Tecnico metodico", "Hacker procedurale", "Specialista d'élite", "Maestro del sistema"] },
  { id: "ribelle", name: "La Ribelle Digitale", role: "L'imprevisto controllato", description: "Capelli ribelli, cappotto scuro e dettagli ciano. Non segue le regole senza prima aver capito perché esistono.", mark: "⚡", color: "violet", evolution: ["Spirito indipendente", "Apprendista cyber", "Hacker ribelle", "Agente d'élite", "Fantasma digitale"] },
];

const stages = [
  { level: 1, label: "PRINCIPIANTE" },
  { level: 5, label: "APPRENDISTA" },
  { level: 10, label: "HACKER" },
  { level: 20, label: "ÉLITE" },
  { level: 30, label: "FORMA FINALE" },
];

export function getSavedCharacter(): CharacterId | null {
  if (typeof window === "undefined") return null;
  const value = window.localStorage.getItem("cq-selected-character");
  return characters.some((character) => character.id === value) ? value as CharacterId : null;
}

type Props = {
  selectedCharacter: CharacterId | null;
  xp: number;
  onSelect: (id: CharacterId) => void;
  onBack: () => void;
};

export default function CharacterSelect({ selectedCharacter, xp, onSelect, onBack }: Props) {
  const level = xp >= 1450 ? 30 : xp >= 950 ? 20 : xp >= 450 ? 10 : xp >= 200 ? 5 : 1;
  const stageIndex = level >= 30 ? 4 : level >= 20 ? 3 : level >= 10 ? 2 : level >= 5 ? 1 : 0;
  const stage = stages[stageIndex];
  const roster = characters;
  return (
    <main className="app-shell character-select-screen">
      <header className="topbar">
        <button className="back-button" type="button" onClick={onBack}>← INDIETRO</button>
        <span className="beta-label">CODE QUEST · SCEGLI IL TUO PROTAGONISTA</span>
      </header>
      <section className="character-select-intro">
        <p className="eyebrow">LA SQUADRA È PRONTA · TURNO ZERO</p>
        <h1>Chi guiderà <span>la missione?</span></h1>
        <p>La scelta definisce il protagonista della tua avventura. Tutti hanno le stesse capacità: cambia il carattere, non la difficoltà.</p>
        <div className="character-evolution-preview">
          <span>EVOLUZIONE ATTUALE</span><strong>LV. {level} · {stage.label}</strong>
          <small>Prossime trasformazioni ai livelli 5 · 10 · 20 · 30</small>
        </div>
      </section>
      <figure className="character-artwork-reference"><img src="/assets/reference/avatar-style.png" alt="Tavola pixel art ufficiale con i quattro protagonisti e le loro evoluzioni." /><figcaption>Illustrazioni ufficiali dei quattro protagonisti · riferimento artistico 16-bit</figcaption></figure>
      <section className="character-grid" aria-label="Personaggi selezionabili">
        {roster.map((character) => (
          <article className={selectedCharacter === character.id ? `character-card character-card-selected character-${character.color}` : `character-card character-${character.color}`} key={character.id}>
            <div className="character-card-top"><span className="character-mark" aria-hidden="true">{character.mark}</span><span className="character-role">{character.role}</span></div>
            <h2>{character.name}</h2>
            <p>{character.description}</p>
            <div className="character-stage"><span>LV. {stage.level}+</span><strong>{character.evolution[stageIndex]}</strong></div>
            <div className="character-stage-list">{stages.map((item, index) => <span className={index <= stageIndex ? "stage-unlocked" : ""} key={item.level}>{item.level}</span>)}</div>
            <button type="button" className="character-select-button" onClick={() => onSelect(character.id)}>{selectedCharacter === character.id ? "PROTAGONISTA ATTUALE ✓" : "SCEGLI QUESTO PERSONAGGIO"}</button>
          </article>
        ))}
      </section>
      <p className="character-select-footnote">La selezione viene salvata su questo dispositivo. La tavola ufficiale dei quattro protagonisti è integrata come riferimento visivo; gli sprite individuali potranno essere separati in una fase grafica dedicata.</p>
    </main>
  );
}
