import { useState, type KeyboardEvent } from "react";

export const inventoryChallenges = [
  { id: "ortofrutta", label: "ORTOFRUTTA", products: [{ name: "Mele", quantity: 12 }, { name: "Pere", quantity: 8 }, { name: "Arance", quantity: 15 }], question: "Quanti frutti ci sono in totale?", answer: 35, hint: "Somma le quantità di mele, pere e arance." },
  { id: "bevande", label: "BEVANDE", products: [{ name: "Acqua", quantity: 24 }, { name: "Succo", quantity: 9 }, { name: "Latte", quantity: 7 }], question: "Quante confezioni ci sono in totale?", answer: 40, hint: "Somma tutte le confezioni presenti." },
  { id: "snack", label: "SNACK", products: [{ name: "Biscotti", quantity: 11 }, { name: "Cracker", quantity: 6 }, { name: "Patatine", quantity: 13 }], question: "Quanti pacchi ci sono in totale?", answer: 30, hint: "Somma biscotti, cracker e patatine." },
];
export type InventoryChallenge = (typeof inventoryChallenges)[number];
type Props = { onStartPythonMission: (challenge: InventoryChallenge) => void; completedChallenges: string[] };

export default function SupermarketScene({ onStartPythonMission, completedChallenges }: Props) {
  const [selectedAisle, setSelectedAisle] = useState(inventoryChallenges[0].id);
  const challenge = inventoryChallenges.find((item) => item.id === selectedAisle) ?? inventoryChallenges[0];
  function handleSceneKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Enter" && event.target === event.currentTarget) onStartPythonMission(challenge);
  }
  return (
    <section className="adventure-scene cq-game-scene" aria-label="Prologo: supermercato, turno zero">
      <div className="adventure-scene-heading">
        <span className="adventure-chip">CAPITOLO 01</span>
        <span className="adventure-scene-title">IL SUPERMERCATO IMPAZZITO</span>
        <span className="adventure-mission">INCARICO IN CORSO</span>
      </div>
      <div className="cq-game-stage" role="group" aria-label="Scena 16 bit del supermercato">
        <img className="cq-game-art" src="/codequest-supermarket-16bit.webp" alt="Supermercato pixel art 16 bit: il protagonista incontra il direttore tra gli scaffali." />
        <div className="cq-game-hud">
          <span className="cq-hud-hearts">♥ ♥ ♥</span>
          <span className="cq-hud-level">★ LV. 1 · NUOVO OPERATORE</span>
          <span className="cq-hud-case">CASO 001</span>
        </div>
        <div className="cq-dialogue">
          <div className="cq-dialogue-name">DIRETTORE DEL SUPERMERCATO</div>
          <p>«Meno male che siete arrivati! Il sistema dice che abbiamo venduto 400 prodotti che non esistono. Io non ho toccato niente!»</p>
        </div>
      </div>
      <div className="cq-mission-brief">
        <div>
          <span className="adventure-task-kicker">OBIETTIVO DELLA MISSIONE</span>
          <strong>Controlla le scorte e trova la prima anomalia.</strong>
          <p>Esamina un reparto. Poi usa Python per verificare i dati dell'inventario.</p>
        </div>
        <div className="cq-mission-progress"><strong>{completedChallenges.length}/3</strong><span>controlli completati</span></div>
      </div>
      <div className="adventure-interaction">
        <div className="adventure-task-heading">
          <span className="adventure-task-kicker">SCEGLI DOVE INDAGARE</span>
          <strong>Quale reparto controlliamo per primo?</strong>
        </div>
        <div className="adventure-aisles cq-aisles" role="group" aria-label="Scegli il reparto">
          {inventoryChallenges.map((item, index) => (
            <button type="button" key={item.id} className={selectedAisle === item.id ? "adventure-aisle adventure-aisle-active" : "adventure-aisle"} onClick={() => setSelectedAisle(item.id)}>
              <span className="cq-aisle-icon">{["🍎", "🥤", "🍪"][index]}</span>
              <span>{item.label}</span>
              <small>{item.products.length} prodotti · {item.products.reduce((sum, product) => sum + product.quantity, 0)} unità</small>
            </button>
          ))}
        </div>
        <div className="cq-investigation-card">
          <div><span className="adventure-task-kicker">RAPPORTO INVENTARIO · {challenge.label}</span>
            {challenge.products.map(product => <div className="adventure-python-product" key={product.name}><span>{product.name}</span><strong>{product.quantity}</strong></div>)}
          </div>
          <button className="run-button cq-start-mission" type="button" onClick={() => onStartPythonMission(challenge)}>▶ ANALIZZA CON PYTHON</button>
        </div>
      </div>
    </section>
  );
}
