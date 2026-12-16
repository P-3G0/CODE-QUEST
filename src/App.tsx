import { useEffect, useState } from "react";
import AssessmentScreen from "./AssessmentScreen";
import ThemeToggle from "./ThemeToggle";
import { pythonAssessment } from "./assessment/python";
import { getResult, saveResult } from "./assessment/storage";
import type { Result } from "./assessment/types";
import { getLevelState } from "./features/progress/model";
import { useLearningProgress } from "./features/progress/useLearningProgress";

import { getAssessmentEntryScreen, getEditorNextLesson, type EditorNextLesson, type EditorReturnScreen, type Screen } from "./features/learning/navigation";
import { WORLD_CATALOG } from "./features/catalog/worlds";
import { usePythonRuntime } from "./features/runtime/usePythonRuntime";
import ContentLesson from "./features/content/ContentLesson";
import SupermarketScene, { type InventoryChallenge } from "./features/adventure/SupermarketScene";
import SupermarketPythonMission from "./features/adventure/SupermarketPythonMission";
import { readAdventureProgress, writeAdventureProgress } from "./features/adventure/progress";
import CharacterSelect, { getSavedCharacter, type CharacterId } from "./features/adventure/CharacterSelect";

const starterCode = 'nome = "Analisi"\nprint("Ciao,", nome)\nprint("Benvenuto in Python!")';

