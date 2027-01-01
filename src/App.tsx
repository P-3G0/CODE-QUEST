import { TIER_IDS,tierForCompletion,type TierExamId } from "./learning/tierExamRules";
import { readTierCertificate } from "./learning/tierExamLogic";
import FinalExam from "./learning/FinalExam";
import { ALL_TOPIC_ORDER as TOPIC_ORDER } from "./learning/pythonModules";
import { useCallback, useEffect, useRef, useState } from "react";
import Phaser from "phaser";
import { MISSION_SCENARIOS, missionWorld, missionBackground, validateMissionScenario } from "./learning/missionContract";
import type { ReactionOutcome } from "./game/characterReactions";
import { TOPIC_NAMES, type Topic } from "./learning/conditions";
import { SupermarketScene } from "./game/SupermarketScene";
import { SUPERMARKET_ROUTE, SUPERMARKET_WORLD, type StopId } from "./game/SupermarketEnvironment";
import { getUnlockedRouteIndex, restoreSceneIndex } from "./game/supermarketProgress";
import VariablesMission, { readProgress, resetMission,type Progress } from "./learning/VariablesMission";
import { careerSnapshot, readLevelBoss } from "./game/career";
import LevelBoss from "./learning/LevelBoss";
import LordPythonChallenge from "./learning/LordPythonChallenge";
import { LORD_ENCOUNTERS, type LordEncounterId } from "./game/lordPython";
import MissionActions from "./learning/MissionActions";
import CourseMenu from "./learning/CourseMenu";
import SceneDialogue,{type Speak} from "./learning/SceneDialogue";
import { briefingSpeech,type DialogueLine } from "./learning/sceneDialogue";
import { roomPlacement } from "./game/roomPlacement";
import CourseHub from "./learning/CourseHub";
import SqlCourse from "./learning/SqlCourse";
import { readAcademy } from "./game/academy";
import type { EvolutionStage } from "./game/evolution";
import EvolutionAnimation,{type EvolutionTransition} from "./learning/EvolutionAnimation";
import CharacterSelect from "./learning/CharacterSelect";
import { CHARACTERS, readCharacter, saveCharacter, type CharacterId } from "./game/characters";
import { readDestination, saveDestination, sceneKey, topicUnlocked, tierExamUnlocked, readCareer, lordAvailable, courseCheckpoint, lastActivity, type Destination } from "./game/navigation";
import { StartMenu, Achievements, Settings, type MenuView } from "./learning/StartMenu";
import WorldPreview from "./learning/WorldPreview";
type ActiveRoom = { stopId: StopId; index: number };

