import { useEffect, useRef, useState } from "react";
import {
  isExpectedOutput,
  passedVariablesQuiz,
  scoreQuiz,
  VARIABLES_QUIZ
} from "./missionLogic";

type StopId = "entrance" | "produce" | "price-terminal" | "manager";
type Progress = {
  introDone: boolean;
  lessonDone: boolean;
  practiceDone: boolean;
  quizPassed: boolean;
  bossDone: boolean;
  xp: number;
  shelfTotal: string;
};

type Props = {
  stopId: StopId;
  onClose: () => void;
  onUnlockRoute: (index: number) => void;
  onPriceUpdated: (value: string) => void;
};

type PythonResult = { ok: true; output: string } | { ok: false; error: string };
type PythonWorkerMessage = PythonResult | { ready: true };

const STORAGE_KEY = "code-quest:variables-mission:v1";
const DEFAULT_PROGRESS: Progress = {
  introDone: false,
  lessonDone: false,
  practiceDone: false,
  quizPassed: false,
  bossDone: false,
  xp: 0,
  shelfTotal: "—"
};

function readProgress(): Progress {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...DEFAULT_PROGRESS, ...JSON.parse(saved) as Partial<Progress> } : DEFAULT_PROGRESS;
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function VariablesMission({ stopId, onClose, onUnlockRoute, onPriceUpdated }: Props) {
  const [progress, setProgress] = useState<Progress>(readProgress);
  const [pythonCode, setPythonCode] = useState("prezzo = 2.50\nquantita = 2\ntotale = prezzo * quantita\nprint(totale)");
  const [bossCode, setBossCode] = useState("mele = 2.5\nbanane = 1.5\nquantita = 2\ntotale = (mele + banane) * quantita\nprint(totale)");
  const [output, setOutput] = useState("");
  const [runtimeError, setRuntimeError] = useState("");
  const [running, setRunning] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [answerFeedback, setAnswerFeedback] = useState<string | null>(null);
  const [answerWasCorrect, setAnswerWasCorrect] = useState(false);
  const workerRef = useRef<Worker | null>(null);
  const timeoutRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    onUnlockRoute(progress.bossDone ? 3 : progress.practiceDone ? 3 : progress.lessonDone ? 2 : progress.introDone ? 1 : 0);
    onPriceUpdated(progress.shelfTotal);
  }, [progress, onUnlockRoute, onPriceUpdated]);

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
      if (!result.ok) {
        setRuntimeError(result.error);
      } else {
        setOutput(result.output);
      }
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

  const completeIntro = () => {
    const next = { ...progress, introDone: true, xp: Math.max(progress.xp, 10) };
    setProgress(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    onUnlockRoute(1);
    onClose();
  };

  const completeLesson = () => {
    const next = { ...progress, lessonDone: true, xp: Math.max(progress.xp, 25) };
    setProgress(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    onUnlockRoute(2);
    onClose();
  };

  const runPractice = async () => {
    const result = await runPython(pythonCode);
    if (result.ok && isExpectedOutput(result.output, "5.0")) {
      setProgress((current) => ({ ...current, practiceDone: true, shelfTotal: "5.00", xp: Math.max(current.xp, 40) }));
      onPriceUpdated("5.00");
    } else if (result.ok) {
      setRuntimeError("Il programma è stato eseguito, ma il totale non è 5.0. Controlla prezzo, quantità e moltiplicazione.");
    }
  };

  const submitAnswer = () => {
    if (selectedAnswer === null) return;
    const question = VARIABLES_QUIZ[quizIndex];
    const updated = [...answers, selectedAnswer];
    setAnswers(updated);
    setAnswerFeedback(question.explanation);
    setAnswerWasCorrect(selectedAnswer === question.correctIndex);
    setSelectedAnswer(null);
    if (quizIndex === VARIABLES_QUIZ.length - 1) {
      const score = scoreQuiz(updated);
      setQuizScore(score);
      if (passedVariablesQuiz(updated)) {
        setProgress((current) => ({ ...current, quizPassed: true, xp: Math.max(current.xp, 60) }));
      }
    }
  };

  const continueQuiz = () => {
    setAnswerFeedback(null);
    setQuizIndex((current) => current + 1);
  };

  const retryQuiz = () => {
    setQuizIndex(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setQuizScore(null);
    setAnswerFeedback(null);
  };

  const runBoss = async () => {
    const result = await runPython(bossCode);
    if (result.ok && isExpectedOutput(result.output, "8.0")) {
      setProgress((current) => ({ ...current, bossDone: true, xp: 100 }));
      onPriceUpdated("8.00");
    } else if (result.ok) {
      setRuntimeError("La cassa non torna: il totale atteso è 8.0. Ricontrolla la somma e la quantità.");
    }
  };

  const heading = stopId === "entrance" ? "Briefing missione" :
    stopId === "produce" ? "Lezione: le variabili" :
    stopId === "price-terminal" ? "Laboratorio Python" : "Verifica e mini-Boss";

  const showLocked = (stopId === "produce" && !progress.introDone) ||
    (stopId === "price-terminal" && !progress.lessonDone) ||
    (stopId === "manager" && !progress.practiceDone);

  return (
    <section className="mission-overlay" aria-label={heading}>
      <div className="mission-card">
        <header className="mission-header">
          <div>
            <p className="mission-eyebrow">MONDO 01 · PYTHON · VARIABILI</p>
            <h2>{heading}</h2>
          </div>
          <button className="mission-close" type="button" onClick={onClose} aria-label="Chiudi attività">×</button>
        </header>

        <div className="mission-progress">
          <span className={progress.introDone ? "done" : "active"}>1 Briefing</span>
          <span className={progress.lessonDone ? "done" : ""}>2 Lezione</span>
          <span className={progress.practiceDone ? "done" : ""}>3 Laboratorio</span>
          <span className={progress.quizPassed ? "done" : ""}>4 Mini-test</span>
          <span className={progress.bossDone ? "done" : ""}>5 Mini-Boss</span>
        </div>

        {showLocked ? (
          <div className="mission-content">
            <h3>Tappa non ancora disponibile</h3>
            <p>Completa la tappa precedente per sbloccare questa attività. Il percorso segue l'ordine didattico.</p>
            <button className="mission-primary" onClick={onClose}>Torna al percorso</button>
          </div>
        ) : stopId === "entrance" ? (
          <div className="mission-content">
            {progress.introDone ? <>
              <h3>Briefing completato</h3>
              <p>Hai ricevuto 10 XP. La corsia Ortofrutta è sbloccata.</p>
            </> : <>
              <h3>Una missione per il Nerd</h3>
              <p>Il direttore ha bisogno di aiuto: la cassa non riesce più a calcolare il totale della spesa. Per ripararla imparerai a usare le <strong>variabili Python</strong>.</p>
              <div className="mission-callout">Obiettivo: memorizzare prezzo e quantità, calcolare un totale e aiutare il supermercato a riaprire.</div>
              <button className="mission-primary" onClick={completeIntro}>Ho capito, iniziamo</button>
            </>}
          </div>
        ) : stopId === "produce" ? (
          <div className="mission-content">
            {progress.lessonDone ? <>
              <h3>Lezione completata</h3>
              <p>Le variabili sono state registrate nel tuo inventario delle conoscenze. Hai ricevuto 25 XP.</p>
            </> : <>
              <h3>Che cos'è una variabile?</h3>
              <p>Una variabile è un nome a cui associamo un valore. È come un'etichetta applicata a una cassetta: l'etichetta ci permette di sapere che cosa contiene.</p>
              <pre className="lesson-code"><code>prodotto = "Mela"{"\n"}prezzo = 2.50{"\n"}quantita = 3</code></pre>
              <ul className="lesson-points">
                <li><strong>prodotto</strong> contiene un testo (stringa).</li>
                <li><strong>prezzo</strong> contiene un numero decimale (float).</li>
                <li><strong>quantita</strong> contiene un numero intero (int).</li>
              </ul>
              <p>Il simbolo <code>=</code> assegna un valore. Non è un confronto: quello si scrive con <code>==</code>.</p>
              <button className="mission-primary" onClick={completeLesson}>Lezione compresa · sblocca il laboratorio</button>
            </>}
          </div>
        ) : stopId === "price-terminal" ? (
          <div className="mission-content">
            {progress.practiceDone ? <>
              <h3>Terminale riparato!</h3>
              <p>Il codice ha aggiornato il totale esposto nel supermercato: <strong>€ {progress.shelfTotal}</strong>. Hai ricevuto 40 XP.</p>
            </> : <>
              <h3>Scrivi ed esegui il tuo primo programma</h3>
              <p>Imposta il prezzo a 2.50, la quantità a 2 e stampa il totale. Puoi modificare il codice: il risultato deve essere <strong>5.0</strong>.</p>
              <textarea className="python-editor" value={pythonCode} onChange={(event) => setPythonCode(event.target.value)} spellCheck={false} aria-label="Editor Python" />
              <div className="mission-actions">
                <button className="mission-primary" onClick={runPractice} disabled={running}>{running ? "Avvio Python…" : "▶ Esegui codice"}</button>
                <span className="runtime-note">Python nel browser · limite 10 secondi</span>
              </div>
              {(output || runtimeError) && <pre className={runtimeError ? "python-output error" : "python-output"}>{runtimeError || output}</pre>}
            </>}
          </div>
        ) : (
          <div className="mission-content">
            {!progress.practiceDone ? (
              <><h3>Prima ripara il terminale</h3><p>Completa l'esercizio pratico prima di affrontare il mini-test.</p></>
            ) : !progress.quizPassed ? (
              quizScore === null ? <>
                <div className="quiz-meta">DOMANDA {quizIndex + 1} DI {VARIABLES_QUIZ.length}</div>
                {answerFeedback ? <>
                  <h3>{answerWasCorrect ? "Risposta corretta!" : "Rivediamo insieme"}</h3>
                  <p>{answerFeedback}</p>
                  <button className="mission-primary" onClick={continueQuiz}>Prossima domanda</button>
                </> : <>
                  <h3>{VARIABLES_QUIZ[quizIndex].question}</h3>
                  <div className="quiz-options">
                    {VARIABLES_QUIZ[quizIndex].options.map((option, index) => (
                      <button key={option} className={selectedAnswer === index ? "quiz-option selected" : "quiz-option"} onClick={() => setSelectedAnswer(index)}>{String.fromCharCode(65 + index)}. {option}</button>
                    ))}
                  </div>
                  <button className="mission-primary" onClick={submitAnswer} disabled={selectedAnswer === null}>Conferma risposta</button>
                </>}
              </> : <>
                <h3>{quizScore}/10 risposte corrette</h3>
                <p>{quizScore >= 9 ? "Ottimo lavoro! Il mini-Boss è sbloccato." : "Non hai ancora raggiunto 9/10. Ripassa la lezione e riprova: non perdi XP."}</p>
                <button className="mission-primary" onClick={quizScore >= 9 ? onClose : retryQuiz}>{quizScore >= 9 ? "Vai al mini-Boss" : "Riprova il mini-test"}</button>
              </>) : !progress.bossDone ? <>
                <div className="boss-label">MINI-BOSS · LA CASSA IMPAZZITA</div>
                <h3>Ferma il totale fuori controllo!</h3>
                <p>La cassa deve calcolare il costo di 2 confezioni contenenti mele da €2.50 e banane da €1.50. Scrivi un programma Python che stampi <strong>8.0</strong>.</p>
                <textarea className="python-editor" value={bossCode} onChange={(event) => setBossCode(event.target.value)} spellCheck={false} aria-label="Codice Python per il mini-Boss" />
                <div className="mission-actions">
                  <button className="mission-primary" onClick={runBoss} disabled={running}>{running ? "La cassa sta calcolando…" : "▶ Ripara la cassa"}</button>
                  <span className="runtime-note">Il mini-Boss si supera con il risultato corretto.</span>
                </div>
                {(output || runtimeError) && <pre className={runtimeError ? "python-output error" : "python-output"}>{runtimeError || output}</pre>}
              </> : <>
                <div className="boss-label">MINI-BOSS SCONFITTO</div>
                <h3>Missione completata!</h3>
                <p>Hai riparato la cassa e dimostrato di saper usare le variabili Python.</p>
                <div className="mission-reward"><strong>+100 XP</strong><span>Oggetto-conoscenza: Variabili Python</span></div>
                <button className="mission-primary" onClick={onClose}>Torna al supermercato</button>
              </>}
            {runtimeError && stopId === "manager" && <pre className="python-output error">{runtimeError}</pre>}
          </div>
        )}

        <footer className="mission-footer">
          <span>XP: {progress.xp}/100</span>
          <span>Oggetto: {progress.quizPassed ? "Variabili Python" : "Non ancora acquisito"}</span>
        </footer>
      </div>
    </section>
  );
}
