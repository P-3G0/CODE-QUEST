import { MISSION_SCENARIOS, missionWorld } from "./missionContract";
import { useEffect, useRef, useState } from "react";
import type { CharacterId } from "../game/characters";
import type { ReactionOutcome } from "../game/characterReactions";
import { getUnlockedRouteIndex } from "../game/supermarketProgress";
import { SUPERMARKET_ROUTE, type StopId } from "../game/SupermarketEnvironment";
import { MissionBriefing, VariablesLesson, MethodLesson } from "./VariablesLessons";
import { CyclesBriefing, CyclesLesson, CyclesMethod } from "./CyclesLessons";
import { cycleBatch, cyclesGuidedCode, cycleSumCases, cycleDefectCases, cyclesQuestions, usesLoop } from "./cycles";
import { MissionVictory } from "./CareerCard";
import { TOPIC_NAMES } from "./conditions";
import { WORLD_STEPS } from "../game/worldCatalog";
import { ConditionsBriefing, ConditionsLesson, ConditionsMethod } from "./ConditionsLessons";
import { conditionThreshold, discountThreshold, conditionGuidedCode, conditionsQuestions, stockCases, checkoutCases, conditionCaseProgram, matchesCaseOutput, type Topic } from "./conditions";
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
  topic?: Topic;
  onNextMission?: () => void;
  characterId?: CharacterId;
  characterName?: string;
  onAdvance: () => void;
  onAnswerResult?: (outcome: ReactionOutcome) => void;
  onWorkingChanged: (working: boolean) => void;
  onProgressUpdated?:()=>void;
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

