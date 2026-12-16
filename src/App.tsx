import { useEffect, useRef, useState } from "react";
import VariablesLesson from "./VariablesLesson";
import OperationsLesson from "./OperationsLesson";
import ConditionsLesson from "./ConditionsLesson";
import LoopsLesson from "./LoopsLesson";
import AssessmentScreen from "./AssessmentScreen";
import ThemeToggle from "./ThemeToggle";
import LessonLayout from "./LessonLayout";
import SupermarketAdventure from "./features/adventure/SupermarketAdventure";
import { pythonAssessment } from "./assessment/python";
import { getResult, saveResult } from "./assessment/storage";
import type { Result } from "./assessment/types";

type Screen = "welcome" | "home" | "adventure" | "assessment" | "lesson" | "variables" | "operations" | "conditions" | "loops" | "editor";
type WorkerMessage = { type: "loading" } | { type: "result" | "error"; output: string };

const worlds = [
  { logo: "/python-logo.svg", title: "Python", detail: "Il tuo primo percorso", status: "PRIMO CORSO", active: true },
  { logo: "/sql-logo.svg", title: "SQL", detail: "Interroga i dati", status: "PROSSIMAMENTE", active: false },
  { logo: "/data-analytics-logo.svg", title: "Data Analytics", detail: "Dai dati alle decisioni", status: "PROSSIMAMENTE", active: false },
];
const starterCode = 'nome = "Analisi"\nprint("Ciao,", nome)\nprint("Benvenuto in Python!")';
type LearningProgress = { xp: number; completedMissions: number[] };
const PROGRESS_KEY = "codequest.learning-progress.v1";
const LEVELS = [
  { name: "Apprendista", minXp: 0, icon: "🌱" },
  { name: "Esploratore", minXp: 100, icon: "🧭" },
  { name: "Costruttore", minXp: 250, icon: "🛠️" },
  { name: "Programmatore", minXp: 500, icon: "💻" },
  { name: "Code Master", minXp: 850, icon: "🏆" },
];
function readProgress(): LearningProgress {
  try {
    const saved = localStorage.getItem(PROGRESS_KEY);
    if (!saved) return { xp: 0, completedMissions: [] };
    const parsed = JSON.parse(saved) as LearningProgress;
    return { xp: Math.max(0, Number(parsed.xp) || 0), completedMissions: Array.isArray(parsed.completedMissions) ? parsed.completedMissions.filter((id) => [1, 2, 3, 4, 5].includes(id)) : [] };
  } catch { return { xp: 0, completedMissions: [] }; }
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [editorReturnScreen, setEditorReturnScreen] = useState<"lesson" | "variables" | "operations" | "conditions" | "loops" | "adventure">("lesson");
  const [editorNextLesson, setEditorNextLesson] = useState<"variables" | "operations" | "conditions" | "loops" | null>(null);
  const [answer, setAnswer] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);
  const [code, setCode] = useState("");
  const [editorExample, setEditorExample] = useState(starterCode);
  const [output, setOutput] = useState("Il risultato del tuo programma apparirà qui.");
  const [runtimeStatus, setRuntimeStatus] = useState("Runtime Python non ancora avviato");
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState<LearningProgress>(readProgress);
  const [assessmentResult, setAssessmentResult] = useState<Result | null>(() => getResult("python"));
  const [lastUnlocked, setLastUnlocked] = useState<number | null>(null);
  const workerRef = useRef<Worker | null>(null);
  const isCorrect = answer === "output";

  useEffect(() => () => workerRef.current?.terminate(), []);
  useEffect(() => {
    if (screen !== "welcome") return;
    const timeout = window.setTimeout(() => setScreen("home"), 5000);
    return () => window.clearTimeout(timeout);
  }, [screen]);
  useEffect(() => {
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress)); } catch { /* Storage may be unavailable: the session still works. */ }
  }, [progress]);

  const currentLevelIndex = LEVELS.reduce((index, level, i) => progress.xp >= level.minXp ? i : index, 0);
  const currentLevel = LEVELS[currentLevelIndex];
  const nextLevel = LEVELS[currentLevelIndex + 1];
  const levelProgress = nextLevel ? Math.min(100, ((progress.xp - currentLevel.minXp) / (nextLevel.minXp - currentLevel.minXp)) * 100) : 100;

  function completeMission(missionId: number) {
    if (progress.completedMissions.includes(missionId)) return;
    setLastUnlocked(missionId);
    setProgress((current) => current.completedMissions.includes(missionId)
      ? current
      : { xp: current.xp + 50, completedMissions: [...current.completedMissions, missionId] });
  }

  function openVariables() { setScreen("variables"); }

  function openOperations() { setScreen("operations"); }

  function openConditions() { setScreen("conditions"); }

  function openEditor(nextCode: string, from: "lesson" | "variables" | "operations" | "conditions" | "loops" | "adventure") {
    setEditorExample(starterCode);
    setCode(from === "lesson" ? "" : nextCode);
    setOutput("Codice pronto. Premi ESEGUI CODICE per verificarne il risultato.");
    setRuntimeStatus("Runtime Python non ancora avviato");
    setEditorReturnScreen(from);
    setEditorNextLesson(from === "lesson" ? "variables" : from === "variables" ? "operations" : from === "operations" ? "conditions" : from === "conditions" ? "loops" : null);
    setScreen("editor");
  }

  function openLesson() {
    setAnswer(null);
    setCompleted(false);
    if (!assessmentResult) { setScreen("assessment"); return; }
    // La valutazione determina il punto di ingresso, non gli XP.
    // Intermedio = condizioni (missione 4); avanzato = argomento più avanzato attualmente disponibile.
    if (assessmentResult.recommendedLevelId === "intermedio") setScreen("conditions");
    else if (assessmentResult.recommendedLevelId === "avanzato") setScreen("loops");
    else setScreen("lesson");
  }

  function completeAssessment(result: Result) {
    saveResult(result);
    setAssessmentResult(result);
  }

  function enterPythonLesson() { setAnswer(null); setCompleted(false); setScreen("lesson"); }
  function openAssessment() { setScreen("assessment"); }
  function openAdventure() { setScreen("adventure"); }

  function runPython() {
    setRunning(true);
    setOutput("Avvio di Python… al primo utilizzo può richiedere qualche secondo.");
    setRuntimeStatus("Caricamento del runtime Python…");
    if (!workerRef.current) {
      const worker = new Worker(new URL("./python.worker.ts", import.meta.url), { type: "module" });
      worker.onmessage = (event: MessageEvent<WorkerMessage>) => {
        const message = event.data;
        if (message.type === "loading") {
          setRuntimeStatus("Python in avvio…");
          return;
        }
        setRunning(false);
        setOutput(message.output);
        setRuntimeStatus(message.type === "result" ? "Python pronto" : "Esecuzione con errore");
      };
      worker.onerror = (event) => {
        setRunning(false);
        setRuntimeStatus("Errore del motore Python");
        setOutput(event.message || "Impossibile avviare il runtime Python.");
      };
      workerRef.current = worker;
    }
    workerRef.current.postMessage({ code });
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

  if (screen === "assessment") return <AssessmentScreen config={pythonAssessment} onComplete={completeAssessment} onSkip={enterPythonLesson} onContinue={openLesson} onBack={() => setScreen("home")} />;

  if (screen === "adventure") return <SupermarketAdventure onBack={() => setScreen("home")} onOpenLab={(nextCode) => openEditor(nextCode, "adventure")} onComplete={() => completeMission(1)} output={output} />;

  if (screen === "variables") return <VariablesLesson onBack={() => setScreen("lesson")} onOpenLab={(nextCode) => openEditor(nextCode, "variables")} onNext={openOperations} onComplete={() => completeMission(2)} />;

  if (screen === "operations") return <OperationsLesson onBack={() => setScreen("variables")} onOpenLab={(nextCode) => openEditor(nextCode, "operations")} onComplete={() => completeMission(3)} onNext={openConditions} />;

  if (screen === "conditions") return <ConditionsLesson onBack={() => setScreen("operations")} onOpenLab={(nextCode) => openEditor(nextCode, "conditions")} onComplete={() => completeMission(4)} onNext={() => setScreen("loops")} />;

  if (screen === "loops") return <LoopsLesson onBack={() => setScreen("conditions")} onOpenLab={(nextCode) => openEditor(nextCode, "loops")} onComplete={() => completeMission(5)} />;

  if (screen === "editor") return (
    <main className="app-shell">
      <header className="topbar">
        <button className="back-button" onClick={() => setScreen(editorReturnScreen)} type="button">{editorReturnScreen === "adventure" ? "← Missione" : "← Lezione"}</button>
        <a className="brand" href="/" onClick={(event) => { event.preventDefault(); setScreen("home"); }}><span className="brand-mark">CQ</span><span>CODE<span className="brand-accent">QUEST</span></span></a>
        <span className="beta-label">PYTHON LAB</span><ThemeToggle />
      </header>
      <section className="editor-wrap">
        <p className="eyebrow">LABORATORIO · PYTHON REALE</p>
        <h1 className="editor-title">Ora tocca <span>a te.</span></h1>
        <p className="lesson-intro">La consegna e il codice che hai scritto nel MiniLab ti aspettano qui. Puoi modificarlo e premere ESEGUI CODICE per verificare il risultato.</p>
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
            <button className="run-button" onClick={runPython} disabled={running || !code.trim()} type="button">{running ? "ESECUZIONE…" : "▶ ESEGUI CODICE"}</button>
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

  if (screen === "lesson") return (
    <LessonLayout backLabel="← Academy" missionLabel="MISSIONE 01" onBack={() => setScreen("home")}> 

        <div className="lesson-progress"><span /></div>
        <p className="eyebrow">MONDO 1 · LE BASI DI PYTHON</p>
        <div className="lesson-kicker">🐍 <span>PRIMA MISSIONE</span></div>
        <h1 className="lesson-title">Dai un'istruzione<br /><span>al computer.</span></h1>
        <p className="lesson-intro">Un programma è una sequenza di istruzioni. In Python, <code>print()</code> serve a mostrare un risultato.</p>
        <div className="code-demo" aria-label="Esempio di codice Python">
          <div className="code-demo-bar"><span /><span /><span /> <small>esempio.py</small></div>
          <pre><span className="code-function">print</span>(<span className="code-string">"Ciao, mondo!"</span>)</pre>
          <div className="code-output"><span>OUTPUT</span><strong>Ciao, mondo!</strong></div>
        </div>
        <div className="concept-note"><strong>💡 Ricorda</strong><p><code>print()</code> non salva il testo in una variabile: lo visualizza nell'output, cioè nell'area dei risultati.</p></div>
        <section className="quiz-card">
          <p className="eyebrow">CHECKPOINT · 1 DOMANDA</p>
          <h2>Cosa succede quando esegui <code>print("Analisi")</code>?</h2>
          <div className="answer-list">
            {[
              { id: "output", label: "La parola Analisi viene mostrata nell'output." },
              { id: "variable", label: "Viene creata automaticamente una variabile." },
              { id: "delete", label: "Il programma cancella la parola Analisi." },
            ].map((option) => <button className={answer === option.id ? "answer-option answer-selected" : "answer-option"} key={option.id} onClick={() => { setAnswer(option.id); const correct = option.id === "output"; setCompleted(correct); if (correct) completeMission(1); }} type="button"><span className="answer-radio">{answer === option.id ? "●" : "○"}</span>{option.label}</button>)}
          </div>
          {answer && <div className={isCorrect ? "feedback feedback-correct" : "feedback feedback-wrong"} role="status"><strong>{isCorrect ? "✓ Esatto! +50 XP" : "Non ancora: riprova."}</strong><p>{isCorrect ? "print() mostra il contenuto tra parentesi nell'area di output." : "Pensa alla funzione vista nell'esempio: serve a visualizzare un risultato."}</p></div>}
          </section>
        {completed && <section className="lesson-completion" aria-label="Missione completata">
          <p className="completion-note">Prima missione completata. Ora prova a scrivere il tuo primo programma.</p>
          <button className="primary-button" onClick={() => openEditor(starterCode, "lesson")} type="button">APRI IL LABORATORIO PYTHON →</button>
          <button className="secondary-button" onClick={openVariables} type="button">PROSEGUI · IMPARA LE VARIABILI →</button>
        </section>}
    </LessonLayout>
  );

  return (
    <main className="app-shell">
      <header className="topbar"><a className="brand" href="/" aria-label="CODE-QUEST home"><span className="brand-mark">CQ</span><span>CODE<span className="brand-accent">QUEST</span></span></a><span className="beta-label">ALPHA · 0.2</span><ThemeToggle /></header>
      <section className="hero">
        <p className="eyebrow">LA TUA PROSSIMA SKILL INIZIA QUI</p>
        <h1>Impara. Prova.<br /><span>Fai level up.</span></h1>
        <p className="hero-copy">Piccole missioni, concetti visuali e pratica concreta. Costruisci le tue competenze un livello alla volta.</p>
        <div className="hero-meta"><span>⚡ SESSIONI DA 10–15 MIN</span><span>◈ PERCORSI INTERATTIVI</span></div>
      </section>
      <section className="learning-level" aria-label="Il tuo livello di apprendimento">
        <div className="level-topline"><div><p className="eyebrow">IL TUO PERCORSO</p><h2>Il tuo livello</h2></div><span className="level-xp">⚡ {progress.xp} XP</span></div>
        <div className="level-main"><span className="level-emblem">{currentLevel.icon}</span><div className="level-details"><div className="level-name-row"><strong>{currentLevel.name}</strong><span>LVL {currentLevelIndex + 1}</span></div><div className="level-track" role="progressbar" aria-label="Avanzamento verso il prossimo livello" aria-valuenow={Math.round(levelProgress)} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${levelProgress}%` }} /></div><p>{nextLevel ? `${Math.max(0, nextLevel.minXp - progress.xp)} XP al livello ${currentLevelIndex + 2} · ${nextLevel.name}` : "Hai raggiunto il livello massimo attuale!"}</p></div></div>
        <div className="level-stats"><span><strong>{progress.completedMissions.length}/5</strong> missioni completate</span><span><strong>{progress.completedMissions.length}</strong> competenze sbloccate</span></div>
        {lastUnlocked && <p className="level-celebration" role="status">✨ Missione {lastUnlocked} completata! +50 XP. Continua così!</p>}
      </section>
      <section className="course-skill-status" aria-label="Valutazione competenze Python"><div><p className="eyebrow">COMPETENZE PYTHON · INDIPENDENTI DAGLI XP</p><strong>{assessmentResult ? `Livello rilevato: ${assessmentResult.recommendedLevel}` : "Non hai ancora valutato il tuo livello"}</strong><p>{assessmentResult ? `${assessmentResult.percentage}% · ${assessmentResult.correct}/${assessmentResult.attempted} risposte corrette` : "Fai una breve valutazione per trovare il punto di partenza più adatto."}</p></div><button className="secondary-button" onClick={openAssessment} type="button">{assessmentResult ? "RIPETI VALUTAZIONE" : "VALUTA IL MIO LIVELLO"}</button></section>
      <section className="worlds-section" aria-labelledby="worlds-title">
        <div className="section-heading"><div><p className="eyebrow">SCEGLI IL TUO MONDO</p><h2 id="worlds-title">La tua Academy</h2></div><span className="world-count">01 / 06</span></div>
        <div className="world-grid">{worlds.map((world) => <article className={world.active ? "world-card world-card-active" : "world-card"} key={world.title}><div className="world-card-top"><span className="world-icon" aria-hidden="true"><img src={world.logo} alt={`Logo ${world.title}`} /></span><span className={world.active ? "status status-active" : "status"}>{world.status}</span></div><h3>{world.title}</h3><p>{world.detail}</p>{world.active ? <><button className="start-button" onClick={openLesson} type="button">{progress.completedMissions.includes(1) ? "RIPRENDI IL PERCORSO" : assessmentResult ? `INIZIA DAL LIVELLO ${assessmentResult.recommendedLevel.toUpperCase()}` : "INIZIA LA PRIMA MISSIONE"} <span>↗</span></button><button className="secondary-button adventure-entry-button" onClick={openAdventure} type="button">ENTRA NEL TURNO ZERO →</button></> : <div className="locked-note">🔒 In arrivo</div>}</article>)}</div>
      </section>
      <footer className="footer"><span>CODE-QUEST <span className="footer-muted">· BUILDING YOUR NEXT LEVEL</span></span><span className="offline-indicator"><i /> OFFLINE FIRST</span></footer>
    </main>
  );
}
