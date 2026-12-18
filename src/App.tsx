import { useCallback, useEffect, useRef, useState } from "react";
import Phaser from "phaser";
import type { ReactionOutcome } from "./game/characterReactions";
import { SupermarketScene } from "./game/SupermarketScene";
import { SUPERMARKET_ROUTE, SUPERMARKET_WORLD, type StopId } from "./game/SupermarketEnvironment";
import { getUnlockedRouteIndex, restoreSceneIndex, SCENE_STORAGE_KEY } from "./game/supermarketProgress";
import VariablesMission, { readProgress, resetMission } from "./learning/VariablesMission";
import CourseMenu from "./learning/CourseMenu";
import CharacterSelect from "./learning/CharacterSelect";
import { CHARACTERS, saveCharacter, type CharacterId } from "./game/characters";
const sceneKey = (id: CharacterId) => id === "nerd" ? SCENE_STORAGE_KEY : SCENE_STORAGE_KEY + ":" + id;

type ActiveRoom = { stopId: StopId; index: number };

export default function App() {
  const gameHost = useRef<HTMLDivElement>(null);
  const gameRef = useRef<Phaser.Game | null>(null);
  const [gameState, setGameState] = useState<"loading" | "ready" | "error">("loading");
  const [showIntro, setShowIntro] = useState(true);
  const [character, setCharacter] = useState<CharacterId | null>(null);
  const [inGame, setInGame] = useState(false);
  const [moving, setMoving] = useState(false);
  const [working, setWorking] = useState(false);
  const [activeRoom, setActiveRoom] = useState<ActiveRoom | null>(null);
  const [shelfTotal, setShelfTotal] = useState("—");

  const unlockRoute = useCallback((index: number) => {
    gameRef.current?.events.emit("route-unlock", index);
  }, []);

  const answerResult = useCallback((outcome: ReactionOutcome) => { gameRef.current?.events.emit("answer-result", outcome); }, []);
  const advance = useCallback(() => gameRef.current?.events.emit("route-advance"), []);
  const previous = useCallback(() => gameRef.current?.events.emit("route-previous"), []);
  const updateShelfTotal = useCallback((value: string) => setShelfTotal(value), []);
  const updateEncounter = useCallback((state: { briefingDone: boolean; bossDone: boolean }) => {
    gameRef.current?.events.emit("encounter-state", state);
  }, []);

  useEffect(() => {
    const introTimer = window.setTimeout(() => setShowIntro(false), 2600);
    return () => window.clearTimeout(introTimer);
  }, []);

  useEffect(() => {
    if (!inGame || !character || !gameHost.current) return;
    const unlocked = getUnlockedRouteIndex(readProgress(character));
    let saved: string | null = null;
    try { saved = localStorage.getItem(sceneKey(character)); } catch { /* storage unavailable */ }
    const initialIndex = restoreSceneIndex(saved, unlocked);

    const game = new Phaser.Game({
      type: Phaser.AUTO,
      parent: gameHost.current,
      width: SUPERMARKET_WORLD.width,
      height: SUPERMARKET_WORLD.height,
      backgroundColor: "#101a35",
      pixelArt: true,
      // Gameplay is guided through the activity buttons; no global key interception.
      input: { keyboard: false },
      scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
      scene: [new SupermarketScene(initialIndex, unlocked, character)]
    });
    gameRef.current = game;

    const handleLessonOpen = (room: ActiveRoom) => {
      setActiveRoom(room);
      try { localStorage.setItem(sceneKey(character), String(room.index)); } catch { /* storage unavailable */ }
    };
    const handleMoving = (value: boolean) => setMoving(value);
    game.events.on("route-moving", handleMoving);
    game.events.on("lesson-open", handleLessonOpen);
    game.events.once("ready", () => setGameState((state) => state === "error" ? "error" : "ready"));
    game.events.on("asset-error", () => setGameState("error"));

    return () => {
      game.events.off("lesson-open", handleLessonOpen);
      game.events.off("route-moving", handleMoving);
      gameRef.current = null;
      game.destroy(true);
    };
  }, [inGame, character]);

  const openGame = () => {
    setGameState("loading"); setActiveRoom(null); setMoving(false); setWorking(false); setShelfTotal("—"); setInGame(true);
  };
  const restartGame = () => { if (!character || !resetMission(character)) return false; try {localStorage.setItem(sceneKey(character), "0");} catch { /* unlocked route already clamps to zero */ } openGame(); return true; };
  const current = activeRoom ? SUPERMARKET_ROUTE[activeRoom.index] : SUPERMARKET_ROUTE[0];

  return (
    <>
      <div className={`intro-screen${showIntro ? " is-visible" : ""}`} aria-hidden={!showIntro}>
        <img src={`${import.meta.env.BASE_URL}lucideas.png`} alt="LUCIDEAS Solutions" />
        <p>PREPARATI ALL’AVVENTURA</p>
      </div>
      {!character ? <div inert={showIntro}><CharacterSelect onChoose={id => {saveCharacter(id);setCharacter(id);}} /></div> : !inGame ? <div inert={showIntro}><CourseMenu onPlay={openGame} hasProgress={readProgress(character).briefingDone} onRestart={restartGame} characterName={CHARACTERS[character].name} onSelectCharacter={() => setCharacter(null)} /></div> : <main className="app-shell mission-shell">
        <header className="topbar">
          <div>
            <p className="eyebrow">PYTHON · VARIABILI</p>
            <h1>Il supermercato</h1>
          </div>
          <button className="scene-back menu-return" disabled={moving || working} onClick={() => setInGame(false)}>← Menu corsi</button>
          <div className="current-scene" aria-live="polite">
            Step {activeRoom?.index ?? 0} / {SUPERMARKET_ROUTE.length - 1}
          </div>
        </header>

        <section className="game-panel" aria-label="Ambiente supermercato">
          <div className="game-heading">
            <div>
              <h2>{current.label}</h2>
            </div>
            <button type="button" className="scene-back" onClick={previous}
              disabled={moving || working || gameState !== "ready" || !activeRoom || activeRoom.index === 0}>← Scena precedente</button>
          </div>
          <div className="scene-route" aria-label="Percorso nel supermercato">
            {SUPERMARKET_ROUTE.map((stop, index) => (
              <span key={stop.id} aria-current={index === (activeRoom?.index ?? 0) ? "step" : undefined}>{index} · {stop.label}</span>
            ))}
          </div>
          <div className="scene-layout">
            <div className="scene-visual">
              <div className="game-frame">
                <div ref={gameHost} className="game-host" />
                {!current.backgroundFile && gameState === "ready" && <span className="art-pending">Fondale definitivo da integrare</span>}
                {gameState === "loading" && <div className="game-overlay">Caricamento del mondo…</div>}
                {gameState === "error" && <div className="game-overlay error">Impossibile caricare gli asset del gioco.</div>}
              </div>
              <div className="scene-total" aria-live="polite">
                <span>Totale calcolato</span>
                <strong>{shelfTotal === "—" ? "Da calcolare" : `€ ${shelfTotal}`}</strong>
              </div>
            </div>
            <div className="scene-activity">
              {moving && <div className="route-status" role="status">{CHARACTERS[character].name} sta raggiungendo il prossimo reparto…</div>}
              <div inert={moving} aria-busy={moving}>
              {activeRoom && gameState === "ready" && (
                <VariablesMission
                  stopId={activeRoom.stopId}
                  characterId={character}
                  characterName={CHARACTERS[character].name}
                  onAdvance={advance}
                  onAnswerResult={answerResult}
                  onWorkingChanged={setWorking}
                  onUnlockRoute={unlockRoute}
                  onPriceUpdated={updateShelfTotal}
                  onEncounterUpdated={updateEncounter}
                />
              )}
              </div>
            </div>
          </div>
        </section>
      </main>}
    </>
  );
}
