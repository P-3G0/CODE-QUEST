import { useEffect, useRef, useState } from "react";
import type { ReactionOutcome } from "../game/characterReactions";
import { getUnlockedRouteIndex } from "../game/supermarketProgress";
import { SUPERMARKET_ROUTE, type StopId } from "../game/SupermarketEnvironment";
import { MissionBriefing, VariablesLesson, MethodLesson } from "./VariablesLessons";
import { getMissionVariant, money, productTotal, bossTotal, guidedProgram, matchesMoneyOutput, questionsForRun, safeRun } from "./missionVariants";
import {
  hasRequiredCodeStructure,
  passedVariablesQuiz,
  scoreQuiz, QUIZ_LENGTH, QUIZ_PASS
} from "./missionLogic";

type Progress = {
  run: number;
  briefingDone: boolean;
  lessonDone: boolean;
  exercisePassed: boolean;
  guidedLabDone: boolean;
  autonomousCodePassed: boolean;
  bossDone: boolean;
  xp: number;
  shelfTotal: string;
  guidedOutput: string; autonomousOutput: string; bossOutput: string; quizScore: number | null;
};

type Props = {
  stopId: StopId;
  characterId?: string;
  characterName?: string;
  onAdvance: () => void;
  onAnswerResult?: (outcome: ReactionOutcome) => void;
  onWorkingChanged: (working: boolean) => void;
  onUnlockRoute: (index: number) => void;
  onPriceUpdated: (value: string) => void;
  onEncounterUpdated: (state: { briefingDone: boolean; bossDone: boolean }) => void;
};

type PythonResult = { ok: true; output: string } | { ok: false; error: string };
type PythonWorkerMessage = PythonResult | { ready: true };

const STORAGE_KEY = "code-quest:variables-mission:v3";
const LEGACY_STORAGE_KEY = "code-quest:variables-mission:v1";
const DEFAULT_PROGRESS: Progress = {
  run: 0,
  briefingDone: false,
  lessonDone: false,
  exercisePassed: false,
  guidedLabDone: false,
  autonomousCodePassed: false,
  bossDone: false,
  xp: 0,
  shelfTotal: "—", guidedOutput: "", autonomousOutput: "", bossOutput: "", quizScore: null
};

