import "./lordPython.css";
import { LORD_ENCOUNTERS, lordUnlocked, type LordEncounterId } from "../game/lordPython";
import { TIER_IDS,TIER_NAMES as EXAM_TIER_NAMES,TIER_TOPICS,TIER_LENGTH,TIER_PASS,type TierExamId } from "./tierExamRules";
import { checkpointImage, checkpointWorld, destinationLabel, type Destination } from "../game/navigation";
import type { CourseNode } from "./courseRoute";
import { MISSION_SCENARIOS, missionWorld } from "./missionContract";
import { TOPIC_NAMES, type Topic } from "./conditions";
import QuizInteraction from "./QuizInteraction";
import { useEffect, useRef, useState } from "react";
import PlacementCharacter, { type PlacementReaction } from "./PlacementCharacter";
import type { ReactionOutcome } from "../game/characterReactions";
import WorldPreview from "./WorldPreview";
import CareerCard from "./CareerCard";
import type { Career } from "../game/career";
import type { CharacterId } from "../game/characters";
import { PLACEMENT_QUESTIONS, PLACEMENT_KEY, PLACEMENT_PASS, TIER_NAMES, placementResult, placementScore, readPlacement, type PlacementTier, type PlacementResult } from "./placement";

const courses = [
  { title: "Python", icon: "assets/course-logos/python.svg", description: "Programmazione, logica e automazione.", available: true },
  { title: "SQL", icon: "sql-logo.svg", description: "Interroga e organizza i database." },
  { title: "Data Analytics", icon: "data-analytics-logo.svg", description: "Trasforma i dati in informazioni." },
  { title: "Excel", icon: "assets/course-logos/excel.svg", description: "Formule, tabelle e automazione." },
  { title: "Power BI", icon: "assets/course-logos/power-bi.svg", description: "Analisi e dashboard interattive." },
  { title: "Statistica", icon: "assets/course-logos/statistics.svg", description: "Comprendi e interpreta i dati." },
  { title: "AI", icon: "assets/course-logos/ai.svg", description: "Impara a usare l’intelligenza artificiale." }
] as const;

