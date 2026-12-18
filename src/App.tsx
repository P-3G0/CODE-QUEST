import { useCallback, useEffect, useRef, useState } from "react";
import Phaser from "phaser";
import { SupermarketScene } from "./game/SupermarketScene";
import VariablesMission from "./learning/VariablesMission";

type StopId = "entrance" | "produce" | "shelves" | "bakery" | "manager";

export default function App() {
  const gameHost = useRef<HTMLDivElement>(null);
  const gameRef = useRef<Phaser.Game | null>(null);
  const [gameState, setGameState] = useState<"loading" | "ready" | "error">("loading");
  const [showIntro, setShowIntro] = useState(true);
  const [activeStopId, setActiveStopId] = useState<StopId | null>(null);
  const [shelfTotal, setShelfTotal] = useState("—");

  const unlockRoute = useCallback((index: number) => {
    gameRef.current?.events.emit("route-unlock", index);
  }, []);

  const updateShelfTotal = useCallback((value: string) => {
    setShelfTotal(value);
    gameRef.current?.events.emit("price-updated", value);
  }, []);

  const closeMission = useCallback(() => {
    gameRef.current?.events.emit("lesson-close-request");
  }, []);

  useEffect(() => {
    const introTimer = window.setTimeout(() => setShowIntro(false), 2600);
    return () => window.clearTimeout(introTimer);
  }, []);

  useEffect(() => {
    if (!gameHost.current) return;

    const game = new Phaser.Game({
      type: Phaser.AUTO,
      parent: gameHost.current,
      width: 1200,
      height: 480,
      backgroundColor: "#101a35",
      pixelArt: true,
      physics: {
        default: "arcade",
        arcade: { debug: false }
      },
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
      },
      scene: [SupermarketScene]
    });
    gameRef.current = game;


    const handleLessonOpen = (payload: { stopId: StopId }) => setActiveStopId(payload.stopId);
    const handleLessonClose = () => setActiveStopId(null);
    game.events.on("lesson-open", handleLessonOpen);
    game.events.on("lesson-close", handleLessonClose);
    game.events.once("ready", () => setGameState("ready"));
    game.events.on("asset-error", () => setGameState("error"));

    return () => {
      game.events.off("lesson-open", handleLessonOpen);
      game.events.off("lesson-close", handleLessonClose);
      gameRef.current = null;
      game.destroy(true);
    };
  }, []);

  return (
    <>
    <div className={`intro-screen${showIntro ? " is-visible" : ""}`} aria-hidden={!showIntro}>
      <img src={`${import.meta.env.BASE_URL}codequest-logo.png`} alt="CODE QUEST" />
      <p>PREPARATI ALL’AVVENTURA</p>
    </div>
    <main className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">AVVENTURA · PYTHON</p>
          <h1>CODE QUEST</h1>
        </div>
        <div className="status-pill"><span /> PRIMA MISSIONE</div>
      </header>

      <section className="game-panel" aria-label="Mondo di gioco">
        <div className="game-heading">
          <div>
            <p className="eyebrow">MONDO 01</p>
            <h2>Il Supermercato</h2>
          </div>
          <p className="controls">Tastiera: <kbd>←</kbd> <kbd>→</kbd> · <kbd>E</kbd> interagisci · Touch: tocca la tappa</p>
        </div>
        <div className="game-frame">
          <div ref={gameHost} className="game-host" />
          {gameState === "loading" && <div className="game-overlay">Caricamento del mondo…</div>}
          {gameState === "error" && <div className="game-overlay error">Impossibile caricare gli asset del gioco.</div>}
          <div className="shelf-total" aria-live="polite">
            <span>Totale scaffale</span>
            <strong>{shelfTotal === "—" ? "Da calcolare" : `€ ${shelfTotal}`}</strong>
          </div>
          {activeStopId && (
            <VariablesMission
              stopId={activeStopId}
              onClose={closeMission}
              onUnlockRoute={unlockRoute}
              onPriceUpdated={updateShelfTotal}
            />
          )}
        </div>
      </section>

      <footer className="bottom-note">
        <span>MISSIONE 01 · LE VARIABILI</span>
        <span>Personaggio: Il Nerd</span>
        <span>Ambiente: Supermercato 16-bit</span>
      </footer>
    </main>
    </>
  );
}