import { useEffect, useRef, useState } from "react";
import {
  hasRequiredCodeStructure,
  isExpectedOutput,
  passedVariablesQuiz,
  scoreQuiz,
  VARIABLES_QUIZ,
  VARIABLES_QUIZ_VARIANT_B
} from "./missionLogic";

type StopId = "entrance" | "produce" | "shelves" | "bakery" | "manager";
type Progress = {
  briefingDone: boolean;
  lessonLabDone: boolean;
  exercisePassed: boolean;
  writingLessonDone: boolean;
  autonomousCodePassed: boolean;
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

const STORAGE_KEY = "code-quest:variables-mission:v2";
const LEGACY_STORAGE_KEY = "code-quest:variables-mission:v1";
const DEFAULT_PROGRESS: Progress = {
  briefingDone: false,
  lessonLabDone: false,
  exercisePassed: false,
  writingLessonDone: false,
  autonomousCodePassed: false,
  bossDone: false,
  xp: 0,
  shelfTotal: "—"
};

function readProgress(): Progress {
  try {
    const current = localStorage.getItem(STORAGE_KEY);
    if (current) return { ...DEFAULT_PROGRESS, ...JSON.parse(current) as Partial<Progress> };
    const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!legacy) return DEFAULT_PROGRESS;
    const old = JSON.parse(legacy) as {
      introDone?: boolean;
      lessonDone?: boolean;
      practiceDone?: boolean;
      quizPassed?: boolean;
      xp?: number;
      shelfTotal?: string;
    };
    return {
      ...DEFAULT_PROGRESS,
      briefingDone: Boolean(old.introDone),
      lessonLabDone: Boolean(old.lessonDone && old.practiceDone),
      exercisePassed: Boolean(old.quizPassed),
      // A prefilled legacy editor is not evidence of autonomous coding.
      writingLessonDone: false,
      autonomousCodePassed: false,
      // The old boss also used prefilled code; it must be demonstrated again.
      bossDone: false,
      xp: old.xp ?? 0,
      shelfTotal: old.shelfTotal ?? "—"
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function VariablesMission({ stopId, onClose, onUnlockRoute, onPriceUpdated }: Props) {
  const [progress, setProgress] = useState<Progress>(readProgress);
  const [guidedCode, setGuidedCode] = useState('prodotto = "Mela"\nprezzo = 2.50\nquantita = 2\ntotale = prezzo * quantita\nprint(totale)');
  const [autonomousCode, setAutonomousCode] = useState("");
  const [bossCode, setBossCode] = useState("");
  const [output, setOutput] = useState("");
  const [runtimeError, setRuntimeError] = useState("");
  const [running, setRunning] = useState(false);
  const [quizAttempt, setQuizAttempt] = useState(0);
  const questions = quizAttempt % 2 === 0 ? VARIABLES_QUIZ : VARIABLES_QUIZ_VARIANT_B;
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
    const unlocked = progress.autonomousCodePassed ? 4 :
      progress.writingLessonDone ? 3 : progress.exercisePassed ? 2 :
      progress.lessonLabDone ? 1 : 0;
    onUnlockRoute(unlocked);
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
      if (!result.ok) setRuntimeError(result.error);
      else setOutput(result.output);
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
      if (isExpectedOutput(result.output, "5.0")) {
        setProgress((current) => ({
          ...current, lessonLabDone: true, shelfTotal: "5.00", xp: Math.max(current.xp, 25)
        }));
        onPriceUpdated("5.00");
      } else {
        setRuntimeError("Il risultato non corrisponde al totale atteso. Controlla prezzo, quantità e moltiplicazione.");
      }
    }
  };

  const submitAnswer = () => {
    if (selectedAnswer === null) return;
    const question = questions[quizIndex];
    const updated = [...answers, selectedAnswer];
    setAnswers(updated);
    setAnswerFeedback(question.explanation);
    setAnswerWasCorrect(selectedAnswer === question.correctIndex);
    setSelectedAnswer(null);
    if (quizIndex === questions.length - 1) {
      const score = scoreQuiz(updated, questions);
      setQuizScore(score);
      if (passedVariablesQuiz(updated, questions)) {
        setProgress((current) => ({
          ...current, exercisePassed: true, xp: Math.max(current.xp, 50)
        }));
      }
    }
  };

  const continueQuiz = () => {
    setAnswerFeedback(null);
    setQuizIndex((current) => Math.min(current + 1, questions.length - 1));
  };

  const retryQuiz = () => {
    setQuizAttempt((current) => current + 1);
    setQuizIndex(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setQuizScore(null);
    setAnswerFeedback(null);
    setAnswerWasCorrect(false);
  };

  const confirmWritingLesson = () => {
    setProgress((current) => ({ ...current, writingLessonDone: true }));
  };

  const runAutonomousChallenge = async () => {
    if (!hasRequiredCodeStructure(autonomousCode, 3, ["*"])) {
      setRuntimeError("Il programma deve contenere assegnazioni per i dati e il totale, un calcolo con * e una chiamata print().");
      return;
    }
    const result = await runPython(autonomousCode);
    if (result.ok) {
      if (isExpectedOutput(result.output, "7.2")) {
        setProgress((current) => ({
          ...current, autonomousCodePassed: true, shelfTotal: "7.20", xp: Math.max(current.xp, 75)
        }));
        onPriceUpdated("7.20");
      } else {
        setRuntimeError("Il programma parte, ma il totale calcolato non è corretto. Ricontrolla i dati e il calcolo.");
      }
    }
  };

  const runBoss = async () => {
    if (!hasRequiredCodeStructure(bossCode, 5, ["*", "+"])) {
      setRuntimeError("La sfida richiede variabili per entrambi i prodotti, due moltiplicazioni, una somma e print().");
      return;
    }
    const result = await runPython(bossCode);
    if (result.ok) {
      if (isExpectedOutput(result.output, "11.0")) {
        setProgress((current) => ({ ...current, bossDone: true, xp: 100, shelfTotal: "11.00" }));
        onPriceUpdated("11.00");
      } else {
        setRuntimeError("Il totale della spesa non è corretto. Controlla i prezzi, le quantità e la somma finale.");
      }
    }
  };

  const heading = stopId === "entrance" ? "Livello 1 · Ingresso" :
    stopId === "produce" ? "Livello 2 · Ortofrutta" :
    stopId === "shelves" ? "Livello 3 · Scaffali" :
    stopId === "bakery" ? "Livello 4 · Panetteria" : "Livello 5 · Mini-Boss";
  const activeStep = stopId === "entrance" ? 1 : stopId === "produce" ? 2 :
    stopId === "shelves" ? 3 : stopId === "bakery" ? 4 : 5;
  const showLocked = (stopId === "produce" && !progress.lessonLabDone) ||
    (stopId === "shelves" && !progress.exercisePassed) ||
    (stopId === "bakery" && !progress.writingLessonDone) ||
    (stopId === "manager" && !progress.autonomousCodePassed);

  const activeQuizQuestion = questions[quizIndex];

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

        {progress.briefingDone && (
          <div className="mission-progress" aria-label="Progressione missione">
          <span className={progress.lessonLabDone ? "done" : activeStep === 1 ? "active" : ""}>1 Lezione + laboratorio</span>
          <span className={progress.exercisePassed ? "done" : activeStep === 2 ? "active" : ""}>2 Verifica</span>
          <span className={progress.writingLessonDone ? "done" : activeStep === 3 ? "active" : ""}>3 Metodo di lavoro</span>
          <span className={progress.autonomousCodePassed ? "done" : activeStep === 4 ? "active" : ""}>4 Codice autonomo</span>
          <span className={progress.bossDone ? "done" : activeStep === 5 ? "active" : ""}>5 Mini-Boss</span>
          </div>
        )}

        {showLocked ? (
          <div className="mission-content">
            <h3>Step non ancora disponibile</h3>
            <p>Completa e supera lo step precedente. Il percorso mantiene l'ordine didattico e non permette di saltare le prove.</p>
            <button className="mission-primary" onClick={onClose}>Torna al percorso</button>
          </div>
        ) : stopId === "entrance" ? (
          <div className="mission-content">
            {!progress.briefingDone ? <>
              <div className="boss-label">BRIEFING MISSIONE · FUORI DAGLI STEP</div>
              <h3>Una missione per il Nerd</h3>
              <p>Il direttore ha bisogno di aiuto: la cassa non riesce più a calcolare il totale della spesa. Per ripararla imparerai a usare le <strong>variabili Python</strong>.</p>
              <div className="mission-callout">Obiettivo: memorizzare prezzo e quantità, calcolare un totale e aiutare il supermercato a riaprire.</div>
              <button className="mission-primary" onClick={completeBriefing}>Ho capito, iniziamo</button>
            </> : !progress.lessonLabDone ? <>
              <h3>Lezione: che cos'è una variabile?</h3>
              <p>Una variabile è un nome a cui associamo un valore. È come un'etichetta applicata a una cassetta: ci permette di sapere che cosa contiene.</p>
              <pre className="lesson-code"><code>prodotto = "Mela"{"\n"}prezzo = 2.50{"\n"}quantita = 2</code></pre>
              <ul className="lesson-points">
                <li><strong>prodotto</strong> contiene un testo (stringa).</li>
                <li><strong>prezzo</strong> contiene un numero decimale (float).</li>
                <li><strong>quantita</strong> contiene un numero intero (int).</li>
              </ul>
              <p>Il simbolo <code>=</code> assegna un valore. Non è un confronto: quello si scrive con <code>==</code>.</p>
              <h3>Laboratorio guidato · La cassetta di mele</h3>
              <p>Il prezzo è €2,50 e la quantità è 2. Modifica i valori, esegui il programma e osserva il totale.</p>
              <textarea className="python-editor" value={guidedCode} onChange={(event) => setGuidedCode(event.target.value)} spellCheck={false} aria-label="Laboratorio guidato Python" />
              <div className="mission-actions">
                <button className="mission-primary" onClick={runGuidedLab} disabled={running}>{running ? "Avvio Python…" : "▶ Esegui laboratorio"}</button>
                <span className="runtime-note">Python nel browser · limite 10 secondi</span>
              </div>
              {(output || runtimeError) && <pre className={runtimeError ? "python-output error" : "python-output"}>{runtimeError || output}</pre>}
            </> : <>
              <h3>Step 1 completato!</h3>
              <p>Hai compreso le variabili e completato il laboratorio guidato. La corsia Ortofrutta è sbloccata.</p>
              <button className="mission-primary" onClick={onClose}>Vai a Ortofrutta</button>
            </>}
          </div>
        ) : stopId === "produce" ? (
          <div className="mission-content">
            {!progress.exercisePassed ? quizScore === null ? <>
              <div className="quiz-meta">ESERCIZIO {quizIndex + 1} DI 10 · TENTATIVO {quizAttempt + 1}</div>
              {answerFeedback ? <>
                <h3>{answerWasCorrect ? "Risposta corretta!" : "Rivediamo insieme"}</h3>
                <p>{answerFeedback}</p>
                <button className="mission-primary" onClick={continueQuiz}>Prossimo esercizio</button>
              </> : <>
                <h3>{activeQuizQuestion.question}</h3>
                <div className="quiz-options">
                  {activeQuizQuestion.options.map((option, index) => (
                    <button key={option} className={selectedAnswer === index ? "quiz-option selected" : "quiz-option"} onClick={() => setSelectedAnswer(index)}>
                      {String.fromCharCode(65 + index)}. {option}
                    </button>
                  ))}
                </div>
                <button className="mission-primary" onClick={submitAnswer} disabled={selectedAnswer === null}>Conferma risposta</button>
              </>}
            </> : <>
              <h3>{quizScore}/10 risposte corrette</h3>
              <p>{quizScore >= 9 ? "Verifica superata! Hai dimostrato di aver compreso la lezione e il laboratorio." : "Non hai ancora raggiunto 9/10. Ripassa i punti indicati e riprova con un set differente. Non perdi XP o progressi."}</p>
              <button className="mission-primary" onClick={quizScore >= 9 ? onClose : retryQuiz}>
                {quizScore >= 9 ? "Vai al Terminale" : "Ripeti con 10 esercizi differenti"}
              </button>
            </> : <>
              <h3>Step 2 completato!</h3>
              <p>Hai superato la verifica con almeno 9 risposte corrette su 10. Il Terminale è sbloccato.</p>
              <button className="mission-primary" onClick={onClose}>Vai al Terminale</button>
            </>}
          </div>
        ) : stopId === "shelves" ? (
          <div className="mission-content">
            {!progress.writingLessonDone ? <>
              <div className="boss-label">LEZIONE · COME SI SCRIVE UN PROGRAMMA</div>
              <h3>Dal problema al codice</h3>
              <p>Prima di scrivere, leggi con attenzione la richiesta e individua che cosa deve ottenere il programma.</p>
              <ol className="lesson-points">
                <li><strong>Capisci il problema:</strong> qual è il risultato richiesto?</li>
                <li><strong>Individua i dati:</strong> quali valori conosci già?</li>
                <li><strong>Scegli le variabili:</strong> dai un nome chiaro a ogni dato.</li>
                <li><strong>Definisci le operazioni:</strong> quali calcoli servono?</li>
                <li><strong>Scrivi ed esegui:</strong> controlla se il risultato è quello atteso.</li>
              </ol>
              <div className="mission-callout">Suggerimento: non partire scrivendo a caso. Prima traduci la richiesta in piccoli passaggi.</div>
              <button className="mission-primary" onClick={confirmWritingLesson}>Ho capito</button>
            </> : <>
              <h3>Livello 3 completato!</h3>
              <p>Hai acquisito un metodo per affrontare un problema prima di scrivere il codice. Ora puoi passare al laboratorio autonomo in Panetteria.</p>
              <button className="mission-primary" onClick={onClose}>Vai in Panetteria</button>
            </>}
          </div>
        ) : stopId === "bakery" ? (
          <div className="mission-content">
            {!progress.autonomousCodePassed ? <>
              <div className="quiz-meta">PROVA PRATICA AUTONOMA · EDITOR VUOTO</div>
              <h3>Il cartellino delle arance</h3>
              <p>Il reparto deve preparare 4 confezioni di arance. Ogni confezione costa €1,80. Scrivi da zero un programma che assegni prezzo e quantità a due variabili, calcoli il totale e lo stampi. Non trovi codice già pronto: ragiona sui passaggi e costruisci la soluzione.</p>
              <textarea className="python-editor" value={autonomousCode} onChange={(event) => setAutonomousCode(event.target.value)} spellCheck={false} aria-label="Scrivi autonomamente il programma Python" placeholder="# Scrivi qui il tuo programma da zero" />
              <div className="mission-actions">
                <button className="mission-primary" onClick={runAutonomousChallenge} disabled={running}>{running ? "Verifica del programma…" : "▶ Esegui e verifica"}</button>
                <span className="runtime-note">Editor vuoto · Python nel browser · limite 10 secondi</span>
              </div>
              {(output || runtimeError) && <pre className={runtimeError ? "python-output error" : "python-output"}>{runtimeError || output}</pre>}
            </> : <>
              <h3>Livello 4 completato!</h3>
              <p>Hai scritto autonomamente il programma e il terminale ha verificato il risultato. Il Mini-Boss ti aspetta alla Cassa.</p>
              <button className="mission-primary" onClick={onClose}>Vai alla Cassa</button>
            </>}
          </div>
        ) : (
          <div className="mission-content">
            {!progress.autonomousCodePassed ? (
              <><h3>Step non ancora disponibile</h3><p>Prima devi superare la prova pratica autonoma al Terminale.</p></>
            ) : !progress.bossDone ? <>
              <div className="boss-label">MINI-BOSS · IL DIRETTORE</div>
              <h3>La spesa fuori controllo</h3>
              <p>Il direttore ha due ordini da sistemare: 3 cassette di mele da €2,50 ciascuna e 2 cassette di pere da €1,75 ciascuna. Scrivi da zero un programma che memorizzi prezzi e quantità, calcoli i due subtotali, sommi i risultati e stampi il totale complessivo.</p>
              <textarea className="python-editor" value={bossCode} onChange={(event) => setBossCode(event.target.value)} spellCheck={false} aria-label="Codice Python per il mini-Boss" placeholder="# Risolvi la sfida senza codice precompilato" />
              <div className="mission-actions">
                <button className="mission-primary" onClick={runBoss} disabled={running}>{running ? "Verifica della sfida…" : "▶ Esegui mini-Boss"}</button>
                <span className="runtime-note">Problema nuovo · codice autonomo · test oggettivo</span>
              </div>
              {(output || runtimeError) && <pre className={runtimeError ? "python-output error" : "python-output"}>{runtimeError || output}</pre>}
            </> : <>
              <div className="boss-label">MINI-BOSS SUPERATO</div>
              <h3>Missione completata!</h3>
              <p>Hai integrato variabili, assegnazioni, calcoli e stampa dei risultati in un problema nuovo.</p>
              <div className="mission-reward"><strong>+100 XP</strong><span>Oggetto-conoscenza: Variabili Python</span></div>
              <button className="mission-primary" onClick={onClose}>Torna al supermercato</button>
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