type PlacementDraft={tier:PlacementTier;answers:number[];selected:number|null;confirmed:boolean;mediumScore:number|null;regressing:boolean};
const draftKey=(id:CharacterId)=>"code-quest:placement-draft:v1:"+id;
function placementDraft(id:CharacterId):PlacementDraft|null{
 try{
  const d=JSON.parse(localStorage.getItem(draftKey(id))??"null") as PlacementDraft|null;
  if(!d||(d.tier!=="basic"&&d.tier!=="medium")||!Array.isArray(d.answers)||d.answers.length>=10||d.answers.some(a=>!Number.isInteger(a)||a<0||a>2)||typeof d.confirmed!=="boolean"||typeof d.regressing!=="boolean")return null;
  if(d.confirmed?(!Number.isInteger(d.selected)||d.selected!<0||d.selected!>2):d.selected!==null)return null;
  if((d.tier==="basic"||d.regressing)&&(!Number.isInteger(d.mediumScore)||d.mediumScore!<0||d.mediumScore!>=PLACEMENT_PASS))return null;
  return d;
 }catch{return null;}
}
export default function CourseMenu({ onPlay, hasProgress, onRestart, onSelectCharacter, characterName, variablesComplete = false, conditionProgress, onPlayConditions, onRestartConditions, career, onPlayBoss, onPlayLord, onPlayCycles, cycleProgress, onRestartCycles, characterId = "nerd", courseNodes=[], onPlayTopic, onRestartTopic, onPlayExam, onPlayTierExam, tierExamState={}, onHome, resumePlacement=false, onPlacementChanged, checkpoint, last, onCheckpoint, onLast }: { onPlay: () => void; hasProgress: boolean; onRestart?: () => boolean; onSelectCharacter?: () => void; characterName?: string; variablesComplete?: boolean; conditionProgress?: {briefingDone:boolean;bossDone:boolean;xp:number}; onPlayConditions?:()=>void; onRestartConditions?:()=>boolean; characterId?: CharacterId; career:Career; onPlayBoss:()=>void; onPlayLord?:(id:LordEncounterId)=>void; onPlayCycles:()=>void; cycleProgress:{briefingDone:boolean;bossDone:boolean;xp:number}; onRestartCycles:()=>boolean; courseNodes?:CourseNode[]; onPlayTopic?:(topic:Topic)=>void; onRestartTopic?:(topic:Topic)=>boolean; onPlayExam?:()=>void;onPlayTierExam?:(tier:TierExamId)=>void;tierExamState?:Partial<Record<TierExamId,{unlocked:boolean;passed:boolean}>>;onHome?:()=>void;resumePlacement?:boolean;onPlacementChanged?:(kind:"placement"|"courses")=>void;checkpoint?:Destination|null;last?:Destination|null;onCheckpoint?:()=>void;onLast?:()=>void }) {
  const [resetTopic,setResetTopic]=useState<Topic|null>(null);
  const [showWorlds, setShowWorlds] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmConditionReset, setConfirmConditionReset] = useState(false);
  const [confirmCycleReset,setConfirmCycleReset]=useState(false);
  const [resetError, setResetError] = useState(false);
  const [result, setResult] = useState<PlacementResult | null>(readPlacement);
  const [initialDraft]=useState(()=>resumePlacement?placementDraft(characterId):null);
  const [testing, setTesting] = useState(resumePlacement);
  const [reaction, setReaction] = useState<PlacementReaction | null>(null);
  const reactionCounts = useRef<Record<ReactionOutcome, number>>({win: 0, loss: 0});
  const answered = useRef(initialDraft?.confirmed??false);
  const [tier, setTier] = useState<PlacementTier>(initialDraft?.tier??"medium");
  const [answers, setAnswers] = useState<number[]>(initialDraft?.answers??[]);
  const [selected, setSelected] = useState<number | null>(initialDraft?.selected??null);
  const [confirmed, setConfirmed] = useState(initialDraft?.confirmed??false);
  const [mediumScore, setMediumScore] = useState<number | null>(initialDraft?.mediumScore??null);
  const [regressing, setRegressing] = useState(initialDraft?.regressing??false);
  const [failedBasic,setFailedBasic]=useState(false);
  const questions = PLACEMENT_QUESTIONS[tier];
  const index = answers.length;
  const question = questions[index];

  useEffect(()=>{
    if(testing&&!failedBasic)try{localStorage.setItem(draftKey(characterId),JSON.stringify({tier,answers,selected,confirmed,mediumScore,regressing}));}catch{/* storage unavailable */}
  },[testing,characterId,tier,answers,selected,confirmed,mediumScore,regressing,failedBasic]);
  function start() {
    onPlacementChanged?.("placement");
    setReaction(null); reactionCounts.current = {win: 0, loss: 0}; answered.current = false;
    setTesting(true); setTier("medium"); setAnswers([]); setSelected(null); setConfirmed(false); setMediumScore(null); setRegressing(false); setFailedBasic(false);
  }
  function chooseAnswer(i: number) {
    if (confirmed || answered.current || !question) return;
    answered.current = true;
    const outcome: ReactionOutcome = i === question.correct ? "win" : "loss";
    setReaction({outcome, count: reactionCounts.current[outcome]++});
    setSelected(i); setConfirmed(true);
  }
  function next() {
    if (selected === null || !confirmed) return;
    const updated = [...answers, selected];
    setSelected(null); setConfirmed(false); setReaction(null); answered.current = false;
    if (updated.length < questions.length) { setAnswers(updated); return; }
    const score = placementScore(tier, updated);
    if (tier === "medium" && score < PLACEMENT_PASS) {
      setReaction({outcome:"loss", count:reactionCounts.current.loss++});
      setMediumScore(score); setRegressing(true); return;
    }
    const assessed = placementResult(tier === "medium" ? score : mediumScore!, tier === "basic" ? score : null);
    if (!assessed) return;
    setResult(assessed);
    if(tier==="basic"&&score<PLACEMENT_PASS){
      setReaction({outcome:"loss",count:reactionCounts.current.loss++});
      setFailedBasic(true);
    }else setTesting(false);
    onPlacementChanged?.("courses");
    try{localStorage.removeItem(draftKey(characterId));}catch{/* storage unavailable */}
    try { localStorage.setItem(PLACEMENT_KEY, JSON.stringify(assessed)); } catch { /* storage unavailable */ }
  }

  const completed=courseNodes.filter(n=>n.progress.bossDone).length;
  const nextLord=LORD_ENCOUNTERS.find(e=>!career.lordAwards.includes(e.id)&&lordUnlocked(e.id,courseNodes.map(n=>n.progress.bossDone)));
  const image=checkpointImage(checkpoint??null,import.meta.env.BASE_URL);
  const showLast=last&&last.kind!=="placement"&&JSON.stringify(last)!==JSON.stringify(checkpoint);
  if (showWorlds) return <WorldPreview stage={career.evolution} examUnlocked={career.examUnlocked} certified={career.certified} onPlayExam={onPlayExam} courseNodes={courseNodes} onPlayTopic={onPlayTopic} character={characterId} onBack={() => setShowWorlds(false)} />;

  return (
    <main className={"app-shell course-shell" + (testing ? " placement-play" : "")}>
      <header className="course-top"><img className="game-logo" src={import.meta.env.BASE_URL + "assets/branding/codequest-logo.png"} alt="CODEQUEST" />{!testing && <div className="course-actions">{onSelectCharacter&&<button className="scene-back" onClick={onSelectCharacter}>{characterName} · Cambia personaggio</button>}{onHome&&<button className="scene-back" onClick={onHome}>← Menu principale</button>}</div>}{testing && <button className="scene-back" onClick={() => setTesting(false)}>← Menu corsi</button>}</header>
      {testing ? <section className="placement-panel mission-card" aria-label="Test di livello Python">
        <header className="mission-header"><div><p className="eyebrow">PYTHON · TEST DI LIVELLO</p><h2>{TIER_NAMES[tier]}</h2></div></header>
        <div className="placement-layout">
        <PlacementCharacter key={characterId} stage={career.evolution} character={characterId} reaction={reaction} />
        <div className="mission-content placement-activity" role="region" aria-label="Domande del test" tabIndex={0}>
        {failedBasic ? <>
          <div className="quiz-status is-incorrect" role="status"><strong>TEST NON SUPERATO · {result?.basicScore}/10</strong></div>
          <p>La soglia è 9/10. Inizia dalle lezioni di base e riprova quando ti senti pronto. Il risultato è registrato.</p>
          <button className="mission-primary" onClick={()=>{setFailedBasic(false);setReaction(null);setTesting(false);}}>Torna al menu corsi</button>
        </> : regressing ? <>
          <h3>{mediumScore}/10 · Valutiamo le basi</h3>
          <p>La soglia per Modalità provvisoria è 9/10. Passiamo a 10 domande di base per individuare il punto di partenza più adatto. Non perdi alcun progresso.</p>
          <button className="mission-primary" onClick={() => { setTier("basic"); setAnswers([]); setRegressing(false); setReaction(null); }}>Continua con Spegni e riavvia</button>
        </> : <>
          <QuizInteraction question={question.question} code={question.code} options={question.options}
            correctIndex={question.correct} selectedIndex={confirmed ? selected : null} explanation={question.explanation}
            example={question.example} index={index} total={questions.length} label="DOMANDA"
            onAnswer={chooseAnswer} onNext={next} nextLabel={index === questions.length - 1 ? "Vedi risultato" : "Prossima domanda"} />
        </>}
        </div>
        </div>
      </section> : <>
        <div className="dashboard-heading"><div><p className="eyebrow">PYTHON</p><h1>Il tuo percorso</h1></div><img src={import.meta.env.BASE_URL+courses[0].icon} alt="Python"/></div>
        <div className="dashboard-grid">
          <CareerCard career={career} character={characterId} compact/>
          <section className="dashboard-current" aria-label="Punto del percorso">
            <div className="dashboard-progress"><strong>{completed} / {courseNodes.length} missioni completate</strong><progress value={completed} max={Math.max(1,courseNodes.length)} aria-label="Avanzamento Python"/></div>
            {checkpoint?<><p className="eyebrow">PUNTO IN CUI SEI ARRIVATO</p><h2>{checkpointWorld(checkpoint)??destinationLabel(checkpoint).replace("Python · ","")}</h2><p className="dashboard-stage">{destinationLabel(checkpoint)}</p>
            {image&&<img className="dashboard-world" src={image} alt={checkpointWorld(checkpoint)??""}/>}
            <button className="mission-primary dashboard-resume" onClick={onCheckpoint}>{checkpoint.kind==="mission"&&checkpoint.topic==="variables"&&!hasProgress?"Inizia senza test →":"Prosegui il percorso →"}</button></>:<><h2>{courseNodes.length&&completed===courseNodes.length?"Percorso completato":"Comincia il percorso"}</h2>{!onCheckpoint&&<button className="mission-primary dashboard-resume" onClick={onPlay}>Inizia senza test →</button>}</>}
            {showLast&&<button className="scene-back dashboard-last" onClick={onLast}>Rivedi ultima attività · {destinationLabel(last)}</button>}
          </section>
        </div>
        {nextLord&&checkpoint?.kind!=="lord-python"&&<section className="dashboard-boss"><div><p className="eyebrow">SFIDA FACOLTATIVA</p><strong>{nextLord.title}</strong><p>+{nextLord.reward} XP bonus</p></div><button className="scene-back" onClick={()=>onPlayLord?.(nextLord.id)}>Sfida Lord Python →</button></section>}
        <div className="dashboard-actions"><button className="scene-back" onClick={start}>{result?"Ripeti test di livello":"Fai il test di livello"}</button><button className="scene-back" onClick={()=>setShowWorlds(true)}>ESPLORA LE AMBIENTAZIONI</button></div>
        <details className="dashboard-details dashboard-management"><summary>Gestisci missioni e corsi</summary>
        <section className="course-grid" aria-label="Corsi">
          <article className="course-card course-active">
            <div className="course-card-heading"><img className="course-icon" src={import.meta.env.BASE_URL + courses[0].icon} alt="" /><div><h3>Python</h3><span className="course-available">Disponibile · {courseNodes.length||15} missioni</span></div></div>
            <p>Dalle variabili alla programmazione a oggetti. 20 esercizi per argomento, codice reale ed esami.</p>
            {result ? <div className="placement-summary">
              <span>Livello consigliato</span><strong>{TIER_NAMES[result.recommended]}</strong>
              <span>Medio: {result.mediumScore}/10{result.basicScore !== null ? " · Base: " + result.basicScore + "/10" : ""}</span>
              {result.recommended === "medium" ? <p>Puoi proseguire dalla missione disponibile senza perdere il risultato del test.</p> : result.basicScore !== null && result.basicScore < PLACEMENT_PASS ? <p>Ti consigliamo di iniziare dalle basi con lezioni e laboratorio guidato.</p> : <p>Inizia dalla missione disponibile per dimostrare la competenza pratica.</p>}
            </div> : <p className="placement-summary">Test facoltativo: 10 domande per prova, soglia 9/10. Puoi anche entrare direttamente nella missione base.</p>}
            <div className="course-actions">
              <button className="mission-primary" onClick={onPlay}>{hasProgress ? "Riprendi la missione" : "Apri Variabili →"}</button>
            </div>
            <section className="placement-summary lord-campaign"><h3>Lord Python · Sfide ricorrenti</h3><p>XP missioni: {career.missionXP}. Queste sfide sono facoltative: i premi bonus non accelerano lo sblocco.</p>{LORD_ENCOUNTERS.map(e=>{const won=career.lordAwards.includes(e.id),available=lordUnlocked(e.id,courseNodes.map(n=>n.progress.bossDone));return <div className="course-mission-row" key={e.id}><div><strong>{e.title} · {e.threshold} XP</strong><small>{won?"✓ Superata":available?"Disponibile":"🔒 Da sbloccare"} · +{e.reward} XP bonus</small></div>{(won||available)&&<button className="scene-back" onClick={()=>onPlayLord?.(e.id)}>{won?"Rivedi vittoria":"Sfida Lord Python"} →</button>}</div>})}</section>
            <div className="placement-summary">
              <strong>1 · Variabili {variablesComplete ? "✓ Completata" : ""}</strong>
              <p>2 · Condizioni · Centro estetico per manichini (if, elif, else) {conditionProgress?.bossDone ? "✓ Completata" : ""}</p>
              {variablesComplete ? <><div className="course-actions"><button className="mission-primary" onClick={onPlayConditions}>{conditionProgress?.bossDone?"Rivedi Condizioni":conditionProgress?.briefingDone?"Riprendi Condizioni":"Inizia Condizioni →"}</button></div><p>XP Condizioni: {conditionProgress?.xp??0}/100</p>
              {onRestartConditions && <><button className="scene-back" onClick={()=>{setConfirmConditionReset(true);setResetError(false);}}>Ricomincia Condizioni</button>{confirmConditionReset && <div className="reset-confirm"><p>Azzerare solo Condizioni e iniziare con nuove soglie? Variabili, il Boss e gli altri personaggi non vengono modificati; l’accesso a Cicli richiederà di nuovo Condizioni.</p><div className="course-actions"><button className="mission-primary" onClick={()=>{if(!onRestartConditions())setResetError(true);}}>Conferma</button><button className="scene-back" onClick={()=>setConfirmConditionReset(false)}>Annulla</button></div>{resetError && <p role="alert">Salvataggio non disponibile.</p>}</div>}</>}
              </> : <p>🔒 Completa il mini-Boss di Variabili per sbloccare Condizioni.</p>}
            </div>
            <div className="placement-summary next-world">
              <img src={import.meta.env.BASE_URL+"assets/worlds/vivaio-piante-finte/01-ingresso.webp"} alt="Vivaio di piante finte"/>
              <strong>Livello 2 · Vivaio di piante finte</strong><p>3 · Cicli for e range {cycleProgress.bossDone?"✓ Completata":""}</p>
              {career.factoryUnlocked?<><button className="mission-primary" onClick={onPlayCycles}>{cycleProgress.bossDone?"Rivedi Cicli":cycleProgress.briefingDone?"Riprendi Cicli":"Entra nel vivaio →"}</button><button className="scene-back" onClick={()=>{setConfirmCycleReset(true);setResetError(false);}}>Ricomincia Cicli</button>{confirmCycleReset&&<div className="reset-confirm"><p>Azzerare solo Cicli? I premi e gli XP delle altre missioni rimangono.</p><button className="mission-primary" onClick={()=>{if(!onRestartCycles())setResetError(true);}}>Conferma</button><button className="scene-back" onClick={()=>setConfirmCycleReset(false)}>Annulla</button>{resetError&&<p role="alert">Salvataggio non disponibile.</p>}</div>}</>:<p>🔒 Completa Variabili e Condizioni per accedere.</p>}
            </div>
            {courseNodes.length>3&&<section className="placement-summary course-extra"><h3>Prosegui il percorso Python</h3><p>{courseNodes.filter(n=>n.progress.bossDone).length}/{courseNodes.length} argomenti completati</p>
              {courseNodes.slice(3,15).map((node,i)=><div className="course-mission-row" key={node.topic}><div><strong>{i+4} · {TOPIC_NAMES[node.topic]}</strong><p>{missionWorld(MISSION_SCENARIOS[node.topic]).title}</p><small>{node.progress.bossDone?"✓ Completata":node.unlocked?"Disponibile":"🔒 Da sbloccare"} · {node.progress.xp}/100 XP</small></div>
              {node.unlocked&&<div className="course-actions"><button className="mission-primary" onClick={()=>onPlayTopic?.(node.topic)}>{node.progress.bossDone?"Rivedi":node.progress.briefingDone?"Riprendi":"Inizia"} →</button><button className="scene-back" onClick={()=>{setResetTopic(node.topic);setResetError(false);}}>Ricomincia</button></div>}
              {resetTopic===node.topic&&<div className="reset-confirm"><p>Azzerare solo questa missione con nuovi esercizi? Gli altri salvataggi restano intatti. Le missioni successive richiedono nuovamente questo prerequisito.</p><button className="mission-primary" onClick={()=>{if(!onRestartTopic?.(node.topic))setResetError(true);}}>Conferma</button><button className="scene-back" onClick={()=>setResetTopic(null)}>Annulla</button>{resetError&&<p role="alert">Salvataggio non disponibile.</p>}</div>}
              </div>)}
            </section>}
            
            <div className="placement-summary exam-entry"><strong>ESAME FONDAMENTI PYTHON {career.certified?"✓ Superato":""}</strong><p>30 domande cumulative · soglia 27/30 · prova pratica con dieci casi.</p>{career.examUnlocked?<button className="mission-primary" onClick={onPlayExam}>{career.certified?"Rivedi attestato":"Affronta l’esame finale →"}</button>:<p>🔒 Completa tutte le 15 missioni dei fondamenti.</p>}</div>
            {TIER_IDS.map(t=><section className="placement-summary course-extra" key={t}><h3>{EXAM_TIER_NAMES[t]}</h3>
             {t!=="general"&&courseNodes.filter(n=>TIER_TOPICS[t].some(k=>k===n.topic)).map(node=><div className="course-mission-row" key={node.topic}><div><strong>{TOPIC_NAMES[node.topic]}</strong><p>{missionWorld(MISSION_SCENARIOS[node.topic]).title}</p><small>{node.progress.bossDone?"✓ Completata":node.unlocked?"Disponibile":"🔒 Da sbloccare"} · {node.progress.xp}/100 XP</small></div>{node.unlocked&&<div className="course-actions"><button className="mission-primary" onClick={()=>onPlayTopic?.(node.topic)}>{node.progress.bossDone?"Rivedi":node.progress.briefingDone?"Riprendi":"Inizia"} →</button><button className="scene-back" onClick={()=>{setResetTopic(node.topic);setResetError(false);}}>Ricomincia</button></div>}{resetTopic===node.topic&&<div className="reset-confirm"><p>Ricominciare questa missione con nuovi esercizi?</p><button className="mission-primary" onClick={()=>{if(!onRestartTopic?.(node.topic))setResetError(true);}}>Conferma</button><button className="scene-back" onClick={()=>setResetTopic(null)}>Annulla</button>{resetError&&<p role="alert">Salvataggio non disponibile.</p>}</div>}</div>)}
             <div className="tier-exam-entry"><strong>Esame {EXAM_TIER_NAMES[t]} {tierExamState[t]?.passed?"✓ Superato":""}</strong><p>{TIER_LENGTH(t)} domande · soglia {TIER_PASS(t)}/{TIER_LENGTH(t)} · prova pratica</p>{tierExamState[t]?.unlocked?<button className="mission-primary" onClick={()=>onPlayTierExam?.(t)}>{tierExamState[t]?.passed?"Rivedi attestato":"Inizia esame →"}</button>:<p>🔒 Completa i prerequisiti e le missioni del livello.</p>}</div>
            </section>)}
            {career.bossUnlocked&&<section className="placement-summary"><strong>Boss finale del corso Python · Lord Python {career.trophies.includes("supermarket")?"✓ Sconfitto":""}</strong><p>Hai completato tutti gli argomenti e gli esami. Ora affronta l’ultima sfida.</p><button className="mission-primary" onClick={onPlayBoss}>{career.trophies.includes("supermarket")?"Rivedi vittoria":"Affronta il Boss finale →"}</button></section>}
            {onRestart && <div className="reset-mission"><button className="scene-back reset-button" onClick={() => {setConfirmReset(true);setResetError(false);}}>RICOMINCIA MISSIONI</button>{confirmReset && <div className="reset-confirm" role="group" aria-label="Conferma riavvio"><p>Riparti dall’ingresso con domande e problemi nuovi. Il progresso e gli XP di Variabili del personaggio attivo saranno azzerati. Condizioni, il Boss e Cicli resteranno salvati; l’accesso richiederà di nuovo i prerequisiti. Il test di livello e gli altri personaggi resteranno intatti.</p><div className="course-actions"><button className="mission-primary" onClick={() => {if (!onRestart()) setResetError(true);}}>Conferma riavvio</button><button className="scene-back" onClick={() => setConfirmReset(false)}>Annulla</button></div>{resetError && <p role="alert">Salvataggio non disponibile: riavvio non eseguito.</p>}</div>}</div>}
          </article>
          {courses.slice(1).map(course => <article key={course.title} className="course-card course-locked"><div className="course-card-heading"><img className="course-icon" src={import.meta.env.BASE_URL + course.icon} alt="" /><div><h3>{course.title}</h3><span className="course-coming">COMING SOON</span></div></div><p>{course.description}</p></article>)}
        </section>
        </details>
      </>}
    </main>
  );
}