export default function App({onCloud,cloudStatus}: {onCloud?:()=>void;cloudStatus?:string} = {}) {
  const gameHost = useRef<HTMLDivElement>(null);
  const activityHost = useRef<HTMLDivElement>(null);
  const gameRef = useRef<Phaser.Game | null>(null);
  const [gameState, setGameState] = useState<"loading" | "ready" | "error">("loading");
  const [showIntro, setShowIntro] = useState(true);
  const [character, setCharacter] = useState<CharacterId | null>(null);
  const [view,setView]=useState<MenuView>("home");
  const [chooseReturn,setChooseReturn]=useState<"academy"|"courses">("courses");
  const [resumePlacement,setResumePlacement]=useState(false);
  const [inGame, setInGame] = useState(false);
  const [bossOpen,setBossOpen]=useState(false);
  const [lordOpen,setLordOpen]=useState<LordEncounterId|null>(null);
  const [examOpen,setExamOpen]=useState(false);
  const [tierExam,setTierExam]=useState<TierExamId|null>(null);
  const [,refreshCareer]=useState(0);
  const [evolutionTransition,setEvolutionTransition]=useState<EvolutionTransition|null>(null);
  const observedEvolution=useRef<{character:CharacterId;stage:EvolutionStage}|null>(null);
  const [topic, setTopic] = useState<Topic>("variables");
  const [practiceRun,setPracticeRun]=useState<number|undefined>(undefined);
  const [practiceProgress,setPracticeProgress]=useState<Progress|null>(null);
  const [missionSession,setMissionSession]=useState(0);
  const rehearsalRun=useRef(0);
  const [moving, setMoving] = useState(false);
  const [working, setWorking] = useState(false);
  const [activeRoom, setActiveRoom] = useState<ActiveRoom | null>(null);
  const [shelfTotal, setShelfTotal] = useState("—");

  const updateCareer = useCallback(()=>refreshCareer(n=>n+1),[]);
  const unlockRoute = useCallback((index: number) => {
    gameRef.current?.events.emit("route-unlock", index);
  }, []);

  const speak=useCallback<Speak>((actor,duration)=>gameRef.current?.events.emit("encounter-speaking",actor,duration),[]);
  const answerResult = useCallback((outcome: ReactionOutcome) => { gameRef.current?.events.emit("answer-result", outcome); }, []);
  const learningApproved = useCallback(() => gameRef.current?.events.emit("learning-approved"), []);
  const advance = useCallback(() => gameRef.current?.events.emit("route-advance"), []);
  const previous = useCallback(() => gameRef.current?.events.emit("route-previous"), []);
  const updateShelfTotal = useCallback((value: string) => setShelfTotal(value), []);
  const updateEncounter = useCallback((state: { briefingDone: boolean; bossDone: boolean }) => {
    gameRef.current?.events.emit("encounter-state", state);
  }, []);

  useEffect(() => {
    const introTimer = window.setTimeout(() => setShowIntro(false), 2200);
    return () => window.clearTimeout(introTimer);
  }, []);

  useEffect(() => {
    if (!inGame || !character || !gameHost.current) return;
    const unlocked = practiceRun===undefined?getUnlockedRouteIndex(readProgress(character,topic)):0;
    let saved: string | null = null;
    try { if(practiceRun===undefined)saved = localStorage.getItem(sceneKey(character,topic)); } catch { /* storage unavailable */ }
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
      scene: [new SupermarketScene(initialIndex, unlocked, character, MISSION_SCENARIOS[topic],readAcademy(character).evolution)]
    });
    gameRef.current = game;

    const handleLessonOpen = (room: ActiveRoom) => {
      setActiveRoom(room);
      try { if(practiceRun===undefined)localStorage.setItem(sceneKey(character,topic), String(room.index)); } catch { /* storage unavailable */ }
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
  }, [inGame, character, topic,practiceRun,missionSession]);

  const isTopicUnlocked=topicUnlocked;
  const selectHero=(id:CharacterId)=>{saveCharacter(id);setCharacter(id);};
  const goHome=()=>{setPracticeRun(undefined);setPracticeProgress(null);setLordOpen(null);setInGame(false);setBossOpen(false);setExamOpen(false);setResumePlacement(false);setView("home");};
  const openBossFor=(id:CharacterId)=>{
    if(!readCareer(id).bossUnlocked)return;
    setLordOpen(null);
    selectHero(id);saveDestination({character:id,kind:"boss"});setView("courses");setResumePlacement(false);setInGame(false);setExamOpen(false);setBossOpen(true);
  };
  const openBoss=()=>{if(character)openBossFor(character);};
  const openLordFor=(id:CharacterId,encounter:LordEncounterId)=>{if(!lordAvailable(id,encounter))return;selectHero(id);saveDestination({character:id,kind:"lord-python",encounter});setView("courses");setResumePlacement(false);setInGame(false);setBossOpen(false);setExamOpen(false);setLordOpen(encounter);};
  const closeLord=()=>{setLordOpen(null);if(character)saveDestination({character,kind:"courses"});};
  const openGameFor = (id:CharacterId,nextTopic:Topic) => {
    if (!validateMissionScenario(MISSION_SCENARIOS[nextTopic]) || !isTopicUnlocked(id,nextTopic)) return;
    setPracticeRun(undefined);setPracticeProgress(null);setMissionSession(x=>x+1);selectHero(id);saveDestination({character:id,kind:"mission",topic:nextTopic});setView("courses");setResumePlacement(false);
    setLordOpen(null);setBossOpen(false);setExamOpen(false);
    setTopic(nextTopic); setGameState("loading"); setActiveRoom(null); setMoving(false); setWorking(false); setShelfTotal("—"); setInGame(true);
  };
  const openGame=(nextTopic:Topic="variables")=>{if(character)openGameFor(character,nextTopic);};
  const restartGame = (nextTopic: Topic = "variables") => { if (!character || !isTopicUnlocked(character,nextTopic) || readProgress(character,nextTopic).bossDone || !resetMission(character,nextTopic)) return false; try {localStorage.setItem(sceneKey(character,nextTopic), "0");} catch { /* unlocked route already clamps to zero */ } openGame(nextTopic); return true; };
  const practiceGame=(nextTopic:Topic)=>{
    if(!character||!readProgress(character,nextTopic).bossDone)return;
    const run=readProgress(character,nextTopic).run+1+(rehearsalRun.current++);
    setPracticeRun(run);setPracticeProgress(null);setMissionSession(x=>x+1);
    setLordOpen(null);setBossOpen(false);setExamOpen(false);setTopic(nextTopic);setGameState("loading");setActiveRoom(null);setMoving(false);setWorking(false);setShelfTotal("—");setInGame(true);
  };
  const leaveMission=()=>{setInGame(false);setPracticeRun(undefined);setPracticeProgress(null);};
  const restartCurrent=()=>{if(practiceRun!==undefined){practiceGame(topic);return true;}return restartGame(topic);};
  const current = activeRoom ? SUPERMARKET_ROUTE[activeRoom.index] : SUPERMARKET_ROUTE[0];
  const sceneIndex = activeRoom?.index ?? 0;
  useEffect(() => { if (activityHost.current) activityHost.current.scrollTop = 0; window.scrollTo({top:0,behavior:"auto"}); }, [sceneIndex, topic]);
  const scenario = MISSION_SCENARIOS[topic];
  const world = missionWorld(scenario);
  const placement=roomPlacement(scenario.worldId,sceneIndex);
  const speakerX=placement.targetX/SUPERMARKET_WORLD.width*100;
  const dialogue:DialogueLine[]=character&&activeRoom&&gameState==="ready"&&!moving?(sceneIndex===0?briefingSpeech(topic,practiceRun??readProgress(character,topic).run,CHARACTERS[character].name,speakerX,placement.x/SUPERMARKET_WORLD.width*100):sceneIndex===5&&!(practiceRun!==undefined?practiceProgress?.bossDone:readProgress(character,topic).bossDone)?[{name:scenario.miniBoss.name,text:scenario.miniBoss.taunt??scenario.miniBoss.challenge,actor:"boss",x:speakerX}]:[]):[];
  const career=character?readCareer(character):careerSnapshot();
  const openExamFor=(id:CharacterId,tier?:TierExamId)=>{if(tier?!tierExamUnlocked(id,tier):!readCareer(id).examUnlocked)return;setLordOpen(null);selectHero(id);setTierExam(tier??null);saveDestination(tier?{character:id,kind:"tier-exam",tier}:{character:id,kind:"exam"});setView("courses");setResumePlacement(false);setInGame(false);setBossOpen(false);setExamOpen(true);};
  const openExam=()=>{if(character)openExamFor(character);};
  const academy=character?readAcademy(character,career):null;
  const evolution=academy?.evolution;
  useEffect(()=>{
    if(!character||!evolution){observedEvolution.current=null;return;}
    const previous=observedEvolution.current;
    observedEvolution.current={character,stage:evolution};
    if(previous?.character===character&&evolution>previous.stage){
      setEvolutionTransition({character,from:previous.stage,to:evolution});
      gameRef.current?.events.emit("hero-evolution",evolution);
    }
  },[character,evolution]);
  const resume=readDestination();
  const menuHero=character??readCharacter();
  const courseNodes=TOPIC_ORDER.map(t=>({topic:t,unlocked:isTopicUnlocked(menuHero,t),progress:readProgress(menuHero,t)}));
  const continueGame=(d:Destination|null)=>{
    if(!d)return;
    if(d.kind==="sql"){selectHero(d.character);setView("sql");setInGame(false);setExamOpen(false);setBossOpen(false);setLordOpen(null);}
    else if(d.kind==="mission")openGameFor(d.character,d.topic);
    else if(d.kind==="boss")openBossFor(d.character);
    else if(d.kind==="lord-python")openLordFor(d.character,d.encounter);
    else if(d.kind==="exam")openExamFor(d.character);
    else if(d.kind==="tier-exam")openExamFor(d.character,d.tier);
    else {selectHero(d.character);setResumePlacement(d.kind==="placement");setView("courses");}
  };
  const navigate=(next:MenuView)=>{setResumePlacement(false);if(next==="choose")setChooseReturn("courses");setView(next);};
  return (
    <>
      <div className={`intro-screen${showIntro ? " is-visible" : ""}`} aria-hidden={!showIntro}>
        <img src={`${import.meta.env.BASE_URL}lucideas.png`} alt="LUCIDEAS Solutions" />
        <p>PREPARATI ALL’AVVENTURA</p>
      </div>
      {view==="home" ? <div inert={showIntro}><StartMenu onCloud={onCloud} cloudStatus={cloudStatus} resume={resume} onContinue={()=>{if(!resume)return;if(resume.kind==="placement"||resume.kind==="sql")continueGame(resume);else{selectHero(resume.character);setResumePlacement(false);setView("courses");}}} onNavigate={navigate}/></div> : view==="choose" ? <CharacterSelect backLabel={chooseReturn==="academy"?"← I miei corsi":"← Menu principale"} onBack={chooseReturn==="academy"?()=>setView("academy"):goHome} onChoose={id=>{selectHero(id);setResumePlacement(false);setView(chooseReturn);}}/> : view==="academy" ? <CourseHub character={menuHero} onBack={goHome} onChangeCharacter={()=>{setChooseReturn("academy");setView("choose");}} onChoose={course=>{if(course!=="python"&&course!=="sql")return;selectHero(menuHero);setResumePlacement(false);if(course==="sql"){saveDestination({character:menuHero,kind:"sql",course:"sql"});setView("sql");}else setView("courses");}}/> : view==="sql" ? <SqlCourse key={menuHero} character={menuHero} onHome={goHome} onCourses={()=>setView("academy")} onProgress={updateCareer}/> : view==="worlds" ? <WorldPreview character={menuHero} stage={readAcademy(menuHero).evolution} examUnlocked={readCareer(menuHero).examUnlocked} certified={readCareer(menuHero).certified} courseNodes={courseNodes} onBack={goHome} backLabel="← Menu principale" onPlayTopic={t=>openGameFor(menuHero,t)} onPlayExam={()=>openExamFor(menuHero)}/> : view==="achievements" ? <Achievements character={menuHero} onBack={goHome} onExam={openExamFor}/> : view==="settings" ? <Settings onCloud={onCloud} cloudStatus={cloudStatus} onBack={goHome} onSaves={()=>{selectHero(menuHero);setView("courses");}}/> : !character ? <CharacterSelect onBack={goHome} onChoose={id=>{selectHero(id);setView("courses");}}/> : lordOpen!==null ? <LordPythonChallenge key={character+":"+lordOpen} id={lordOpen} character={character} stage={academy?.evolution??career.evolution} won={career.lordAwards.includes(lordOpen)} onBack={closeLord} onVictory={updateCareer}/> : examOpen ? <FinalExam key={character+":"+tierExam} stage={academy?.evolution??career.evolution} tier={tierExam??undefined} character={character} onBack={()=>setExamOpen(false)} onVictory={updateCareer} onFinalBoss={tierExam==="general"&&career.bossUnlocked?openBoss:undefined}/> : bossOpen ? <LevelBoss key={character} stage={academy?.evolution??career.evolution} character={character} won={readLevelBoss(character)} onBack={()=>setBossOpen(false)} onVictory={updateCareer} onNext={()=>{setBossOpen(false);saveDestination({character,kind:"courses"});}}/> : !inGame ? <div inert={showIntro}><CourseMenu key={character} academy={academy??undefined} onCourses={()=>setView("academy")} checkpoint={courseCheckpoint(character)} last={lastActivity(character)} onCheckpoint={()=>continueGame(courseCheckpoint(character))} onLast={()=>continueGame(lastActivity(character))} resumePlacement={resumePlacement} onPlacementChanged={kind=>{saveDestination({character,kind});setResumePlacement(false);}} onHome={goHome} onPlayExam={openExam} onPlayTierExam={t=>openExamFor(character,t)} tierExamState={Object.fromEntries(TIER_IDS.map(t=>[t,{unlocked:tierExamUnlocked(character,t),passed:Boolean(readTierCertificate(character,t))}]))} courseNodes={courseNodes} onPlayTopic={openGame} onRestartTopic={restartGame} onPracticeTopic={practiceGame} characterId={character} career={career} onPlayBoss={openBoss} onPlayLord={id=>openLordFor(character,id)} onPlayCycles={()=>openGame("cycles")} cycleProgress={readProgress(character,"cycles")} onRestartCycles={()=>restartGame("cycles")} onPlay={() => openGame("variables")} hasProgress={readProgress(character).briefingDone} onRestart={() => restartGame("variables")} variablesComplete={readProgress(character).bossDone} conditionProgress={readProgress(character,"conditions")} onPlayConditions={() => openGame("conditions")} onRestartConditions={() => restartGame("conditions")} characterName={CHARACTERS[character].name} onSelectCharacter={() => {setChooseReturn("courses");setView("choose");}} /></div> : <main className={"app-shell mission-shell mission-play"+(sceneIndex===1?" python-lesson-focus"+(!moving?" study-focused":""):"")}>
        <header className="mission-topbar">
          <div className="mission-title">
            <p className="eyebrow">{practiceRun!==undefined?"PYTHON · ALLENAMENTO (senza XP)":"PYTHON"} · {TOPIC_NAMES[topic].toUpperCase()}</p>
            <h1>{world.title}</h1>
            <div className="mission-stage" aria-live="polite">{sceneIndex}/{SUPERMARKET_ROUTE.length - 1} · {current.label} <span className="mission-xp">· {academy?.xp??career.xp} XP</span></div>
          </div>
          <div className="mission-top-actions">
            <button type="button" className="scene-back mission-prev" aria-label="Scena precedente" title="Scena precedente" onClick={previous}
              disabled={moving || working || gameState !== "ready" || !activeRoom || sceneIndex === 0}>←</button>
            <button className="scene-back mission-menu" disabled={moving || working} onClick={leaveMission}>{practiceRun!==undefined?"Torna al percorso":"Menu corsi"}</button>
          </div>
        </header>

        <section className="game-panel" aria-label={"Ambiente " + world.title}>
          <div className="scene-layout">
            <div className="scene-visual" inert={sceneIndex===1&&!moving} aria-hidden={sceneIndex===1&&!moving||undefined}>
              <div className="game-frame">
                <div ref={gameHost} className="game-host" data-world={world.id} />
                {dialogue.length>0&&<SceneDialogue key={topic+":"+sceneIndex} lines={dialogue} onSpeak={speak}/>}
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
                  key={topic+":"+missionSession}
                  practiceRun={practiceRun}
                  onPracticeProgress={setPracticeProgress}
                  inSceneDialogue
                  topic={topic}
                  lordInvitation={practiceRun===undefined&&activeRoom && gameState==="ready"&&sceneIndex===5&&readProgress(character,topic).bossDone&&LORD_ENCOUNTERS.filter(e=>!career.lordAwards.includes(e.id)&&career.missionXP>=e.threshold&&lordAvailable(character,e.id)).slice(0,1).map(e=><section className="placement-summary" key={e.id} aria-label="Nuova sfida Lord Python"><strong>Lord Python ti sfida!</strong><p>{e.threshold} XP missioni raggiunti. Sfida facoltativa · +{e.reward} XP bonus.</p><button className="mission-primary" onClick={()=>openLordFor(character,e.id)}>Affronta Lord Python →</button></section>)}
                  onNextMission={() => practiceRun!==undefined?leaveMission():topic==="conditions" ? openGame("cycles") : topic==="project" ? openExam() : tierForCompletion(topic) ? openExamFor(character,tierForCompletion(topic)) : openGame(TOPIC_ORDER[TOPIC_ORDER.indexOf(topic)+1])}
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
              {!(practiceRun!==undefined?practiceProgress?.bossDone:readProgress(character,topic).bossDone)&&<MissionActions key={missionSession} onRestart={restartCurrent} disabled={moving||working||gameState!=="ready"} practice={practiceRun!==undefined}/>}
              </div>
            </div>
          </div>
        </section>
      </main>}
      {evolutionTransition&&<EvolutionAnimation key={evolutionTransition.character+":"+evolutionTransition.from+":"+evolutionTransition.to} transition={evolutionTransition} onFinish={()=>setEvolutionTransition(null)}/>}
    </>
  );
}


