import PythonEditor from "./PythonEditor";
import CodePuzzle from "./CodePuzzle";
import { tierForCompletion,TIER_NAMES } from "./tierExamRules";
import { getModule, ALL_TOPIC_ORDER as TOPIC_ORDER, type Practice } from "./pythonModules";
import { questionsForTopic, QUIZ_BANK_VERSION } from "./questionBank";
import { ExtraBriefing, ExtraLesson, ExtraMethod, ExtraExercise } from "./ExtraMissionContent";
import QuizInteraction from "./QuizInteraction";
import PythonLessonPlayer,{normalisePythonLessonPosition,type PythonLessonPosition} from "./PythonLessonPlayer";
import CaseResults from "./CaseResults";
import { compareTests, conditionTests, practiceTests, singleTest, type TestProgram, type CaseExecution, type CaseReport } from "./codeVerification";
import { GuidedExercise, AutonomousExercise, MiniBossExercise } from "./ExerciseBriefs";
import { ExerciseError } from "./TeachingContent";
import { MISSION_SCENARIOS, missionWorld } from "./missionContract";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { CharacterId } from "../game/characters";
import type { ReactionOutcome } from "../game/characterReactions";
import { getUnlockedRouteIndex } from "../game/supermarketProgress";
import { SUPERMARKET_ROUTE, type StopId } from "../game/SupermarketEnvironment";
import { MissionBriefing, VariablesLesson, MethodLesson } from "./VariablesLessons";
import { CyclesBriefing, CyclesLesson, CyclesMethod } from "./CyclesLessons";
import { cycleBatch, cyclesGuidedCode, cycleSumCases, cycleDefectCases, usesLoop } from "./cycles";
import { MissionVictory } from "./CareerCard";
import { TOPIC_NAMES } from "./conditions";
import { WORLD_STEPS } from "../game/worldCatalog";
import { ConditionsBriefing, ConditionsLesson, ConditionsMethod } from "./ConditionsLessons";
import { conditionGuidedCode, conditionThreshold, discountThreshold, stockCases, checkoutCases, type Topic } from "./conditions";
import { getMissionVariant, productTotal, bossTotal, guidedProgram, matchesMoneyOutput, safeRun } from "./missionVariants";
import {
  hasRequiredCodeStructure,
  passedVariablesQuiz,
  scoreQuiz, QUIZ_LENGTH, QUIZ_PASS
} from "./missionLogic";

export type Progress = {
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
  inSceneDialogue?:boolean;
  practiceRun?:number;
  onPracticeProgress?:(progress:Progress)=>void;
  topic?: Topic;
  onNextMission?: () => void;
  lordInvitation?: ReactNode;
  characterId?: CharacterId;
  characterName?: string;
  onAdvance: () => void;
  onAnswerResult?: (outcome: ReactionOutcome) => void;
  onLearningApproved?:()=>void;
  onWorkingChanged: (working: boolean) => void;
  onProgressUpdated?:()=>void;
  onUnlockRoute: (index: number) => void;
  onPriceUpdated: (value: string) => void;
  onEncounterUpdated: (state: { briefingDone: boolean; bossDone: boolean }) => void;
};

