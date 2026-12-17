import { useEffect, useRef, useState } from "react";
import Phaser from "phaser";
import { SupermarketScene } from "./game/SupermarketScene";

export default function App() {
  const gameHost = useRef<HTMLDivElement>(null);
  const [gameState, setGameState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    if (!gameHost.current) return;

    const game = new Phaser.Game({
      type: Phaser.AUTO,
      parent: gameHost.current,
      width: 960,
      height: 540,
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

    game.events.once("ready", () => setGameState("ready"));
    game.events.on("asset-error", () => setGameState("error"));

    return () => game.destroy(true);
  }, []);

  return (
    <main className="app-shell">
      <header className="topbar">
        <img className="brand-logo" src={`${import.meta.env.BASE_URL}codequest-logo.png`} alt="CODE QUEST" />
        <div>
          <p className="eyebrow">AVVENTURA · PYTHON</p>
          <h1>CODE QUEST</h1>
        </div>
        <div className="status-pill"><span /> PROTOTIPO IN COSTRUZIONE</div>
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
        </div>
      </section>

      <footer className="bottom-note">
        <span>PRIMA VERTICAL SLICE</span>
        <span>Personaggio: Il Nerd</span>
        <span>Ambiente: Supermercato 16-bit</span>
      </footer>
    </main>
  );
}