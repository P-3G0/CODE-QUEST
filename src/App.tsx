import FinalExam from "./learning/FinalExam";
import { readExamCertificate } from "./learning/finalExamLogic";
import { TOPIC_ORDER, EXTRA_TOPIC_IDS } from "./learning/pythonModules";
import { useCallback, useEffect, useRef, useState } from "react";
import Phaser from "phaser";
import { MISSION_SCENARIOS, missionWorld, missionBackground, validateMissionScenario } from "./learning/missionContract";
import type { ReactionOutcome } from "./game/characterReactions";
import { TOPIC_NAMES, type Topic } from "./learning/conditions";
import { SupermarketScene } from "./game/SupermarketScene";
import { SUPERMARKET_ROUTE, SUPERMARKET_WORLD, type StopId } from "./game/SupermarketEnvironment";
import { getUnlockedRouteIndex, restoreSceneIndex, SCENE_STORAGE_KEY } from "./game/supermarketProgress";
import VariablesMission, { readProgress, resetMission } from "./learning/VariablesMission";
import { careerSnapshot, readLevelBoss, canEnterFactory, canFightLevelBoss } from "./game/career";
import LevelBoss from "./learning/LevelBoss";
import CourseMenu from "./learning/CourseMenu";
import CharacterSelect from "./learning/CharacterSelect";
import { CHARACTERS, saveCharacter, type CharacterId } from "./game/characters";
const sceneKey = (id: CharacterId, topic: Topic) => {
  const key = topic==="variables" ? SCENE_STORAGE_KEY : SCENE_STORAGE_KEY+":"+topic;
  return id === "nerd" ? key : key + ":" + id;
};

type ActiveRoom = { stopId: StopId; index: number };