export default function App() {
  const [screen, setScreen] = useState<Screen | "character-select">("welcome");
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterId | null>(getSavedCharacter);
  const [editorReturnScreen, setEditorReturnScreen] = useState<EditorReturnScreen>("lesson");
  const [editorNextLesson, setEditorNextLesson] = useState<EditorNextLesson>(null);
  const [code, setCode] = useState("");
  const [editorExample, setEditorExample] = useState(starterCode);
  const { output, runtimeStatus, running, runPython, resetPythonRuntime } = usePythonRuntime();
  const { progress, completeMission, lastUnlocked } = useLearningProgress();
  const [assessmentResult, setAssessmentResult] = useState<Result | null>(() => getResult("python"));
  const [adventureChallenge, setAdventureChallenge] = useState<InventoryChallenge | null>(null);
  const [completedAdventureChallenges, setCompletedAdventureChallenges] = useState<string[]>(readAdventureProgress);

  useEffect(() => {
    if (screen !== "welcome") return;
    const timeout = window.setTimeout(() => setScreen("home"), 5000);
    return () => window.clearTimeout(timeout);
  }, [screen]);
  const { levelIndex: currentLevelIndex, currentLevel, nextLevel, progressPercent: levelProgress } = getLevelState(progress.xp);

  useEffect(() => { writeAdventureProgress(completedAdventureChallenges); }, [completedAdventureChallenges]);

  function openVariables() { setScreen("variables"); }

  function openOperations() { setScreen("operations"); }

  function openConditions() { setScreen("conditions"); }

  function openEditor(nextCode: string, from: EditorReturnScreen) {
    setEditorExample(starterCode);
    setCode(from === "lesson" ? "" : nextCode);
    resetPythonRuntime("Codice pronto. Premi ESEGUI CODICE per verificarne il risultato.");
    setEditorReturnScreen(from);
    setEditorNextLesson(getEditorNextLesson(from));
    setScreen("editor");
  }

  function openLesson() {
    if (!assessmentResult) { setScreen("assessment"); return; }
    // La valutazione determina il punto di ingresso, non gli XP.
    // Intermedio = condizioni (missione 4); avanzato = argomento più avanzato attualmente disponibile.
    setScreen(getAssessmentEntryScreen(assessmentResult.recommendedLevelId));
  }

  function completeAssessment(result: Result) {
    saveResult(result);
    setAssessmentResult(result);
  }

  function enterPythonLesson() { setScreen("lesson"); }

  function startAdventurePythonMission(challenge: InventoryChallenge) {
    setAdventureChallenge(challenge);
    resetPythonRuntime("Scrivi il programma e premi ESEGUI E VERIFICA.");
    setScreen("adventure-python");
  }
  function completeAdventureChallenge(challengeId: string) {
    setCompletedAdventureChallenges((current) => current.includes(challengeId) ? current : [...current, challengeId]);
  }

  function openAssessment() { setScreen("assessment"); }

  function chooseCharacter(characterId: CharacterId) {
    window.localStorage.setItem("cq-selected-character", characterId);
    setSelectedCharacter(characterId);
    setScreen("home");
  }

  if (screen === "welcome") return (
    <main className="app-shell welcome-screen">
      <section className="welcome-panel" aria-label="Presentazione CODE-QUEST">
        <div className="welcome-glow" />
        <ThemeToggle /><img className="welcome-logo" src="/codequest-logo.png" alt="Logo CODE-QUEST" />
        <p className="eyebrow">LEARN · BUILD · LEVEL UP</p>
        <h1>CODE<span>QUEST</span></h1>
        <p className="welcome-copy">La tua prossima skill inizia qui.</p>
        <p className="welcome-auto-entry">ACCESSO AUTOMATICO ALL’ACADEMY · 5 SECONDI</p>
        <span className="welcome-version">ALPHA · BUILDING YOUR NEXT LEVEL</span>
      </section>
    </main>
  );

  if (screen === "character-select") return <CharacterSelect selectedCharacter={selectedCharacter} xp={progress.xp} onSelect={chooseCharacter} onBack={() => setScreen("home")} />;

  if (screen === "adventure-python" && adventureChallenge) return <SupermarketPythonMission challenge={adventureChallenge} output={output} runtimeStatus={runtimeStatus} running={running} onRun={runPython} onBack={() => setScreen("home")} onComplete={() => completeAdventureChallenge(adventureChallenge.id)} />;

  if (screen === "assessment") return <AssessmentScreen config={pythonAssessment} onComplete={completeAssessment} onSkip={enterPythonLesson} onContinue={openLesson} onBack={() => setScreen("home")} />;

  if (screen === "variables") return <ContentLesson lessonId="python-002" onBack={() => setScreen("lesson")} onOpenLab={(nextCode) => openEditor(nextCode, "variables")} onNext={openOperations} onComplete={() => completeMission(2)} />;

  if (screen === "operations") return <ContentLesson lessonId="python-003" onBack={() => setScreen("variables")} onOpenLab={(nextCode) => openEditor(nextCode, "operations")} onComplete={() => completeMission(3)} onNext={openConditions} />;

  if (screen === "conditions") return <ContentLesson lessonId="python-004" onBack={() => setScreen("operations")} onOpenLab={(nextCode) => openEditor(nextCode, "conditions")} onComplete={() => completeMission(4)} onNext={() => setScreen("loops")} />;

  if (screen === "loops") return <ContentLesson lessonId="python-005" onBack={() => setScreen("conditions")} onOpenLab={(nextCode) => openEditor(nextCode, "loops")} onComplete={() => completeMission(5)} onNext={() => setScreen("home")} />;

  if (screen === "editor") return (
    <main className="app-shell">
      <header className="topbar">
        <button className="back-button" onClick={() => setScreen(editorReturnScreen)} type="button">← Lezione</button>
        <a className="brand" href="/" onClick={(event) => { event.preventDefault(); setScreen("home"); }}><span className="brand-mark">CQ</span><span>CODE<span className="brand-accent">QUEST</span></span></a>
        <span className="beta-label">PYTHON LAB</span><ThemeToggle />
      </header>
      <section className="editor-wrap">
        <p className="eyebrow">LABORATORIO · PYTHON REALE</p>
        <h1 className="editor-title">Ora tocca <span>a te.</span></h1>
        <p className="lesson-intro">Completa la sfida, esegui il codice e sblocca la missione successiva.</p>
        <section className="code-demo editor-example"><div className="code-demo-bar"><span /><span /><span /> <small>esempio da studiare · non eseguibile</small></div><pre>{editorExample}</pre></section>
        <section className="editor-card">
          <div className="editor-toolbar">
            <div className="editor-file"><span className="file-dot" /> mio_programma.py</div>
            <span className="runtime-state"><i className={running ? "state-dot state-loading" : "state-dot"} />{runtimeStatus}</span>
          </div>
          <label className="sr-only" htmlFor="python-code">Codice Python</label>
          <textarea id="python-code" className="python-editor" value={code} placeholder="Scrivi qui il tuo codice Python…" onChange={(event) => setCode(event.target.value)} spellCheck={false} autoCapitalize="off" autoCorrect="off" aria-describedby="editor-help" />
          <div className="editor-actions">
            <span id="editor-help">Suggerimento: Python distingue maiuscole e minuscole.</span>
            <button className="run-button" onClick={() => runPython(code)} disabled={running || !code.trim()} type="button">{running ? "ESECUZIONE…" : "▶ ESEGUI CODICE"}</button>
          </div>
        </section>
        <section className="output-card" aria-live="polite">
          <div className="output-heading"><span>TERMINALE · OUTPUT</span><span>{running ? "IN ESECUZIONE" : "PRONTO"}</span></div>
          <pre className="output-content">{output}</pre>
        </section>
        {editorNextLesson && <section className="next-step lab-next-step"><p className="completion-note">Hai fatto pratica: quando vuoi, puoi continuare subito con la prossima missione del percorso.</p><button className="primary-button" onClick={() => { if (editorNextLesson) setScreen(editorNextLesson); setEditorNextLesson(null); }} type="button">PROSEGUI ALLA LEZIONE SUCCESSIVA →</button></section>}
        <div className="concept-note runtime-note">
          <strong>⚙️ Python nel browser</strong>
          <p>CODE-QUEST utilizza Pyodide, un runtime Python basato su WebAssembly. Il codice viene eseguito in un Web Worker separato dall'interfaccia.</p>
        </div>
      </section>
    </main>
  );

  if (screen === "lesson") return <ContentLesson lessonId="python-001" onBack={() => setScreen("home")} onOpenLab={(code) => openEditor(code, "lesson")} onNext={openVariables} onComplete={() => completeMission(1)} />;

  return (
    <main className="app-shell">
      <header className="topbar"><a className="brand" href="/" aria-label="CODE-QUEST home"><span className="brand-mark">CQ</span><span>CODE<span className="brand-accent">QUEST</span></span></a><span className="beta-label">ALPHA · 0.2</span><button className="character-switch" type="button" onClick={() => setScreen("character-select")}>{selectedCharacter ? "CAMBIA PROTAGONISTA" : "SCEGLI PROTAGONISTA"}</button><ThemeToggle /></header>
      <section className="hero">
        <p className="eyebrow">LA TUA PROSSIMA SKILL INIZIA QUI</p>
        <h1>Impara. Prova.<br /><span>Fai level up.</span></h1>
        <p className="hero-copy">Entra in ambienti reali. Impara programmando e supera missioni sempre più difficili.</p>
        <div className="hero-meta"><span>⚡ SESSIONI DA 10–15 MIN</span><span>◈ PERCORSI INTERATTIVI</span></div>
      </section>
      <SupermarketScene onStartPythonMission={startAdventurePythonMission} completedChallenges={completedAdventureChallenges} />
      <section className="learning-level" aria-label="Il tuo livello di apprendimento">
        <div className="level-topline"><div><p className="eyebrow">IL TUO PERCORSO</p><h2>Il tuo livello</h2></div><span className="level-xp">⚡ {progress.xp} XP</span></div>
        <div className="level-main"><span className="level-emblem">{currentLevel.icon}</span><div className="level-details"><div className="level-name-row"><strong>{currentLevel.name}</strong><span>LVL {currentLevelIndex + 1}</span></div><div className="level-track" role="progressbar" aria-label="Avanzamento verso il prossimo livello" aria-valuenow={Math.round(levelProgress)} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${levelProgress}%` }} /></div><p>{nextLevel ? `${Math.max(0, nextLevel.minXp - progress.xp)} XP al livello ${currentLevelIndex + 2} · ${nextLevel.name}` : "Hai raggiunto il livello massimo attuale!"}</p></div></div>
        <div className="level-stats"><span><strong>{progress.completedMissions.length}/5</strong> missioni completate</span><span><strong>{progress.completedMissions.length}</strong> competenze sbloccate</span></div>
        {lastUnlocked && <p className="level-celebration" role="status">✨ Missione {lastUnlocked} completata! +50 XP. Continua così!</p>}
      </section>
      <section className="course-skill-status" aria-label="Valutazione competenze Python"><div><p className="eyebrow">COMPETENZE PYTHON · INDIPENDENTI DAGLI XP</p><strong>{assessmentResult ? `Livello rilevato: ${assessmentResult.recommendedLevel}` : "Non hai ancora valutato il tuo livello"}</strong><p>{assessmentResult ? `${assessmentResult.percentage}% · ${assessmentResult.correct}/${assessmentResult.attempted} risposte corrette` : "Fai una breve valutazione per trovare il punto di partenza più adatto."}</p></div><button className="secondary-button" onClick={openAssessment} type="button">{assessmentResult ? "RIPETI VALUTAZIONE" : "VALUTA IL MIO LIVELLO"}</button></section>
      <section className="worlds-section" aria-labelledby="worlds-title">
        <div className="section-heading"><div><p className="eyebrow">SCEGLI IL TUO MONDO</p><h2 id="worlds-title">La tua Academy</h2></div><span className="world-count">01 / 06</span></div>
        <div className="world-grid">{WORLD_CATALOG.map((world) => <article className={world.active ? "world-card world-card-active" : "world-card"} key={world.title}><div className="world-card-top"><span className="world-icon" aria-hidden="true"><img src={world.logo} alt={`Logo ${world.title}`} /></span><span className={world.active ? "status status-active" : "status"}>{world.status}</span></div><h3>{world.title}</h3><p>{world.detail}</p>{world.active ? <button className="start-button" onClick={openLesson} type="button">{progress.completedMissions.includes(1) ? "RIPRENDI IL PERCORSO" : assessmentResult ? `INIZIA DAL LIVELLO ${assessmentResult.recommendedLevel.toUpperCase()}` : "INIZIA LA PRIMA MISSIONE"} <span>↗</span></button> : <div className="locked-note">🔒 In arrivo</div>}</article>)}</div>
      </section>
      <footer className="footer"><span>CODE-QUEST <span className="footer-muted">· BUILDING YOUR NEXT LEVEL</span></span><img className="lucideas-footer-brand" src="/assets/brand/lucideas.png" alt="LUCIDEAS Solutions" /><span className="offline-indicator"><i /> ONLINE FIRST</span></footer>
    </main>
  );
}