type PythonResult = { ok: true; output: string; caseResults?:CaseExecution[]; allPassed?:boolean } | { ok: false; error: string };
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
  const key = topic==="variables" ? STORAGE_KEY : "code-quest:"+topic+"-mission:v1";
  return characterId === "nerd" ? key : key + ":" + characterId;
};
type MissionDraft = {run:number;lessonPosition?:PythonLessonPosition;guidedPuzzle?:number[]|null;guidedCode:string;autonomousCode:string;bossCode:string;quizAttempt:number;quizVersion?:number;quizBlocks?:number[];quizIndex:number;answers:number[];feedback:boolean;quizScore:number|null};
export const missionDraftKey=(characterId:string,topic:Topic)=>missionStorageKey(characterId,topic)+":draft";
export function validDraft(value:unknown,run:number):MissionDraft|null {
  if(!value || typeof value!=="object")return null;
  const d=value as Partial<MissionDraft>;
  if(d.run!==run || !Number.isInteger(d.quizAttempt) || (d.quizAttempt??-1)<0 || !Number.isInteger(d.quizIndex) || (d.quizIndex??-1)<0 || (d.quizIndex??20)>=QUIZ_LENGTH || !Array.isArray(d.answers) || d.answers.some(a=>!Number.isInteger(a)||a<0||a>3) || typeof d.feedback!=="boolean" || typeof d.guidedCode!=="string" || typeof d.autonomousCode!=="string" || typeof d.bossCode!=="string")return null;
  if(d.quizVersion!==undefined&&d.quizVersion!==1&&d.quizVersion!==2&&d.quizVersion!==3&&d.quizVersion!==QUIZ_BANK_VERSION)return null;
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

export default function VariablesMission({ stopId, topic = "variables", onNextMission, lordInvitation, onAdvance, onAnswerResult, onLearningApproved, onUnlockRoute, onPriceUpdated, onEncounterUpdated, onWorkingChanged, onProgressUpdated, characterId = "nerd", characterName = "Il Nerd", inSceneDialogue=false, practiceRun, onPracticeProgress }: Props) {
  const [progress, setProgress] = useState<Progress>(() => practiceRun===undefined?readProgress(characterId,topic):{...DEFAULT_PROGRESS,run:practiceRun});
  const conditional = topic==="conditions";
  const looping = topic==="cycles";
  const extra=getModule(topic);
  const practical=extra?.practices(progress.run);
  const world = missionWorld(MISSION_SCENARIOS[topic]);
  const variant = getMissionVariant(progress.run);
  const [draft] = useState(()=>practiceRun===undefined?readDraft(characterId,topic,progress.run):null);
  const [lessonPosition,setLessonPosition]=useState(()=>normalisePythonLessonPosition(topic,draft?.lessonPosition));
  const guidedSolution = practical ? practical.guided.solution : looping ? cyclesGuidedCode(progress.run) : conditional ? conditionGuidedCode(progress.run) : guidedProgram(variant.guided);
  // Preserve previously edited or validated drafts; only untouched starter code
  // is replaced by the new puzzle. null means the learner has opened the editor.
  const [guidedPuzzle, setGuidedPuzzle] = useState<number[]|null>(()=>progress.guidedLabDone?null:draft?.guidedPuzzle===null?null:Array.isArray(draft?.guidedPuzzle)?draft.guidedPuzzle:draft&&draft.guidedCode!==guidedSolution?null:[]);
  const [guidedCode, setGuidedCode] = useState(() => guidedPuzzle===null?(draft?.guidedCode??guidedSolution):"");
  const [autonomousCode, setAutonomousCode] = useState(draft?.autonomousCode??"");
  const [bossCode, setBossCode] = useState(draft?.bossCode??"");
  const [output, setOutput] = useState("");
  const [reports,setReports]=useState<CaseReport[]>([]);
  const [runtimeError, setRuntimeError] = useState("");
  const [running, setRunning] = useState(false);
  const [acknowledging,setAcknowledging]=useState(false);
  const approvalTimer=useRef<number|undefined>(undefined);
  const approvalBusy=useRef(false);
  const [review, setReview] = useState<"briefing" | "variables" | "method" | null>(null);
  const [quizAttempt, setQuizAttempt] = useState(draft?.quizAttempt??0);
  const [quizVersion,setQuizVersion]=useState(draft?.answers.length ? draft.quizVersion??1 : QUIZ_BANK_VERSION);
  const questions=questionsForTopic(topic,progress.run,quizAttempt,quizVersion);
  const [quizBlocks,setQuizBlocks]=useState<number[]>(Array.isArray(draft?.quizBlocks)?draft.quizBlocks:[]);
  const [quizIndex, setQuizIndex] = useState(draft?.quizIndex??0);
  const [answers, setAnswers] = useState<number[]>(draft?.answers??[]);
  const answeredIndexRef = useRef(draft?.feedback?draft.quizIndex:-1);
  const [quizScore, setQuizScore] = useState<number | null>(draft?.quizScore??null);
  const [answerFeedback, setAnswerFeedback] = useState<string | null>(draft?.feedback?questions[draft.quizIndex].explanation:null);
  const workerRef = useRef<Worker | null>(null);
  const timeoutRef = useRef<number | undefined>(undefined);
  const busyRef=useRef(false);

  useEffect(() => {
    if(practiceRun===undefined){try { localStorage.setItem(missionStorageKey(characterId,topic), JSON.stringify(progress)); } catch { /* storage unavailable */ }
    onProgressUpdated?.();}else onPracticeProgress?.(progress);
    onUnlockRoute(getUnlockedRouteIndex(progress));
    onPriceUpdated(progress.shelfTotal);
    onEncounterUpdated({ briefingDone: progress.briefingDone, bossDone: progress.bossDone });
  }, [progress, characterId, topic, practiceRun,onPracticeProgress,onUnlockRoute, onPriceUpdated, onEncounterUpdated, onProgressUpdated]);

  useEffect(()=>{
    if(practiceRun!==undefined)return;
    const saved:MissionDraft={run:progress.run,lessonPosition,guidedPuzzle,guidedCode,autonomousCode,bossCode,quizAttempt,quizVersion,quizBlocks,quizIndex,answers,feedback:answerFeedback!==null,quizScore};
    try{localStorage.setItem(missionDraftKey(characterId,topic),JSON.stringify(saved));}catch{/* storage unavailable */}
  },[progress.run,characterId,topic,practiceRun,lessonPosition,guidedPuzzle,guidedCode,autonomousCode,bossCode,quizAttempt,quizVersion,quizBlocks,quizIndex,answers,answerFeedback,quizScore]);
  useEffect(() => { onWorkingChanged(running || acknowledging); }, [running, acknowledging, onWorkingChanged]);
  useEffect(() => { setReview(null); setOutput(""); setRuntimeError(""); setReports([]); }, [stopId]);

  useEffect(() => () => {
    if (timeoutRef.current !== undefined) window.clearTimeout(timeoutRef.current);
    window.clearTimeout(approvalTimer.current);
    workerRef.current?.terminate();
    workerRef.current = null;
  }, []);

  const clearFeedback=()=>{setRuntimeError("");setOutput("");setReports([]);};
  const runPython = (code:string,tests?:TestProgram[]):Promise<PythonResult> => new Promise(resolve=>{
    if(busyRef.current){resolve({ok:false,error:"Una verifica è già in corso."});return;}
    busyRef.current=true;
    setRunning(true);clearFeedback();
    let worker:Worker;
    let finished=false;
    const finish=(result:PythonResult)=>{
      if(finished)return;
      finished=true;
      window.clearTimeout(timeoutRef.current);
      workerRef.current?.terminate();
      workerRef.current=null;
      busyRef.current=false;
      setRunning(false);
      if(!result.ok){setRuntimeError(result.error);resolve(result);return;}
      if(tests){
        const report=compareTests(tests,result.caseResults??[]);
        setReports(report);
        result.allPassed=report.every(c=>c.passed);
      }
      setOutput(result.output||"(nessun output)");
      resolve(result);
    };
    try{
      worker=new Worker(new URL("./python.worker.ts",import.meta.url),{type:"module"});
      workerRef.current=worker;
      worker.onmessage=(event:MessageEvent<PythonWorkerMessage>)=>{
        if(finished)return;
        if("ready" in event.data){
          window.clearTimeout(timeoutRef.current);
          timeoutRef.current=window.setTimeout(()=>finish({ok:false,error:"Il codice ha superato il limite di 10 secondi. Controlla eventuali cicli che non terminano."}),10000);
          return;
        }
        finish(event.data);
      };
      worker.onerror=event=>finish({ok:false,error:event.message||"Errore nel motore Python. Riprova."});
      timeoutRef.current=window.setTimeout(()=>finish({ok:false,error:"Il motore Python non ha completato il caricamento entro 30 secondi. Riprova."}),30000);
      worker.postMessage({code,programs:tests?.map(t=>t.code)});
    }catch(error){finish({ok:false,error:error instanceof Error?error.message:"Impossibile avviare Python. Riprova."});}
  });

  const completeBriefing = () => {
    setProgress((current) => ({ ...current, briefingDone: true, xp: Math.max(current.xp, 10) }));
  };

  const runExtra=async(code:string,exercise:Practice,phase:"guided"|"autonomous"|"boss")=>{
    const result=await runPython(code,practiceTests(code,exercise));
    if(!result.ok)return;
    if(!result.allPassed){
      setRuntimeError("Il programma non produce tutti i risultati richiesti.\n- Controlla i dati di ingresso e i casi limite.\n- Segui i passaggi della consegna.\n- Stampa soltanto il risultato richiesto.");
      return;
    }
    setProgress(current=>({...current,...(phase==="guided"?{guidedLabDone:true,guidedOutput:result.output,xp:Math.max(current.xp,65)}:phase==="autonomous"?{autonomousCodePassed:true,autonomousOutput:result.output,xp:Math.max(current.xp,75)}:{bossDone:true,bossOutput:result.output,xp:100}),shelfTotal:"Verificato"}));
  };
  const runGuidedLab = async () => {
    if(guidedPuzzle!==null||!guidedCode.trim())return;
    if(practical){await runExtra(guidedCode,practical.guided,"guided");return;}
    const expected=looping?String(cycleBatch(progress.run)):conditional?"RIORDINA":String(productTotal(variant.guided));
    const data=looping?"lotto = "+cycleBatch(progress.run):conditional?"scorta = "+(conditionThreshold(progress.run)-1)+"\nsoglia = "+conditionThreshold(progress.run):"prezzo = "+variant.guided.price+"\nquantita = "+variant.guided.qty;
    const result = await runPython(guidedCode,singleTest(guidedCode,data,expected,!looping&&!conditional));
    if(looping){
      if(result.ok && usesLoop(guidedCode) && result.output.trim()===String(cycleBatch(progress.run))) setProgress(current=>({...current,guidedLabDone:true,guidedOutput:result.output,shelfTotal:result.output.trim(),xp:Math.max(current.xp,65)}));
      else if(result.ok)setRuntimeError("Il conteggio non è quello atteso.\n- Ripristina il lotto iniziale.\n- Conta ogni pezzo con il ciclo for.");
      return;
    }
    if (conditional) {
      if (result.ok && result.output.trim()==="RIORDINA" && /\bif\s/.test(guidedCode) && /\belse\s*:/.test(guidedCode)) {
        setProgress(current=>({...current,guidedLabDone:true,guidedOutput:result.output,shelfTotal:"RIORDINA",xp:Math.max(current.xp,65)}));
      } else if(result.ok) setRuntimeError("L'esito non è quello atteso.\n- Ripristina la scorta iniziale.\n- Controlla i due rami.\n- L'output iniziale deve essere RIORDINA.");
      return;
    }
    if (result.ok) {
      if (matchesMoneyOutput(result.output, productTotal(variant.guided))) {
        setProgress((current) => ({
          ...current, guidedLabDone: true, guidedOutput: result.output, shelfTotal: productTotal(variant.guided).toFixed(2), xp: Math.max(current.xp, 65)
        }));
        onPriceUpdated(productTotal(variant.guided).toFixed(2));
      } else {
        setRuntimeError("Il totale non è corretto.\n- Verifica il prezzo unitario.\n- Verifica la quantità.\n- Controlla la moltiplicazione.");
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
    
    onAnswerResult?.(correct ? "win" : "loss");
  };

  const continueQuiz = () => {
    setQuizBlocks([]);
    // Every explanation must be read/acknowledged, including the last question.
    setAnswerFeedback(null);
    if (quizIndex === questions.length - 1) {
      const score = scoreQuiz(answers, questions);
      setQuizScore(score);
      if (passedVariablesQuiz(answers, questions)) {
        setProgress((current) => ({
          ...current, exercisePassed: true, quizScore: score, xp: Math.max(current.xp, 50)
        }));
      } else {
        // The last answer's reaction is not the final result of the whole test.
        onAnswerResult?.("loss");
      }
      return;
    }
    setQuizIndex((current) => current + 1);
  };

  const retryQuiz = () => {
    setQuizBlocks([]);
    setQuizAttempt((current) => current + 1);
    setQuizVersion(QUIZ_BANK_VERSION);
    setQuizIndex(0);
    setAnswers([]);
    answeredIndexRef.current = -1;
    setQuizScore(null);
    setAnswerFeedback(null);
    
  };

  const approveLearning=(advanceAfter=false)=>{
    if(approvalBusy.current)return;
    approvalBusy.current=true;
    setAcknowledging(true);
    onLearningApproved?.();
    const duration=window.matchMedia("(prefers-reduced-motion: reduce)").matches?250:1550;
    approvalTimer.current=window.setTimeout(()=>{
      approvalBusy.current=false;setAcknowledging(false);
      if(advanceAfter)onAdvance();
    },duration);
  };
  const confirmLesson = () => {
    setProgress((current) => ({ ...current, lessonDone: true, xp: Math.max(current.xp, 25) }));
    approveLearning();
  };

  const runAutonomousChallenge = async () => {
    if(busyRef.current)return;clearFeedback();
    if(practical){await runExtra(autonomousCode,practical.autonomous,"autonomous");return;}
    if(looping){
      if(!usesLoop(autonomousCode)){setRuntimeError("Il programma non usa tutte le istruzioni richieste.\n- Usa for e range.\n- Stampa la somma finale con print().");return;}
      const cases=cycleSumCases(progress.run);
      const result=await runPython(autonomousCode,conditionTests(autonomousCode,cases,conditional?{soglia:conditionThreshold(progress.run)}:{}));
      if(result.ok && result.allPassed)setProgress(current=>({...current,autonomousCodePassed:true,autonomousOutput:result.output,shelfTotal:"Somme OK",xp:Math.max(current.xp,75)}));
      else if(result.ok)setRuntimeError("Almeno una somma non è corretta.\n- Parti da 1 e includi lotto.\n- Verifica che il lotto vuoto produca 0.\n- Non assegnare lotto nel codice.");
      return;
    }
    if (conditional) {
      if (!/\bif\s/.test(autonomousCode) || !/\belse\s*:/.test(autonomousCode)) {setRuntimeError("Mancano le due alternative.\n- Usa if per verificare la condizione.\n- Usa else per il caso alternativo.");setOutput("");return;}
      const cases=stockCases(progress.run);
      const result=await runPython(autonomousCode,conditionTests(autonomousCode,cases,conditional?{soglia:conditionThreshold(progress.run)}:{}));
      if(result.ok && result.allPassed) setProgress(current=>({...current,autonomousCodePassed:true,autonomousOutput:result.output,shelfTotal:"Regole OK",xp:Math.max(current.xp,75)}));
      else if(result.ok) setRuntimeError("Almeno un caso non è corretto.\n- Il valore di quantita cambia a ogni test. Confronta quantita con la soglia, non la soglia con sé stessa.\n- Prova il caso esattamente uguale.\n- Non assegnare quantita nel codice.");
      return;
    }
    if (!hasRequiredCodeStructure(autonomousCode, 3, ["*"])) {
      setOutput("");
      setRuntimeError("Mancano elementi richiesti nel programma.\n- Assegna i dati e il totale a variabili.\n- Usa * per il calcolo.\n- Stampa con print().");
      return;
    }
    const result = await runPython(autonomousCode,singleTest(autonomousCode,"prezzo = "+variant.bakery.price+"\nquantita = "+variant.bakery.qty,String(productTotal(variant.bakery)),true));
    if (result.ok) {
      if (matchesMoneyOutput(result.output, productTotal(variant.bakery))) {
        setProgress((current) => ({
          ...current, autonomousCodePassed: true, autonomousOutput: result.output, shelfTotal: productTotal(variant.bakery).toFixed(2), xp: Math.max(current.xp, 75)
        }));
        onPriceUpdated(productTotal(variant.bakery).toFixed(2));
      } else {
        setRuntimeError("Il programma viene eseguito, ma il totale non è corretto.\n- Ricontrolla prezzo e quantità.\n- Verifica la moltiplicazione.\n- Stampa solo il numero finale.");
      }
    }
  };

  const runBoss = async () => {
    if(busyRef.current)return;clearFeedback();
    if(practical){await runExtra(bossCode,practical.boss,"boss");return;}
    if(looping){
      if(!usesLoop(bossCode) || !/\bif\s/.test(bossCode) || !bossCode.includes("%")){setRuntimeError("Mancano alcune istruzioni richieste.\n- Usa for con range.\n- Usa if e % per riconoscere i multipli.\n- Stampa il conteggio con print().");return;}
      const cases=cycleDefectCases(progress.run);
      const result=await runPython(bossCode,conditionTests(bossCode,cases,conditional?{soglia:discountThreshold(progress.run)}:{}));
      if(result.ok&&result.allPassed)setProgress(current=>({...current,bossDone:true,bossOutput:result.output,xp:100,shelfTotal:"Lotto verificato"}));
      else if(result.ok)setRuntimeError("Almeno un conteggio non corrisponde.\n- Inizia dalla posizione 1.\n- Includi l'ultimo pezzo.\n- Conta solo i multipli di passo.");
      return;
    }
    if (conditional) {
      if (!/\bif\s/.test(bossCode) || !/\belif\s/.test(bossCode) || !/\belse\s*:/.test(bossCode) || !/\band\b/.test(bossCode)) {setRuntimeError("Mancano le istruzioni richieste.\n- Usa if, elif ed else per i tre casi.\n- Usa and per combinare soglia e tessera.");setOutput("");return;}
      const cases=checkoutCases(progress.run);
      const result=await runPython(bossCode,conditionTests(bossCode,cases,conditional?{soglia:discountThreshold(progress.run)}:{}));
      if(result.ok && result.allPassed) setProgress(current=>({...current,bossDone:true,bossOutput:result.output,xp:100,shelfTotal:"Spedizioni verificate"}));
      else if(result.ok) setRuntimeError("Almeno uno dei sei casi non è corretto.\n- Controlla prima i totali negativi.\n- Verifica che la soglia sia inclusiva.\n- Controlla anche la tessera.");
      return;
    }
    if (!hasRequiredCodeStructure(bossCode, 5, ["*", "+"])) {
      setOutput("");
      setRuntimeError("Mancano gli elementi richiesti.\n- Definisci le variabili per entrambi i prodotti.\n- Calcola i due subtotali.\n- Sommali e stampa con print().");
      return;
    }
    const result = await runPython(bossCode,singleTest(bossCode,variant.boss.map((p,i)=>"prezzo"+(i+1)+" = "+p.price+"\nquantita"+(i+1)+" = "+p.qty).join("\n"),String(bossTotal(variant)),true));
    if (result.ok) {
      if (matchesMoneyOutput(result.output, bossTotal(variant))) {
        setProgress((current) => ({ ...current, bossDone: true, bossOutput: result.output, xp: 100, shelfTotal: bossTotal(variant).toFixed(2) }));
        onPriceUpdated(bossTotal(variant).toFixed(2));
      } else {
        setRuntimeError("Il totale della spesa non è corretto.\n- Verifica i prezzi e le quantità.\n- Controlla i subtotali.\n- Verifica la somma finale.");
      }
    }
  };

  const sceneIndex = SUPERMARKET_ROUTE.findIndex((stop) => stop.id === stopId);
  const activeStep = sceneIndex;
  const heading = `Step ${activeStep} · ${SUPERMARKET_ROUTE[sceneIndex].label}`;
  const showLocked = sceneIndex > getUnlockedRouteIndex(progress);

  const activeQuizQuestion = questions[quizIndex];
  const briefing = extra ? <ExtraBriefing module={extra} characterName={characterName}/> : looping ? <CyclesBriefing characterName={characterName}/> : conditional ? <ConditionsBriefing characterName={characterName} /> : <MissionBriefing variant={variant} characterName={characterName} />;
  const lessonTheory = extra ? <ExtraLesson module={extra}/> : looping ? <CyclesLesson/> : conditional ? <ConditionsLesson /> : <VariablesLesson />;
  const lesson = <><PythonLessonPlayer key={topic+(review==="variables"?":review":":live")} topic={topic} compact={review==="variables"} position={review==="variables"?undefined:lessonPosition} onPosition={review==="variables"?undefined:setLessonPosition}/><details className="python-lesson-reference" open={review==="variables"||undefined}><summary>Concetti e spiegazione completa</summary>{lessonTheory}</details></>;
  const method = practical ? <ExtraMethod practice={practical.guided}/> : looping ? <CyclesMethod/> : conditional ? <ConditionsMethod /> : <MethodLesson />;
  const canReview = progress.briefingDone;
  const activeQuiz = stopId === "produce" && !review && !showLocked && !progress.exercisePassed && quizScore === null;
  const missionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const panel = missionRef.current?.closest(".scene-activity");
    if(panel) panel.scrollTop = 0;
  }, [stopId, review]);
  const resultRef=useRef<HTMLDivElement>(null);
  const lastPassed=useRef({guided:progress.guidedLabDone,autonomous:progress.autonomousCodePassed,boss:progress.bossDone});
  useEffect(()=>{
    const before=lastPassed.current;
    lastPassed.current={guided:progress.guidedLabDone,autonomous:progress.autonomousCodePassed,boss:progress.bossDone};
    if((!before.guided&&progress.guidedLabDone)||(!before.autonomous&&progress.autonomousCodePassed)||(!before.boss&&progress.bossDone))onAnswerResult?.("win");
  },[progress.guidedLabDone,progress.autonomousCodePassed,progress.bossDone,onAnswerResult]);
  useEffect(()=>{
    if(running||progress.bossDone||(!output&&!runtimeError))return;
    if(runtimeError)onAnswerResult?.("loss");
    resultRef.current?.scrollIntoView({block:"start",behavior:"auto"});
  },[running,output,runtimeError,progress.bossDone,onAnswerResult]);
  const resultPanel = (saved: string) => <div ref={resultRef} className="code-result">
    {!running && (output || (!runtimeError && saved)) && <div role="status"><h3>Risultato del codice</h3><pre className="python-output">{output || saved}</pre></div>}
    {runtimeError && <><ExerciseError message={runtimeError}/><button type="button" className="scene-back" disabled={running} onClick={()=>missionRef.current?.querySelector<HTMLTextAreaElement>(".python-editor")?.focus()}>Torna a modificare il codice</button><button type="button" className="mission-primary" disabled={running} onClick={stopId==="shelves"?runGuidedLab:stopId==="bakery"?runAutonomousChallenge:runBoss}>Riprova il codice</button></>}
    {!running&&<CaseResults reports={reports}/>}
  </div>;

  return (
    <section ref={missionRef} className="mission-overlay" aria-label={heading}>
      <div className={"mission-card" + (activeQuiz ? " mission-quiz-card" : "")}>
        {!activeQuiz && <header className="mission-header">
          <div>
            <h2>{topic!=="variables" ? WORLD_STEPS[sceneIndex].label+" · "+world.rooms[WORLD_STEPS[sceneIndex].roomIndex].name+(stopId==="produce"?" · 20 esercizi":"") : SUPERMARKET_ROUTE[sceneIndex].objective}</h2>
          </div>
        </header>}

        {stopId !== "lesson" && canReview && !activeQuiz && !review && <nav className="lesson-review-nav" aria-label="Consulta le lezioni">
          <button type="button" className="scene-back" disabled={running} aria-pressed={review === "briefing"} onClick={() => setReview("briefing")}>Briefing</button>
          {progress.lessonDone && <button type="button" className="scene-back" disabled={running} aria-label={"Ripassa "+TOPIC_NAMES[topic]} aria-pressed={review === "variables"} onClick={() => setReview("variables")}><span className="review-label-full">Ripassa {TOPIC_NAMES[topic]}</span><span className="review-label-short" aria-hidden="true">Ripassa</span></button>}
          {progress.exercisePassed && <button type="button" className="scene-back" disabled={running} aria-label="Dal problema al codice" aria-pressed={review === "method"} onClick={() => setReview("method")}><span className="review-label-full">Dal problema al codice</span><span className="review-label-short" aria-hidden="true">Metodo</span></button>}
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
            {inSceneDialogue?<><div className="boss-label">BRIEFING · {topic==="variables"?"INGRESSO":world.title.toUpperCase()}</div><h3>{MISSION_SCENARIOS[topic].title}</h3><div className="mission-callout"><strong>Missione:</strong> {MISSION_SCENARIOS[topic].objective}</div></>:briefing}
            <button className="mission-primary" onClick={progress.briefingDone ? onAdvance : completeBriefing}>{progress.briefingDone ? "Vai alla lezione" : "Ho capito, iniziamo"}</button>
          </div>
        ) : stopId === "lesson" ? (
          <div className="mission-content">
            <header className="study-heading"><span className="study-kicker">PYTHON · MODALITÀ STUDIO</span><h2>{TOPIC_NAMES[topic]}</h2></header>
            {lesson}
            <p className="study-note">Se conosci già l’argomento, puoi passare direttamente alla verifica da 20 esercizi.</p>
            <button className="mission-primary" disabled={acknowledging} onClick={progress.lessonDone ? onAdvance : confirmLesson}>{acknowledging ? "✓ Lezione imparata!" : progress.lessonDone ? "Vai alla verifica" : "Ho imparato la lezione"}</button>
          </div>
        ) : stopId === "produce" ? (
          <div className="mission-content">
            {!progress.exercisePassed ? quizScore === null ? <>
              <QuizInteraction puzzle={activeQuizQuestion.puzzle} puzzleSelection={quizBlocks} onPuzzleChange={setQuizBlocks} question={activeQuizQuestion.question} code={activeQuizQuestion.code} kind={activeQuizQuestion.kind} solutionCode={activeQuizQuestion.solutionCode} options={activeQuizQuestion.options}
                correctIndex={activeQuizQuestion.correctIndex} selectedIndex={answerFeedback !== null ? answers[quizIndex] ?? null : null}
                explanation={activeQuizQuestion.explanation} example={activeQuizQuestion.example}
                index={quizIndex} total={questions.length} label="ESERCIZIO" difficulty={activeQuizQuestion.difficulty} attempt={quizAttempt + 1}
                utility={canReview && <details className="quiz-review-menu">
                  <summary>Ripassa</summary>
                  <nav aria-label="Consulta le lezioni">
                    <button type="button" className="scene-back" disabled={running} onClick={() => setReview("briefing")}>Briefing</button>
                    {progress.lessonDone && <button type="button" className="scene-back" disabled={running} onClick={() => setReview("variables")}>Ripassa {TOPIC_NAMES[topic]}</button>}
                  </nav>
                </details>}
                onAnswer={submitAnswer} onNext={continueQuiz} nextLabel={quizIndex === questions.length - 1 ? "Vedi risultato" : "Prossimo esercizio"} />
              {quizVersion!==QUIZ_BANK_VERSION&&<div className="placement-summary quiz-bank-notice"><strong>Nuovi esercizi disponibili</strong><p>Puoi completare la verifica già iniziata oppure ricominciare solo questa verifica, senza perdere le missioni completate.</p><button type="button" className="scene-back" onClick={retryQuiz}>Ricomincia solo la verifica</button></div>}
            </> : <>
              <div className="quiz-status is-incorrect" role="status"><strong>VERIFICA NON SUPERATA · {quizScore}/{QUIZ_LENGTH}</strong></div>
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
            {practical?<ExtraExercise exercise={practical.guided} guided/>:<GuidedExercise topic={topic} run={progress.run} variant={variant}/>} 
            {guidedPuzzle!==null&&!progress.guidedLabDone?<CodePuzzle solution={guidedSolution} language="python" seed={progress.run} selected={guidedPuzzle} onChange={setGuidedPuzzle} onComplete={code=>{setGuidedCode(code);setGuidedPuzzle(null);clearFeedback();}}/>:<>
            <h3>2 · Modifica ed esegui il codice</h3>
            {!progress.guidedLabDone&&<button type="button" className="scene-back" disabled={running} onClick={()=>{setGuidedPuzzle([]);setGuidedCode("");clearFeedback();}}>Ricomponi i blocchi</button>}
            <PythonEditor value={guidedCode} onChange={(text) => { setGuidedCode(text); clearFeedback(); }} disabled={running} label="Laboratorio guidato Python"/>
            <div className="mission-actions">
              <button className="mission-primary" onClick={runGuidedLab} disabled={running||!guidedCode.trim()}>{running ? "Avvio Python…" : "▶ Esegui e verifica codice"}</button>
              <span className="runtime-note">Python nel browser · limite 10 secondi</span>
            </div>
            </>}
            {resultPanel(progress.guidedOutput)}
            {progress.guidedLabDone && !running && !runtimeError && <><div className="mission-callout">✓ Laboratorio superato. Controlla il risultato prima di proseguire.</div><button className="mission-primary" disabled={acknowledging} onClick={()=>approveLearning(true)}>{acknowledging?"✓ Codice imparato!":"Ho imparato il codice →"}</button></>}
          </div>
        ) : stopId === "bakery" ? (
          <div className="mission-content">
            <>
              <div className="quiz-meta">PROVA PRATICA AUTONOMA · EDITOR VUOTO</div>
              {practical?<ExtraExercise exercise={practical.autonomous}/>:<AutonomousExercise topic={topic} run={progress.run} variant={variant}/>} 
              <PythonEditor value={autonomousCode} onChange={(text) => {setAutonomousCode(text);clearFeedback();}} disabled={running} label="Scrivi autonomamente il programma Python" placeholder="# Scrivi qui il tuo programma da zero"/>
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
              {!inSceneDialogue&&MISSION_SCENARIOS[topic].miniBoss.taunt && <p className="boss-taunt">«{MISSION_SCENARIOS[topic].miniBoss.taunt}»</p>}
              {practical?<ExtraExercise exercise={practical.boss}/>:<MiniBossExercise topic={topic} run={progress.run} variant={variant}/>} 
              <PythonEditor value={bossCode} onChange={(text) => {setBossCode(text);clearFeedback();}} disabled={running} label="Codice Python per il mini-Boss" placeholder="# Risolvi la sfida senza codice precompilato"/>
              <div className="mission-actions">
                <button className="mission-primary" onClick={runBoss} disabled={running}>{running ? "Verifica della sfida…" : "▶ Esegui mini-Boss"}</button>
                <span className="runtime-note">Problema nuovo · codice autonomo · test oggettivo</span>
              </div>
              {resultPanel(progress.bossOutput)}
            </> : <>
              <MissionVictory id={topic} characterName={characterName} character={characterId} practice={practiceRun!==undefined}>
                {lordInvitation}
                {onNextMission && <button className="mission-primary reward-next" onClick={onNextMission}>{practiceRun!==undefined?"Torna al percorso":conditional ? "Prossima missione: Cicli →" : topic==="project" ? "Affronta l’esame finale →" : tierForCompletion(topic) ? "Esame "+TIER_NAMES[tierForCompletion(topic)!]+" →" : "Prossima missione: "+TOPIC_NAMES[TOPIC_ORDER[TOPIC_ORDER.indexOf(topic)+1]]+" →"}</button>}
              </MissionVictory>
              {resultPanel(progress.bossOutput)}
              <p>{extra ? "Missione completata! "+extra.reward.description+". Hai superato tutti i casi del mini-Boss." : looping ? "Hai automatizzato il conteggio dei lotti e completato tutte le prove." : conditional ? "Il magazzino applica correttamente gli sconti in tutti i sei casi! Hai dimostrato di saper usare confronti, condizioni e operatori logici." : "La cassa calcola di nuovo il totale corretto! Lucia può finalmente fidarsi dello scontrino. Hai integrato variabili, assegnazioni, calcoli e stampa dei risultati."}</p>
            </>}
          </div>
        )}


      </div>
    </section>
  );
}