export default function App() {
  const gameHost = useRef<HTMLDivElement>(null);
  const activityHost = useRef<HTMLDivElement>(null);
  const gameRef = useRef<Phaser.Game | null>(null);
  const [gameState, setGameState] = useState<"loading" | "ready" | "error">("loading");
  const [showIntro, setShowIntro] = useState(true);
  const [character, setCharacter] = useState<CharacterId | null>(null);
  const [inGame, setInGame] = useState(false);
  const [bossOpen,setBossOpen]=useState(false);
  const [examOpen,setExamOpen]=useState(false);
  const [,refreshCareer]=useState(0);
  const [topic, setTopic] = useState<Topic>("variables");
  const [moving, setMoving] = useState(false);
  const [working, setWorking] = useState(false);
  const [activeRoom, setActiveRoom] = useState<ActiveRoom | null>(null);
  const [shelfTotal, setShelfTotal] = useState("—");

  const updateCareer = useCallback(()=>refreshCareer(n=>n+1),[]);
  const unlockRoute = useCallback((index: number) => {
    gameRef.current?.events.emit("route-unlock", index);
  }, []);

  const answerResult = useCallback((outcome: ReactionOutcome) => { gameRef.current?.events.emit("answer-result", outcome); }, []);
  const learningApproved = useCallback(() => gameRef.current?.events.emit("learning-approved"), []);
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
    const unlocked = getUnlockedRouteIndex(readProgress(character,topic));
    let saved: string | null = null;
    try { saved = localStorage.getItem(sceneKey(character,topic)); } catch { /* storage unavailable */ }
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
      scene: [new SupermarketScene(initialIndex, unlocked, character, MISSION_SCENARIOS[topic],careerSnapshot(readProgress(character),readProgress(character,"conditions"),readProgress(character,"cycles"),readLevelBoss(character),Object.fromEntries(EXTRA_TOPIC_IDS.map(t=>[t,readProgress(character,t)])),Boolean(readExamCertificate(character))).evolution)]
    });
    gameRef.current = game;

    const handleLessonOpen = (room: ActiveRoom) => {
      setActiveRoom(room);
      try { localStorage.setItem(sceneKey(character,topic), String(room.index)); } catch { /* storage unavailable */ }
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
  }, [inGame, character, topic]);

  const isTopicUnlocked=(id:CharacterId,nextTopic:Topic)=>{
    if(nextTopic==="variables")return true;
    if(nextTopic==="conditions")return readProgress(id).bossDone;
    return canEnterFactory(readProgress(id),readProgress(id,"conditions"),readLevelBoss(id))&&TOPIC_ORDER.slice(2,TOPIC_ORDER.indexOf(nextTopic)).every(t=>readProgress(id,t).bossDone);
  };
  const openBoss=()=>{
    if(!character||!canFightLevelBoss(readProgress(character),readProgress(character,"conditions")))return;
    setInGame(false);setBossOpen(true);
  };
  const openGame = (nextTopic: Topic = "variables") => {
    if (!character || !validateMissionScenario(MISSION_SCENARIOS[nextTopic]) || !isTopicUnlocked(character,nextTopic)) return;
    setBossOpen(false);setExamOpen(false);
    setTopic(nextTopic); setGameState("loading"); setActiveRoom(null); setMoving(false); setWorking(false); setShelfTotal("—"); setInGame(true);
  };
  const restartGame = (nextTopic: Topic = "variables") => { if (!character || !isTopicUnlocked(character,nextTopic) || !resetMission(character,nextTopic)) return false; try {localStorage.setItem(sceneKey(character,nextTopic), "0");} catch { /* unlocked route already clamps to zero */ } openGame(nextTopic); return true; };
  const current = activeRoom ? SUPERMARKET_ROUTE[activeRoom.index] : SUPERMARKET_ROUTE[0];
  const sceneIndex = activeRoom?.index ?? 0;
  useEffect(() => { if (activityHost.current) activityHost.current.scrollTop = 0; }, [sceneIndex, topic]);
  const scenario = MISSION_SCENARIOS[topic];
  const world = missionWorld(scenario);
  const career=character?careerSnapshot(readProgress(character),readProgress(character,"conditions"),readProgress(character,"cycles"),readLevelBoss(character),Object.fromEntries(EXTRA_TOPIC_IDS.map(t=>[t,readProgress(character,t)])),Boolean(readExamCertificate(character))):careerSnapshot();
  const openExam=()=>{if(!character||!careerSnapshot(readProgress(character),readProgress(character,"conditions"),readProgress(character,"cycles"),readLevelBoss(character),Object.fromEntries(EXTRA_TOPIC_IDS.map(t=>[t,readProgress(character,t)])),Boolean(readExamCertificate(character))).examUnlocked)return;setInGame(false);setBossOpen(false);setExamOpen(true);};
  const courseNodes=character?TOPIC_ORDER.map(t=>({topic:t,unlocked:isTopicUnlocked(character,t),progress:readProgress(character,t)})):[];

  return (
    <>
      <div className={`intro-screen${showIntro ? " is-visible" : ""}`} aria-hidden={!showIntro}>
        <img src={`${import.meta.env.BASE_URL}lucideas.png`} alt="LUCIDEAS Solutions" />
        <p>PREPARATI ALL’AVVENTURA</p>
      </div>
      {!character ? <div inert={showIntro}><CharacterSelect onChoose={id => {saveCharacter(id);setCharacter(id);}} /></div> : examOpen ? <FinalExam key={character} character={character} onBack={()=>setExamOpen(false)} onVictory={updateCareer}/> : bossOpen ? <LevelBoss key={character} stage={career.evolution} character={character} won={readLevelBoss(character)} onBack={()=>setBossOpen(false)} onVictory={updateCareer} onNext={()=>openGame("cycles")}/> : !inGame ? <div inert={showIntro}><CourseMenu onPlayExam={openExam} courseNodes={courseNodes} onPlayTopic={openGame} onRestartTopic={restartGame} characterId={character} career={career} onPlayBoss={openBoss} onPlayCycles={()=>openGame("cycles")} cycleProgress={readProgress(character,"cycles")} onRestartCycles={()=>restartGame("cycles")} onPlay={() => openGame("variables")} hasProgress={readProgress(character).briefingDone} onRestart={() => restartGame("variables")} variablesComplete={readProgress(character).bossDone} conditionProgress={readProgress(character,"conditions")} onPlayConditions={() => openGame("conditions")} onRestartConditions={() => restartGame("conditions")} characterName={CHARACTERS[character].name} onSelectCharacter={() => setCharacter(null)} /></div> : <main className="app-shell mission-shell mission-play">
        <header className="mission-topbar">
          <div className="mission-title">
            <p className="eyebrow">PYTHON · {TOPIC_NAMES[topic].toUpperCase()}</p>
            <h1>{world.id === "supermarket" ? "Il supermercato" : world.title}</h1>
            <div className="mission-stage" aria-live="polite">{sceneIndex}/{SUPERMARKET_ROUTE.length - 1} · {current.label} <span className="mission-xp">· {career.xp} XP</span></div>
          </div>
          <div className="mission-top-actions">
            <button type="button" className="scene-back mission-prev" aria-label="Scena precedente" title="Scena precedente" onClick={previous}
              disabled={moving || working || gameState !== "ready" || !activeRoom || sceneIndex === 0}>←</button>
            <button className="scene-back mission-menu" disabled={moving || working} onClick={() => setInGame(false)}>Menu corsi</button>
          </div>
        </header>

        <section className="game-panel" aria-label={"Ambiente " + world.title}>
          <div className="scene-layout">
            <div className="scene-visual">
              <div className="game-frame">
                <div ref={gameHost} className="game-host" data-world={world.id} />
                {!missionBackground(scenario, activeRoom?.index ?? 0, import.meta.env.BASE_URL) && gameState === "ready" && <span className="art-pending">Fondale definitivo da integrare</span>}
                {gameState === "loading" && <div className="game-overlay">Caricamento del mondo…</div>}
                {gameState === "error" && <div className="game-overlay error">Impossibile caricare gli asset del gioco.</div>}
              </div>
              {sceneIndex >= 3 && shelfTotal !== "—" && <div className="scene-total" aria-live="polite">
                <span>{topic==="cycles"?"Esito lotto":topic==="conditions"?"Esito della regola":topic==="variables"?"Totale calcolato":"Esito della verifica"}</span>
                <strong>{topic!=="variables" ? shelfTotal : `€ ${shelfTotal}`}</strong>
              </div>}
            </div>
            <div ref={activityHost} className="scene-activity" role="region" aria-label="Attività didattica" tabIndex={0}>
              {moving && <div className="route-status" role="status">{CHARACTERS[character].name} sta raggiungendo la prossima scena…</div>}
              <div inert={moving} aria-busy={moving}>
              {activeRoom && gameState === "ready" && (
                <VariablesMission
                  key={topic}
                  topic={topic}
                  onNextMission={() => topic==="conditions" ? openBoss() : topic==="project" ? openExam() : openGame(TOPIC_ORDER[TOPIC_ORDER.indexOf(topic)+1])}
                  stopId={activeRoom.stopId}
                  characterId={character}
                  characterName={CHARACTERS[character].name}
                  onAdvance={advance}
                  onAnswerResult={answerResult}
                  onLearningApproved={learningApproved}
                  onWorkingChanged={setWorking}
                  onUnlockRoute={unlockRoute}
                  onPriceUpdated={updateShelfTotal}
                  onEncounterUpdated={updateEncounter}
                  onProgressUpdated={updateCareer}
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