export const missionStorageKey = (characterId = "nerd", topic: Topic = "variables") => {
  const key = topic==="conditions" ? "code-quest:conditions-mission:v1" : topic==="cycles" ? "code-quest:cycles-mission:v1" : STORAGE_KEY;
  return characterId === "nerd" ? key : key + ":" + characterId;
};
type MissionDraft = {run:number;guidedCode:string;autonomousCode:string;bossCode:string;quizAttempt:number;quizIndex:number;answers:number[];feedback:boolean;quizScore:number|null};
export const missionDraftKey=(characterId:string,topic:Topic)=>missionStorageKey(characterId,topic)+":draft";
export function validDraft(value:unknown,run:number):MissionDraft|null {
  if(!value || typeof value!=="object")return null;
  const d=value as Partial<MissionDraft>;
  if(d.run!==run || !Number.isInteger(d.quizAttempt) || (d.quizAttempt??-1)<0 || !Number.isInteger(d.quizIndex) || (d.quizIndex??-1)<0 || (d.quizIndex??20)>=QUIZ_LENGTH || !Array.isArray(d.answers) || d.answers.some(a=>!Number.isInteger(a)||a<0||a>3) || typeof d.feedback!=="boolean" || typeof d.guidedCode!=="string" || typeof d.autonomousCode!=="string" || typeof d.bossCode!=="string")return null;
  const final=d.quizScore!==null;
  if(final && (!Number.isInteger(d.quizScore) || (d.quizScore??-1)<0 || (d.quizScore??21)>QUIZ_LENGTH || d.quizIndex!==QUIZ_LENGTH-1 || d.feedback || d.answers.length!==QUIZ_LENGTH))return null;
  if(!final && d.answers.length!==d.quizIndex!+Number(d.feedback))return null;
  return d as MissionDraft;
}
function readDraft(characterId:string,topic:Topic,run:number):MissionDraft|null {
  try {return validDraft(JSON.parse(localStorage.getItem(missionDraftKey(characterId,topic))??"null"),run);} catch{return null;}
}
export function restartProgress(previous: Progress): Progress { return { ...DEFAULT_PROGRESS, run: safeRun(previous.run) + 1 }; }
export function resetMission(characterId = "nerd", topic: Topic = "variables"): boolean {
  try { localStorage.setItem(missionStorageKey(characterId,topic), JSON.stringify(restartProgress(readProgress(characterId,topic)))); return true; } catch { return false; }
}
export function readProgress(characterId = "nerd", topic: Topic = "variables"): Progress {
  try {
    const current = localStorage.getItem(missionStorageKey(characterId,topic));
    if (current) { const saved = JSON.parse(current) as Partial<Progress>; return { ...DEFAULT_PROGRESS, ...saved, run: safeRun(saved.run) }; }
    if (topic!=="variables") return {...DEFAULT_PROGRESS};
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

export default function VariablesMission({ stopId, topic = "variables", onNextMission, onAdvance, onAnswerResult, onUnlockRoute, onPriceUpdated, onEncounterUpdated, onWorkingChanged, onProgressUpdated, characterId = "nerd", characterName = "Il Nerd" }: Props) {
  const [progress, setProgress] = useState<Progress>(() => readProgress(characterId,topic));
  const conditional = topic==="conditions";
  const looping = topic==="cycles";
  const world = missionWorld(MISSION_SCENARIOS[topic]);
  const variant = getMissionVariant(progress.run);
  const [draft] = useState(()=>readDraft(characterId,topic,progress.run));
  const [guidedCode, setGuidedCode] = useState(() => draft?.guidedCode ?? (looping ? cyclesGuidedCode(progress.run) : conditional ? conditionGuidedCode(progress.run) : guidedProgram(variant.guided)));
  const [autonomousCode, setAutonomousCode] = useState(draft?.autonomousCode??"");
  const [bossCode, setBossCode] = useState(draft?.bossCode??"");
  const [output, setOutput] = useState("");
  const [runtimeError, setRuntimeError] = useState("");
  const [running, setRunning] = useState(false);
  const [review, setReview] = useState<"briefing" | "variables" | "method" | null>(null);
  const [quizAttempt, setQuizAttempt] = useState(draft?.quizAttempt??0);
  const questions = looping ? cyclesQuestions(progress.run,quizAttempt) : conditional ? conditionsQuestions(progress.run,quizAttempt) : questionsForRun(progress.run, quizAttempt);
  const [quizIndex, setQuizIndex] = useState(draft?.quizIndex??0);
  const [answers, setAnswers] = useState<number[]>(draft?.answers??[]);
  const answeredIndexRef = useRef(draft?.feedback?draft.quizIndex:-1);
  const [quizScore, setQuizScore] = useState<number | null>(draft?.quizScore??null);
  const [answerFeedback, setAnswerFeedback] = useState<string | null>(draft?.feedback?questions[draft.quizIndex].explanation:null);
  const [answerWasCorrect, setAnswerWasCorrect] = useState(Boolean(draft?.feedback && draft.answers[draft.quizIndex]===questions[draft.quizIndex].correctIndex));
  const workerRef = useRef<Worker | null>(null);
  const timeoutRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    try { localStorage.setItem(missionStorageKey(characterId,topic), JSON.stringify(progress)); } catch { /* storage unavailable */ }
    onProgressUpdated?.();
    onUnlockRoute(getUnlockedRouteIndex(progress));
    onPriceUpdated(progress.shelfTotal);
    onEncounterUpdated({ briefingDone: progress.briefingDone, bossDone: progress.bossDone });
  }, [progress, characterId, topic, onUnlockRoute, onPriceUpdated, onEncounterUpdated, onProgressUpdated]);

  useEffect(()=>{
    const saved:MissionDraft={run:progress.run,guidedCode,autonomousCode,bossCode,quizAttempt,quizIndex,answers,feedback:answerFeedback!==null,quizScore};
    try{localStorage.setItem(missionDraftKey(characterId,topic),JSON.stringify(saved));}catch{/* storage unavailable */}
  },[progress.run,characterId,topic,guidedCode,autonomousCode,bossCode,quizAttempt,quizIndex,answers,answerFeedback,quizScore]);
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
    if(looping){
      if(result.ok && usesLoop(guidedCode) && result.output.trim()===String(cycleBatch(progress.run))) setProgress(current=>({...current,guidedLabDone:true,guidedOutput:result.output,shelfTotal:result.output.trim(),xp:Math.max(current.xp,65)}));
      else if(result.ok)setRuntimeError("Ripristina il lotto iniziale e conta ogni pezzo con il ciclo for.");
      return;
    }
    if (conditional) {
      if (result.ok && result.output.trim()==="RIORDINA" && /\bif\s/.test(guidedCode) && /\belse\s*:/.test(guidedCode)) {
        setProgress(current=>({...current,guidedLabDone:true,guidedOutput:result.output,shelfTotal:"RIORDINA",xp:Math.max(current.xp,65)}));
      } else if(result.ok) setRuntimeError("Con i dati iniziali il programma deve stampare RIORDINA. Ripristina la scorta e controlla i due rami.");
      return;
    }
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
    if(looping){
      if(!usesLoop(autonomousCode)){setRuntimeError("Usa for, range e print per sommare i codici.");return;}
      const cases=cycleSumCases(progress.run);
      const result=await runPython(conditionCaseProgram(autonomousCode,cases));
      if(result.ok && matchesCaseOutput(result.output,cases))setProgress(current=>({...current,autonomousCodePassed:true,autonomousOutput:result.output,shelfTotal:"Somme OK",xp:Math.max(current.xp,75)}));
      else if(result.ok)setRuntimeError("Controlla la somma da 1 a lotto compreso e il caso lotto zero. Non assegnare lotto.");
      return;
    }
    if (conditional) {
      if (!/\bif\s/.test(autonomousCode) || !/\belse\s*:/.test(autonomousCode)) {setRuntimeError("Usa if ed else per gestire entrambi i casi.");setOutput("");return;}
      const cases=stockCases(progress.run);
      const result=await runPython(conditionCaseProgram(autonomousCode,cases));
      if(result.ok && matchesCaseOutput(result.output,cases)) setProgress(current=>({...current,autonomousCodePassed:true,autonomousOutput:result.output,shelfTotal:"Regole OK",xp:Math.max(current.xp,75)}));
      else if(result.ok) setRuntimeError("Almeno un caso non è corretto. Controlla la soglia, inclusa la quantità esattamente uguale. Non assegnare quantita nel codice.");
      return;
    }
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
    if(looping){
      if(!usesLoop(bossCode) || !/\bif\s/.test(bossCode) || !bossCode.includes("%")){setRuntimeError("Combina for, if, % e print.");return;}
      const cases=cycleDefectCases(progress.run);
      const result=await runPython(conditionCaseProgram(bossCode,cases));
      if(result.ok&&matchesCaseOutput(result.output,cases))setProgress(current=>({...current,bossDone:true,bossOutput:result.output,xp:100,shelfTotal:"Lotto verificato"}));
      else if(result.ok)setRuntimeError("Almeno un conteggio non corrisponde. Le posizioni iniziano da 1 e terminano a lotto, incluso.");
      return;
    }
    if (conditional) {
      if (!/\bif\s/.test(bossCode) || !/\belif\s/.test(bossCode) || !/\belse\s*:/.test(bossCode) || !/\band\b/.test(bossCode)) {setRuntimeError("Usa if, elif, else e and per combinare le tre regole.");setOutput("");return;}
      const cases=checkoutCases(progress.run);
      const result=await runPython(conditionCaseProgram(bossCode,cases));
      if(result.ok && matchesCaseOutput(result.output,cases)) setProgress(current=>({...current,bossDone:true,bossOutput:result.output,xp:100,shelfTotal:"Cassa riparata"}));
      else if(result.ok) setRuntimeError("Almeno uno dei sei casi non è corretto. Controlla prima i totali negativi, poi la soglia inclusiva e la tessera.");
      return;
    }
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
  const briefing = looping ? <CyclesBriefing characterName={characterName}/> : conditional ? <ConditionsBriefing characterName={characterName} /> : <MissionBriefing variant={variant} characterName={characterName} />;
  const lesson = looping ? <CyclesLesson/> : conditional ? <ConditionsLesson /> : <VariablesLesson />;
  const method = looping ? <CyclesMethod run={progress.run}/> : conditional ? <ConditionsMethod /> : <MethodLesson />;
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
            <h2>{looping ? WORLD_STEPS[sceneIndex].label+" · "+world.rooms[WORLD_STEPS[sceneIndex].roomIndex].name : SUPERMARKET_ROUTE[sceneIndex].objective}</h2>
          </div>
        </header>

        {canReview && <nav className="lesson-review-nav" aria-label="Consulta le lezioni">
          <button type="button" className="scene-back" disabled={running} aria-pressed={review === "briefing"} onClick={() => setReview("briefing")}>Briefing</button>
          {progress.lessonDone && <button type="button" className="scene-back" disabled={running} aria-pressed={review === "variables"} onClick={() => setReview("variables")}>Ripassa {TOPIC_NAMES[topic]}</button>}
          {progress.exercisePassed && <button type="button" className="scene-back" disabled={running} aria-pressed={review === "method"} onClick={() => setReview("method")}>Dal problema al codice</button>}
        </nav>}
        {review ? <div className="mission-content review-content">
          <div className="review-heading"><span>CONSULTAZIONE · nessun progresso modificato</span><button className="scene-back" onClick={() => setReview(null)}>← Torna alla sfida</button></div>
          {review === "briefing" ? briefing : review === "variables" ? lesson : method}
          <button className="mission-primary" onClick={() => setReview(null)}>Torna alla sfida</button>
        </div> : showLocked ? (
          <div className="mission-content">
            <h3>Scena non ancora disponibile</h3>
            <p>Completa e supera la scena precedente. Il percorso mantiene l'ordine didattico e non permette di saltare le prove.</p>
          </div>
        ) : stopId === "entrance" ? (
          <div className="mission-content">
            {briefing}
            <button className="mission-primary" onClick={progress.briefingDone ? onAdvance : completeBriefing}>{progress.briefingDone ? "Vai alla lezione" : "Ho capito, iniziamo"}</button>
          </div>
        ) : stopId === "lesson" ? (
          <div className="mission-content">
            {lesson}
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
                {quizScore >= QUIZ_PASS ? "Vai al laboratorio" : "Ripeti con 20 esercizi differenti"}
              </button>
            </> : <>
              <h3>Verifica superata!</h3>
              <p>{(quizScore ?? progress.quizScore) !== null ? `Hai ottenuto ${quizScore ?? progress.quizScore}/${QUIZ_LENGTH} risposte corrette.` : "Hai superato la verifica con almeno 18 risposte corrette su 20."} Il laboratorio è sbloccato.</p>
              <button className="mission-primary" onClick={onAdvance}>Vai al laboratorio</button>
            </>}
          </div>
        ) : stopId === "shelves" ? (
          <div className="mission-content">
            {method}
            {looping ? <><h3>Esempio guidato · Conta il lotto</h3><p>Esegui il ciclo e controlla che il contatore finale sia {cycleBatch(progress.run)}.</p></> : conditional ? <><h3>Esempio guidato · Riordino automatico</h3><p>La scorta è {conditionThreshold(progress.run)-1}, la soglia è {conditionThreshold(progress.run)}. Se la scorta è sotto soglia stampa RIORDINA, altrimenti OK. Prova a cambiare scorta, poi ripristina i dati iniziali per completare il laboratorio.</p></> : <><h3>Esempio guidato · Calcola il totale</h3>
            <p>Lucia ha {variant.guided.qty} {variant.guided.label} da €{money(variant.guided.price)} l'una. Leggi il codice riga per riga: definisci i dati, moltiplica e stampa il risultato. Puoi modificarlo per sperimentare, poi ripristinare i dati della spesa.</p></>}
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
              {looping ? <><h3>Numeri di serie</h3><p>Il sistema fornisce <code>lotto</code>, numero intero non negativo. Non assegnarlo. Somma i numeri da 1 a lotto incluso con for e stampa un solo numero. Un lotto vuoto deve dare 0. Il programma viene provato su quattro lotti.</p></> : conditional ? <><h3>Il magazzino intelligente</h3><p>Scrivi un programma che usi la variabile <code>quantita</code>, già fornita dal sistema (non assegnarla). Se è inferiore a {conditionThreshold(progress.run)}, stampa RIORDINA, altrimenti OK. Il tuo codice verrà eseguito automaticamente con quattro quantità diverse, compreso il limite esatto. Stampa un solo esito per esecuzione.</p></> : <><h3>Il cartellino del reparto</h3>
              <p>Il reparto deve preparare {variant.bakery.qty} {variant.bakery.label} al prezzo unitario di €{money(variant.bakery.price)}. Scrivi da zero un programma che assegni prezzo e quantità a due variabili, calcoli il totale e lo stampi. Non trovi codice già pronto: ragiona sui passaggi e costruisci la soluzione.</p></>}
              <textarea className="python-editor" value={autonomousCode} onChange={(event) => setAutonomousCode(event.target.value)} spellCheck={false} aria-label="Scrivi autonomamente il programma Python" placeholder="# Scrivi qui il tuo programma da zero" />
              <div className="mission-actions">
                <button className="mission-primary" onClick={runAutonomousChallenge} disabled={running}>{running ? "Verifica del programma…" : "▶ Esegui e verifica"}</button>
                <span className="runtime-note">Editor vuoto · Python nel browser · limite 10 secondi</span>
              </div>
              {resultPanel(progress.autonomousOutput)}
            </>
            {progress.autonomousCodePassed && !running && !runtimeError && <>
              <h3>Scrittura autonoma superata!</h3>
              <p>Hai scritto autonomamente il programma e il programma ha prodotto il risultato richiesto. Il Mini-Boss ti aspetta nel reparto finale.</p>
              <button className="mission-primary" onClick={onAdvance}>Vai al Mini-Boss</button>
            </>}
          </div>
        ) : (
          <div className="mission-content">
            {!progress.autonomousCodePassed ? (
              <><h3>Step non ancora disponibile</h3><p>Prima devi superare la prova pratica autonoma.</p></>
            ) : !progress.bossDone ? <>
              <div className="boss-label">MINI-BOSS · {MISSION_SCENARIOS[topic].miniBoss.name.toUpperCase()}</div>
              {looping ? <><h3>Il lotto degli occhi storti</h3><p>Il sistema fornisce <code>lotto</code> (numero di pezzi) e <code>passo</code> (intero positivo). Non assegnarli. Conta i difetti: sono le posizioni da 1 a lotto divisibili per passo. Usa for, if e %; stampa solo il conteggio. Devono riuscire tutti e sei i casi.</p></> : conditional ? <><h3>La cassa degli sconti impossibili</h3><p>Il direttore fornisce <code>totale</code> (numero) e <code>tessera</code> (booleano): non assegnare questi dati. Stampa ERRORE se il totale è negativo; SCONTO se il totale raggiunge almeno €{discountThreshold(progress.run)} e la tessera è valida; altrimenti NORMALE. Usa if, elif, else e and. Il programma viene eseguito su sei combinazioni differenti: deve superarle tutte.</p></> : <><h3>La spesa fuori controllo</h3>
              <p>Prima di riattivare la cassa, il direttore vuole verificare un nuovo scontrino, con due prodotti: {variant.boss[0].qty} {variant.boss[0].label} da €{money(variant.boss[0].price)} ciascuna e {variant.boss[1].qty} {variant.boss[1].label} da €{money(variant.boss[1].price)} ciascuna. Scrivi da zero un programma che memorizzi prezzi e quantità, calcoli i due subtotali, sommi i risultati e stampi il totale complessivo.</p></>}
              <textarea className="python-editor" value={bossCode} onChange={(event) => setBossCode(event.target.value)} spellCheck={false} aria-label="Codice Python per il mini-Boss" placeholder="# Risolvi la sfida senza codice precompilato" />
              <div className="mission-actions">
                <button className="mission-primary" onClick={runBoss} disabled={running}>{running ? "Verifica della sfida…" : "▶ Esegui mini-Boss"}</button>
                <span className="runtime-note">Problema nuovo · codice autonomo · test oggettivo</span>
              </div>
              {resultPanel(progress.bossOutput)}
            </> : <>
              <MissionVictory id={topic} characterName={characterName} character={characterId}/>
              {resultPanel(progress.bossOutput)}
              <p>{looping ? "Hai automatizzato il conteggio dei lotti e completato tutte le prove." : conditional ? "La cassa applica correttamente gli sconti in tutti i sei casi! Hai dimostrato di saper usare confronti, condizioni e operatori logici." : "La cassa calcola di nuovo il totale corretto! Lucia può finalmente fidarsi dello scontrino. Hai integrato variabili, assegnazioni, calcoli e stampa dei risultati."}</p>
              {onNextMission && <button className="mission-primary" onClick={onNextMission}>{looping ? "Torna al menu corsi" : conditional ? "Affronta il Boss finale →" : "Prossima missione: Condizioni →"}</button>}
            </>}
          </div>
        )}

        <footer className="mission-footer">
          <span>XP: {progress.xp}/100</span>
          <span>Oggetto: {progress.bossDone ? TOPIC_NAMES[topic]+" Python" : "Da conquistare"}</span>
        </footer>
      </div>
    </section>
  );
}
