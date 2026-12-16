import { useState, type KeyboardEvent } from "react";

export const inventoryChallenges = [
  { id: "ortofrutta", label: "ORTOFRUTTA", products: [{ name: "Mele", quantity: 12 }, { name: "Pere", quantity: 8 }, { name: "Arance", quantity: 15 }], question: "Quanti frutti ci sono in totale?", answer: 35, hint: "Somma le quantità di mele, pere e arance." },
  { id: "bevande", label: "BEVANDE", products: [{ name: "Acqua", quantity: 24 }, { name: "Succo", quantity: 9 }, { name: "Latte", quantity: 7 }], question: "Quante confezioni ci sono in totale?", answer: 40, hint: "Somma tutte le confezioni presenti." },
  { id: "snack", label: "SNACK", products: [{ name: "Biscotti", quantity: 11 }, { name: "Cracker", quantity: 6 }, { name: "Patatine", quantity: 13 }], question: "Quanti pacchi ci sono in totale?", answer: 30, hint: "Somma biscotti, cracker e patatine." },
];

export type InventoryChallenge = (typeof inventoryChallenges)[number];

type SupermarketSceneProps = { onStartPythonMission: (challenge: InventoryChallenge) => void; completedChallenges: string[] };

export default function SupermarketScene({ onStartPythonMission, completedChallenges }: SupermarketSceneProps) {
  const [selectedAisle, setSelectedAisle] = useState(inventoryChallenges[0].id);
  const [playerX, setPlayerX] = useState(300);
  const [answer, setAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const challenge = inventoryChallenges.find((item) => item.id === selectedAisle) ?? inventoryChallenges[0];
  const isCorrect = Number(answer) === challenge.answer;
  function chooseAisle(id: string) {
    setPlayerX(id === "ortofrutta" ? 220 : id === "bevande" ? 490 : 770);
    setSelectedAisle(id);
    setAnswer("");
    setChecked(false);
  }
  function movePlayer(direction: -1 | 1) {
    const nextX = Math.max(180, Math.min(800, playerX + direction * 30));
    const nextAisle = nextX < 340 ? "ortofrutta" : nextX < 650 ? "bevande" : "snack";
    setPlayerX(nextX);
    if (nextAisle !== selectedAisle) {
      setSelectedAisle(nextAisle);
      setAnswer("");
      setChecked(false);
    }
  }
  function handleSceneKeyDown(event: KeyboardEvent<SVGSVGElement>) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      movePlayer(event.key === "ArrowLeft" ? -1 : 1);
    }
  }
  return (
    <section className="adventure-scene" aria-label="Mondo 1: supermercato, missione inventario">
      <div className="adventure-scene-heading">
        <span className="adventure-chip">MONDO 01</span>
        <span className="adventure-scene-title">SUPERMERCATO PIXEL</span>
        <span className="adventure-mission">MISSIONE ATTIVA · INVENTARIO</span>
      </div>
      <svg className="supermarket-pixel-art" viewBox="0 0 960 360" role="group" aria-label="Supermercato in stile 8 bit. Usa le frecce sinistra e destra per muovere il personaggio lungo il corridoio." aria-describedby="supermarket-controls-hint" tabIndex={0} onKeyDown={handleSceneKeyDown} shapeRendering="crispEdges">
        <rect width="960" height="360" fill="#10234a"/>
        <rect y="0" width="960" height="34" fill="#087BFA"/>
        <rect x="28" y="12" width="140" height="12" fill="#00E5F5"/>
        <rect x="180" y="12" width="86" height="12" fill="#5427E8"/>
        <rect y="270" width="960" height="90" fill="#17264b"/>
        <path d="M0 270H960" stroke="#00E5F5" strokeWidth="6"/>
        <g stroke="#07142d" strokeWidth="8">
          <rect x="42" y="72" width="230" height="184" fill="#263B70"/>
          <rect x="350" y="72" width="230" height="184" fill="#263B70"/>
          <rect x="658" y="72" width="260" height="184" fill="#263B70"/>
        </g>
        <g fill="#00E5F5"><rect x="42" y="126" width="230" height="8"/><rect x="42" y="190" width="230" height="8"/><rect x="350" y="126" width="230" height="8"/><rect x="350" y="190" width="230" height="8"/><rect x="658" y="126" width="260" height="8"/><rect x="658" y="190" width="260" height="8"/></g>
        <g>
          <rect x="62" y="88" width="26" height="32" fill="#D000E8"/><rect x="94" y="96" width="28" height="24" fill="#00E5F5"/><rect x="130" y="84" width="24" height="36" fill="#F6C945"/><rect x="162" y="92" width="30" height="28" fill="#39C879"/><rect x="202" y="86" width="28" height="34" fill="#D000E8"/>
          <rect x="62" y="144" width="30" height="40" fill="#39C879"/><rect x="102" y="150" width="26" height="34" fill="#F6C945"/><rect x="140" y="142" width="28" height="42" fill="#D000E8"/><rect x="180" y="148" width="36" height="36" fill="#00E5F5"/>
          <rect x="370" y="88" width="28" height="32" fill="#F6C945"/><rect x="408" y="94" width="26" height="26" fill="#39C879"/><rect x="444" y="84" width="30" height="36" fill="#D000E8"/><rect x="486" y="92" width="28" height="28" fill="#00E5F5"/><rect x="526" y="86" width="28" height="34" fill="#F6C945"/>
          <rect x="370" y="144" width="30" height="40" fill="#00E5F5"/><rect x="412" y="150" width="26" height="34" fill="#D000E8"/><rect x="450" y="142" width="28" height="42" fill="#39C879"/><rect x="492" y="148" width="36" height="36" fill="#F6C945"/>
          <rect x="678" y="88" width="30" height="32" fill="#39C879"/><rect x="718" y="94" width="28" height="26" fill="#D000E8"/><rect x="756" y="84" width="28" height="36" fill="#F6C945"/><rect x="796" y="92" width="30" height="28" fill="#00E5F5"/><rect x="840" y="86" width="42" height="34" fill="#39C879"/>
          <rect x="678" y="144" width="30" height="40" fill="#F6C945"/><rect x="720" y="150" width="26" height="34" fill="#00E5F5"/><rect x="758" y="142" width="28" height="42" fill="#D000E8"/><rect x="800" y="148" width="36" height="36" fill="#39C879"/>
        </g>
        <g>
          <rect x="690" y="218" width="230" height="18" fill="#D000E8"/><rect x="716" y="236" width="180" height="18" fill="#5427E8"/>
          <rect x="744" y="198" width="90" height="20" fill="#00E5F5"/><rect x="770" y="178" width="36" height="20" fill="#F6C945"/>
          <rect x="748" y="254" width="18" height="16" fill="#F6C945"/><rect x="770" y="254" width="18" height="16" fill="#F6C945"/>
          <rect x="830" y="254" width="18" height="16" fill="#F6C945"/><rect x="852" y="254" width="18" height="16" fill="#F6C945"/>
        </g>
        <g className="supermarket-player" data-location={selectedAisle} data-x={playerX} aria-label={`Personaggio nel reparto ${challenge.label.toLowerCase()}`} style={{ transform: `translateX(${playerX - 300}px)` }}>
          <rect x="300" y="206" width="42" height="58" fill="#087BFA"/><rect x="308" y="178" width="26" height="28" fill="#F2B98B"/><rect x="304" y="174" width="34" height="12" fill="#172033"/>
          <rect x="292" y="264" width="22" height="10" fill="#D000E8"/><rect x="326" y="264" width="22" height="10" fill="#D000E8"/>
          <rect x="282" y="218" width="18" height="32" fill="#F2B98B"/><rect x="342" y="218" width="18" height="32" fill="#F2B98B"/>
          <rect x="316" y="188" width="6" height="6" fill="#101A35"/>
        </g>
        <g>
          <rect x="80" y="292" width="800" height="10" fill="#263B70"/><rect x="80" y="302" width="800" height="8" fill="#087BFA"/>
          <rect x="96" y="310" width="16" height="34" fill="#5427E8"/><rect x="848" y="310" width="16" height="34" fill="#5427E8"/>
          <rect x="420" y="290" width="120" height="12" fill="#00E5F5"/><rect x="438" y="274" width="84" height="16" fill="#D000E8"/>
          <rect x="450" y="256" width="60" height="18" fill="#F6C945"/>
        </g>
        <g fill="#F6C945"><rect x="24" y="42" width="18" height="18"/><rect x="918" y="42" width="18" height="18"/></g>
        <rect x="24" y="326" width="912" height="4" fill="#00E5F5"/>
      </svg>
      <div className="adventure-interaction" aria-label="Missione interattiva inventario">
        <div className="adventure-task-heading">
          <span className="adventure-task-kicker">MISSIONE 01 · RICOGNIZIONE</span>
          <strong>Scegli un reparto e controlla le scorte</strong>
        </div>
        <p id="supermarket-controls-hint" className="adventure-controls-hint">ESPLORA: usa le frecce sinistra e destra per camminare nel corridoio. Clicca sulla scena per attivare i comandi; puoi anche selezionare un reparto.</p>
        <div className="adventure-touch-controls" role="group" aria-label="Comandi movimento">
          <span>MUOVITI NEL CORRIDOIO</span>
          <button type="button" aria-label="Muovi a sinistra" onClick={() => movePlayer(-1)}>←</button>
          <button type="button" aria-label="Muovi a destra" onClick={() => movePlayer(1)}>→</button>
        </div>
        <div className="adventure-exploration-status" aria-live="polite"><span className="adventure-player-token" aria-hidden="true">🧑‍🔧</span><span>SEI NEL REPARTO <strong>{challenge.label}</strong></span><span>{completedChallenges.length}/3 MISSIONI PYTHON</span></div>
        <div className="adventure-aisles" role="group" aria-label="Scegli il reparto">
          {inventoryChallenges.map((aisle) => (
            <button key={aisle.id} type="button" className={selectedAisle === aisle.id ? "adventure-aisle adventure-aisle-active" : "adventure-aisle"} aria-pressed={selectedAisle === aisle.id} onClick={() => chooseAisle(aisle.id)}>{aisle.label}</button>
          ))}
        </div>
        <div className="adventure-inventory-card">
          <div className="adventure-inventory-list">
            {challenge.products.map((product) => <div className="adventure-inventory-row" key={product.name}><span>{product.name}</span><strong>{product.quantity} pz</strong></div>)}
          </div>
          <div className="adventure-inventory-question">
            <span className="adventure-task-kicker">OBIETTIVO</span>
            {completedChallenges.includes(challenge.id) && <p className="adventure-feedback adventure-feedback-correct" role="status">MISSIONE PYTHON COMPLETATA · {challenge.label}</p>}
            <strong>{challenge.question}</strong>
            <label htmlFor="adventure-inventory-answer">La tua risposta</label>
            <div className="adventure-answer-row">
              <input id="adventure-inventory-answer" type="number" min="0" inputMode="numeric" value={answer} onChange={(event) => { setAnswer(event.target.value); setChecked(false); }} placeholder="Totale pezzi" />
              <button type="button" className="adventure-check-button" onClick={() => setChecked(true)} disabled={answer.trim() === ""}>VERIFICA</button>
            </div>
            {checked && <p className={isCorrect ? "adventure-feedback adventure-feedback-correct" : "adventure-feedback"} role="status">{isCorrect ? "GIUSTO! Hai controllato correttamente le scorte." : `Non ancora. ${challenge.hint}`}</p>}
            {checked && isCorrect && <button type="button" className="adventure-python-start" onClick={() => onStartPythonMission(challenge)}>ORA RISOLVI CON PYTHON <span>→</span></button>}
          </div>
        </div>
        <p className="adventure-task-note">Prima prova: osserva i dati, calcola il totale e verifica la risposta. Il prossimo passo sarà risolvere la stessa missione scrivendo codice Python.</p>
      </div>
      <div className="adventure-scene-footer">
        <span>OBIETTIVO: CONTA I PRODOTTI A SCAFFALE</span>
        <span className="adventure-xp">{completedChallenges.length ? `${completedChallenges.length}/3 MISSIONI PYTHON COMPLETATE` : "+50 XP DISPONIBILI"}</span>
      </div>
    </section>
  );
}