export const missionStorageKey = (characterId = "nerd") => characterId === "nerd" ? STORAGE_KEY : STORAGE_KEY + ":" + characterId;
export function restartProgress(previous: Progress): Progress { return { ...DEFAULT_PROGRESS, run: safeRun(previous.run) + 1 }; }
export function resetMission(characterId = "nerd"): boolean {
  try { localStorage.setItem(missionStorageKey(characterId), JSON.stringify(restartProgress(readProgress(characterId)))); return true; } catch { return false; }
}
export function readProgress(characterId = "nerd"): Progress {
  try {
    const current = localStorage.getItem(missionStorageKey(characterId));
    if (current) { const saved = JSON.parse(current) as Partial<Progress>; return { ...DEFAULT_PROGRESS, ...saved, run: safeRun(saved.run) }; }
    const previous = localStorage.getItem("code-quest:variables-mission:v2" + (characterId === "nerd" ? "" : ":" + characterId));
    if (previous) {
      const old = JSON.parse(previous);
      return { ...DEFAULT_PROGRESS, run: safeRun(old.run), briefingDone: Boolean(old.briefingDone), lessonDone: Boolean(old.lessonLabDone), xp: old.lessonLabDone ? 25 : old.briefingDone ? 10 : 0 };
    }
    const legacy = characterId === "nerd" ? localStorage.getItem(LEGACY_STORAGE_KEY) : null;
    if (!legacy) return { ...DEFAULT_PROGRESS };
    const old = JSON.parse(legacy);
    return { ...DEFAULT_PROGRESS, briefingDone: Boolean(old.introDone), lessonDone: Boolean(old.lessonDone), xp: old.lessonDone ? 25 : old.introDone ? 10 : 0 };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function VariablesMission({ stopId, onAdvance, onAnswerResult, onUnlockRoute, onPriceUpdated, onEncounterUpdated, onWorkingChanged, characterId = "nerd", characterName = "Il Nerd" }: Props) {
  const [progress, setProgress] = useState<Progress>(() => readProgress(characterId));
  const variant = getMissionVariant(progress.run);
  const [guidedCode, setGuidedCode] = useState(() => guidedProgram(variant.guided));
  const [autonomousCode, setAutonomousCode] = useState("");
  const [bossCode, setBossCode] = useState("");
  const [output, setOutput] = useState("");
  const [runtimeError, setRuntimeError] = useState("");
  const [running, setRunning] = useState(false);
  const [review, setReview] = useState<"briefing" | "variables" | "method" | null>(null);
  const [quizAttempt, setQuizAttempt] = useState(0);
  const questions = questionsForRun(progress.run, quizAttempt);
  const [quizIndex, setQuizIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const answeredIndexRef = useRef(-1);
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [answerFeedback, setAnswerFeedback] = useState<string | null>(null);
  const [answerWasCorrect, setAnswerWasCorrect] = useState(false);
  const workerRef = useRef<Worker | null>(null);
  const timeoutRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    try { localStorage.setItem(missionStorageKey(characterId), JSON.stringify(progress)); } catch { /* storage unavailable */ }
    onUnlockRoute(getUnlockedRouteIndex(progress));
    onPriceUpdated(progress.shelfTotal);
    onEncounterUpdated({ briefingDone: progress.briefingDone, bossDone: progress.bossDone });
  }, [progress, characterId, onUnlockRoute, onPriceUpdated, onEncounterUpdated]);

  useEffect(() => { onWorkingChanged(running); }, [running, onWorkingChanged]);
  useEffect(() => { setReview(null); setOutput(""); setRuntimeError(""); }, [stopId]);

  useEffect(() => () => {
    if (timeoutRef.current !== undefined) window.clearTimeout(timeoutRef.current);
    workerRef.current?.terminate();
    workerRef.current = null;
  }, []);

  const runPython = (code: string): Promise<PythonResult> => new Promise((resolve) => {
    if (!workerRef.current) {
      workerRef.current = new Worker(new URL("./python.worker.ts", import.meta.url), { type: "module" });
    }
    const worker = workerRef.current;
    if (!worker) {
      resolve({ ok: false, error: "Non è stato possibile avviare il motore Python." });
      return;
    }
    setRunning(true);
    setRuntimeError("");
    setOutput("");
    worker.onmessage = (event: MessageEvent<PythonWorkerMessage>) => {
      if ("ready" in event.data) {
        if (timeoutRef.current !== undefined) window.clearTimeout(timeoutRef.current);
        timeoutRef.current = window.setTimeout(() => {
          worker.terminate();
          workerRef.current = null;
          setRunning(false);
          const error = "Il codice ha superato il limite di 10 secondi. Controlla eventuali cicli che non terminano.";
          setRuntimeError(error);
          resolve({ ok: false, error });
        }, 10000);
        return;
      }
      if (timeoutRef.current !== undefined) window.clearTimeout(timeoutRef.current);
      setRunning(false);
      const result = event.data;
      if (!result.ok) setRuntimeError(result.error);
      else setOutput(result.output || "(nessun output)");
      resolve(result);
    };
    worker.onerror = (event) => {
      if (timeoutRef.current !== undefined) window.clearTimeout(timeoutRef.current);
      setRunning(false);
      setRuntimeError(event.message || "Errore nel motore Python.");
      worker.terminate();
      workerRef.current = null;
      resolve({ ok: false, error: event.message || "Errore nel motore Python." });
    };
    timeoutRef.current = window.setTimeout(() => {
      worker.terminate();
      workerRef.current = null;
      setRunning(false);
      const error = "Il motore Python non ha completato il caricamento entro 30 secondi.";
      setRuntimeError(error);
      resolve({ ok: false, error });
    }, 30000);
    worker.postMessage({ code });
  });

  const completeBriefing = () => {
    setProgress((current) => ({ ...current, briefingDone: true, xp: Math.max(current.xp, 10) }));
  };

  const runGuidedLab = async () => {
    const result = await runPython(guidedCode);
    if (result.ok) {
      if (matchesMoneyOutput(result.output, productTotal(variant.guided))) {
        setProgress((current) => ({
          ...current, guidedLabDone: true, guidedOutput: result.output, shelfTotal: productTotal(variant.guided).toFixed(2), xp: Math.max(current.xp, 65)
        }));
        onPriceUpdated(productTotal(variant.guided).toFixed(2));
      } else {
        setRuntimeError("Il risultato non corrisponde al totale atteso. Controlla prezzo, quantità e moltiplicazione.");
      }
    }
  };

  const submitAnswer = (selectedAnswer: number) => {
    if (answeredIndexRef.current === quizIndex || answerFeedback !== null) return;
    const question = questions[quizIndex];
    if (!question || selectedAnswer < 0 || selectedAnswer >= question.options.length) return;
    answeredIndexRef.current = quizIndex;
    const correct = selectedAnswer === question.correctIndex;
    setAnswers(current => [...current, selectedAnswer]);
    setAnswerFeedback(question.explanation);
    setAnswerWasCorrect(correct);
    onAnswerResult?.(correct ? "win" : "loss");
  };

  const continueQuiz = () => {
    // Every explanation must be read/acknowledged, including the last question.
    setAnswerFeedback(null);
    if (quizIndex === questions.length - 1) {
      const score = scoreQuiz(answers, questions);
      setQuizScore(score);
      if (passedVariablesQuiz(answers, questions)) {
        setProgress((current) => ({
          ...current, exercisePassed: true, quizScore: score, xp: Math.max(current.xp, 50)
        }));
      }
      return;
    }
    setQuizIndex((current) => current + 1);
  };

  const retryQuiz = () => {
    setQuizAttempt((current) => current + 1);
    setQuizIndex(0);
    setAnswers([]);
    answeredIndexRef.current = -1;
    setQuizScore(null);
    setAnswerFeedback(null);
    setAnswerWasCorrect(false);
  };

  const confirmLesson = () => {
    setProgress((current) => ({ ...current, lessonDone: true, xp: Math.max(current.xp, 25) }));
  };

  const runAutonomousChallenge = async () => {
    if (!hasRequiredCodeStructure(autonomousCode, 3, ["*"])) {
      setOutput("");
      setRuntimeError("Il programma deve contenere assegnazioni per i dati e il totale, un calcolo con * e una chiamata print().");
      return;
    }
    const result = await runPython(autonomousCode);
    if (result.ok) {
      if (matchesMoneyOutput(result.output, productTotal(variant.bakery))) {
        setProgress((current) => ({
          ...current, autonomousCodePassed: true, autonomousOutput: result.output, shelfTotal: productTotal(variant.bakery).toFixed(2), xp: Math.max(current.xp, 75)
        }));
        onPriceUpdated(productTotal(variant.bakery).toFixed(2));
      } else {
        setRuntimeError("Il programma parte, ma il totale calcolato non è corretto. Ricontrolla i dati e il calcolo.");
      }
    }
  };

  const runBoss = async () => {
    if (!hasRequiredCodeStructure(bossCode, 5, ["*", "+"])) {
      setOutput("");
      setRuntimeError("La sfida richiede variabili per entrambi i prodotti, due moltiplicazioni, una somma e print().");
      return;
    }
    const result = await runPython(bossCode);
    if (result.ok) {
      if (matchesMoneyOutput(result.output, bossTotal(variant))) {
        setProgress((current) => ({ ...current, bossDone: true, bossOutput: result.output, xp: 100, shelfTotal: bossTotal(variant).toFixed(2) }));
        onPriceUpdated(bossTotal(variant).toFixed(2));
      } else {
        setRuntimeError("Il totale della spesa non è corretto. Controlla i prezzi, le quantità e la somma finale.");
      }
    }
  };

  const sceneIndex = SUPERMARKET_ROUTE.findIndex((stop) => stop.id === stopId);
  const activeStep = sceneIndex;
  const heading = `Step ${activeStep} · ${SUPERMARKET_ROUTE[sceneIndex].label}`;
  const showLocked = sceneIndex > getUnlockedRouteIndex(progress);

  const activeQuizQuestion = questions[quizIndex];
  const canReview = progress.briefingDone;
  const resultPanel = (saved: string) => <>
    {!running && (output || (!runtimeError && saved)) && <div role="status"><h3>Risultato del codice</h3><pre className="python-output">{output || saved}</pre></div>}
    {runtimeError && <pre role="alert" className="python-output error">{runtimeError}</pre>}
  </>;

  return (
    <section className="mission-overlay" aria-label={heading}>
      <div className="mission-card">
        <header className="mission-header">
          <div>
            <h2>{SUPERMARKET_ROUTE[sceneIndex].objective}</h2>
          </div>
        </header>

        {canReview && <nav className="lesson-review-nav" aria-label="Consulta le lezioni">
          <button type="button" className="scene-back" disabled={running} aria-pressed={review === "briefing"} onClick={() => setReview("briefing")}>Briefing</button>
          {progress.lessonDone && <button type="button" className="scene-back" disabled={running} aria-pressed={review === "variables"} onClick={() => setReview("variables")}>Ripassa le variabili</button>}
          {progress.exercisePassed && <button type="button" className="scene-back" disabled={running} aria-pressed={review === "method"} onClick={() => setReview("method")}>Dal problema al codice</button>}
        </nav>}
        {review ? <div className="mission-content review-content">
          <div className="review-heading"><span>CONSULTAZIONE · nessun progresso modificato</span><button className="scene-back" onClick={() => setReview(null)}>← Torna alla sfida</button></div>
          {review === "briefing" ? <MissionBriefing variant={variant} characterName={characterName} /> : review === "variables" ? <VariablesLesson /> : <MethodLesson />}
          <button className="mission-primary" onClick={() => setReview(null)}>Torna alla sfida</button>
        </div> : showLocked ? (
          <div className="mission-content">
            <h3>Scena non ancora disponibile</h3>
            <p>Completa e supera la scena precedente. Il percorso mantiene l'ordine didattico e non permette di saltare le prove.</p>
          </div>
        ) : stopId === "entrance" ? (
          <div className="mission-content">
            <MissionBriefing variant={variant} characterName={characterName} />
            <button className="mission-primary" onClick={progress.briefingDone ? onAdvance : completeBriefing}>{progress.briefingDone ? "Vai alla lezione" : "Ho capito, iniziamo"}</button>
          </div>
        ) : stopId === "lesson" ? (
          <div className="mission-content">
            <VariablesLesson />
            <button className="mission-primary" onClick={progress.lessonDone ? onAdvance : confirmLesson}>{progress.lessonDone ? "Vai alla verifica" : "Ho capito la lezione"}</button>
          </div>
        ) : stopId === "produce" ? (
          <div className="mission-content">
            {!progress.exercisePassed ? quizScore === null ? <>
              <div className="quiz-meta">ESERCIZIO {quizIndex + 1} DI {QUIZ_LENGTH} · {activeQuizQuestion.difficulty.toUpperCase()} · TENTATIVO {quizAttempt + 1}</div>
              {answerFeedback ? <>
                <div className="quiz-feedback" role="status" aria-live="polite">
                  <span className={`quiz-result ${answerWasCorrect ? "correct" : "incorrect"}`}>
                    {answerWasCorrect ? "✓ Risposta corretta!" : "✕ Risposta errata"}
                  </span>
                  <div className="quiz-correct-answer">
                    <span>Risposta corretta</span>
                    <strong>{activeQuizQuestion.options[activeQuizQuestion.correctIndex]}</strong>
                  </div>
                  <div className="quiz-explanation">
                    <h3>Spiegazione</h3>
                    <p>{answerFeedback}</p>
                  </div>
                </div>
                <button className="mission-primary" onClick={continueQuiz}>
                  {quizIndex === questions.length - 1 ? "Vedi risultato" : "Prossimo esercizio"}
                </button>
              </> : <>
                <h3>{activeQuizQuestion.question}</h3>
                <div className="quiz-options">
                  {activeQuizQuestion.options.map((option, index) => (
                    <button key={option} type="button" className="quiz-option" onClick={() => submitAnswer(index)}>
                      {String.fromCharCode(65 + index)}. {option}
                    </button>
                  ))}
                </div>
              </>}
            </> : <>
              <h3>{quizScore}/{QUIZ_LENGTH} risposte corrette</h3>
              <p>{quizScore >= QUIZ_PASS ? "Verifica superata! Hai dimostrato di aver compreso la lezione." : "Non hai ancora raggiunto 18/20. Ripassa i punti indicati e riprova con un set differente. Non perdi XP o progressi."}</p>
              <button className="mission-primary" onClick={quizScore >= QUIZ_PASS ? onAdvance : retryQuiz}>
                {quizScore >= QUIZ_PASS ? "Vai agli Scaffali" : "Ripeti con 20 esercizi differenti"}
              </button>
            </> : <>
              <h3>Verifica superata!</h3>
              <p>{(quizScore ?? progress.quizScore) !== null ? `Hai ottenuto ${quizScore ?? progress.quizScore}/${QUIZ_LENGTH} risposte corrette.` : "Hai superato la verifica con almeno 18 risposte corrette su 20."} Gli Scaffali sono sbloccati.</p>
              <button className="mission-primary" onClick={onAdvance}>Vai agli Scaffali</button>
            </>}
          </div>
        ) : stopId === "shelves" ? (
          <div className="mission-content">
            <MethodLesson />
            <h3>Esempio guidato · Calcola il totale</h3>
            <p>Lucia ha {variant.guided.qty} {variant.guided.label} da €{money(variant.guided.price)} l'una. Leggi il codice riga per riga: definisci i dati, moltiplica e stampa il risultato. Puoi modificarlo per sperimentare, poi ripristinare i dati della spesa.</p>
            <textarea className="python-editor" value={guidedCode} onChange={(event) => { setGuidedCode(event.target.value); setRuntimeError(""); setOutput(""); }} spellCheck={false} aria-label="Laboratorio guidato Python" />
            <div className="mission-actions">
              <button className="mission-primary" onClick={runGuidedLab} disabled={running}>{running ? "Avvio Python…" : "▶ Esegui e verifica codice"}</button>
              <span className="runtime-note">Python nel browser · limite 10 secondi</span>
            </div>
            {resultPanel(progress.guidedOutput)}
            {progress.guidedLabDone && !running && !runtimeError && <><div className="mission-callout">✓ Laboratorio superato. Controlla il risultato prima di proseguire.</div><button className="mission-primary" onClick={onAdvance}>Vai alla scrittura autonoma</button></>}
          </div>
        ) : stopId === "bakery" ? (
          <div className="mission-content">
            <>
              <div className="quiz-meta">PROVA PRATICA AUTONOMA · EDITOR VUOTO</div>
              <h3>Il cartellino del reparto</h3>
              <p>Il reparto deve preparare {variant.bakery.qty} {variant.bakery.label} al prezzo unitario di €{money(variant.bakery.price)}. Scrivi da zero un programma che assegni prezzo e quantità a due variabili, calcoli il totale e lo stampi. Non trovi codice già pronto: ragiona sui passaggi e costruisci la soluzione.</p>
              <textarea className="python-editor" value={autonomousCode} onChange={(event) => setAutonomousCode(event.target.value)} spellCheck={false} aria-label="Scrivi autonomamente il programma Python" placeholder="# Scrivi qui il tuo programma da zero" />
              <div className="mission-actions">
                <button className="mission-primary" onClick={runAutonomousChallenge} disabled={running}>{running ? "Verifica del programma…" : "▶ Esegui e verifica"}</button>
                <span className="runtime-note">Editor vuoto · Python nel browser · limite 10 secondi</span>
              </div>
              {resultPanel(progress.autonomousOutput)}
            </>
            {progress.autonomousCodePassed && !running && !runtimeError && <>
              <h3>Scrittura autonoma superata!</h3>
              <p>Hai scritto autonomamente il programma e il programma ha prodotto il risultato richiesto. Il Mini-Boss ti aspetta alla Cassa.</p>
              <button className="mission-primary" onClick={onAdvance}>Vai alla Cassa</button>
            </>}
          </div>
        ) : (
          <div className="mission-content">
            {!progress.autonomousCodePassed ? (
              <><h3>Step non ancora disponibile</h3><p>Prima devi superare la prova pratica autonoma in Panetteria.</p></>
            ) : !progress.bossDone ? <>
              <div className="boss-label">MINI-BOSS DEL SUPERMERCATO · IL DIRETTORE</div>
              <h3>La spesa fuori controllo</h3>
              <p>Prima di riattivare la cassa, il direttore vuole verificare un nuovo scontrino, con due prodotti: {variant.boss[0].qty} {variant.boss[0].label} da €{money(variant.boss[0].price)} ciascuna e {variant.boss[1].qty} {variant.boss[1].label} da €{money(variant.boss[1].price)} ciascuna. Scrivi da zero un programma che memorizzi prezzi e quantità, calcoli i due subtotali, sommi i risultati e stampi il totale complessivo.</p>
              <textarea className="python-editor" value={bossCode} onChange={(event) => setBossCode(event.target.value)} spellCheck={false} aria-label="Codice Python per il mini-Boss" placeholder="# Risolvi la sfida senza codice precompilato" />
              <div className="mission-actions">
                <button className="mission-primary" onClick={runBoss} disabled={running}>{running ? "Verifica della sfida…" : "▶ Esegui mini-Boss"}</button>
                <span className="runtime-note">Problema nuovo · codice autonomo · test oggettivo</span>
              </div>
              {resultPanel(progress.bossOutput)}
            </> : <>
              <div className="boss-label">MINI-BOSS SUPERATO</div>
              <h3>Missione completata!</h3>
              {resultPanel(progress.bossOutput)}
              <p>La cassa calcola di nuovo il totale corretto! Lucia può finalmente fidarsi dello scontrino. Hai integrato variabili, assegnazioni, calcoli e stampa dei risultati.</p>
              <div className="mission-reward"><strong>+100 XP</strong><span>Oggetto-conoscenza: Variabili Python</span></div>
            </>}
          </div>
        )}

        <footer className="mission-footer">
          <span>XP: {progress.xp}/100</span>
          <span>Oggetto: {progress.bossDone ? "Variabili Python" : "Da conquistare"}</span>
        </footer>
      </div>
    </section>
  );
}
