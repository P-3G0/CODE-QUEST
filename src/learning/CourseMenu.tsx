import "./lordPython.css";
import { LORD_ENCOUNTERS, lordUnlocked, type LordEncounterId } from "../game/lordPython";
import { TIER_IDS,TIER_NAMES as EXAM_TIER_NAMES,TIER_LENGTH,TIER_PASS,type TierExamId } from "./tierExamRules";
import { checkpointImage, checkpointWorld, destinationLabel, type Destination } from "../game/navigation";
import type { CourseNode } from "./courseRoute";
import { MISSION_SCENARIOS, missionWorld } from "./missionContract";
import { TOPIC_NAMES, type Topic } from "./conditions";
import QuizInteraction from "./QuizInteraction";
import { useEffect, useRef, useState } from "react";
import PlacementCharacter, { type PlacementReaction } from "./PlacementCharacter";
import type { ReactionOutcome } from "../game/characterReactions";
import WorldPreview from "./WorldPreview";
import MissionActions from "./MissionActions";
import CareerCard from "./CareerCard";
import type { AcademyProfile } from "../game/academy";
import { COURSE_CATALOG } from "../game/courseCatalog";
import type { Career } from "../game/career";
import type { CharacterId } from "../game/characters";
import { PLACEMENT_QUESTIONS, PLACEMENT_KEY, PLACEMENT_PASS, TIER_NAMES, placementResult, placementScore, readPlacement, type PlacementTier, type PlacementResult } from "./placement";

const python=COURSE_CATALOG[0];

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
export default function CourseMenu({ onPlay, hasProgress, onSelectCharacter, characterName, career, onPlayBoss, onPlayLord, characterId = "nerd", courseNodes=[], onPlayTopic, onRestartTopic, onPracticeTopic, onPlayExam, onPlayTierExam, tierExamState={}, onHome, resumePlacement=false, onPlacementChanged, checkpoint, last, onCheckpoint, onLast, academy, onCourses }: { onPlay: () => void; hasProgress: boolean; onRestart?: () => boolean; onSelectCharacter?: () => void; characterName?: string; variablesComplete?: boolean; conditionProgress?: {briefingDone:boolean;bossDone:boolean;xp:number}; onPlayConditions?:()=>void; onRestartConditions?:()=>boolean; characterId?: CharacterId; career:Career; onPlayBoss:()=>void; onPlayLord?:(id:LordEncounterId)=>void; onPlayCycles:()=>void; cycleProgress:{briefingDone:boolean;bossDone:boolean;xp:number}; onRestartCycles:()=>boolean; courseNodes?:CourseNode[]; onPlayTopic?:(topic:Topic)=>void; onRestartTopic?:(topic:Topic)=>boolean;onPracticeTopic?:(topic:Topic)=>void; onPlayExam?:()=>void;onPlayTierExam?:(tier:TierExamId)=>void;tierExamState?:Partial<Record<TierExamId,{unlocked:boolean;passed:boolean}>>;onHome?:()=>void;resumePlacement?:boolean;onPlacementChanged?:(kind:"placement"|"courses")=>void;checkpoint?:Destination|null;last?:Destination|null;onCheckpoint?:()=>void;onLast?:()=>void;academy?:AcademyProfile;onCourses?:()=>void }) {
  const [showWorlds, setShowWorlds] = useState(false);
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
  if (showWorlds) return <WorldPreview stage={academy?.evolution??career.evolution} examUnlocked={career.examUnlocked} certified={career.certified} onPlayExam={onPlayExam} courseNodes={courseNodes} onPlayTopic={onPlayTopic} character={characterId} onBack={() => setShowWorlds(false)} />;

  return (
    <main className={"app-shell course-shell" + (testing ? " placement-play" : "")}>
      <header className="course-top"><img className="game-logo" src={import.meta.env.BASE_URL + "assets/branding/codequest-logo.png"} alt="CODEQUEST" />{!testing && <div className="course-actions">{onSelectCharacter&&<button className="scene-back" onClick={onSelectCharacter}>{characterName} · Cambia personaggio</button>}{onHome&&<button className="scene-back" onClick={onHome}>← Menu principale</button>}</div>}{testing && <button className="scene-back" onClick={() => setTesting(false)}>← Menu corsi</button>}</header>
      {testing ? <section className="placement-panel mission-card" aria-label="Test di livello Python">
        <header className="mission-header"><div><p className="eyebrow">PYTHON · TEST DI LIVELLO</p><h2>{TIER_NAMES[tier]}</h2></div></header>
        <div className="placement-layout">
        <PlacementCharacter key={characterId} stage={academy?.evolution??career.evolution} character={characterId} reaction={reaction} />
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
        <div className="dashboard-heading"><div><p className="eyebrow">PYTHON</p><h1>Il tuo percorso</h1></div><img src={import.meta.env.BASE_URL+python.icon} alt="Python"/></div>
        <div className="dashboard-grid">
          <CareerCard career={career} character={characterId} compact academy={academy}/>
          <section className="dashboard-current" aria-label="Punto del percorso">
            <div className="dashboard-progress"><strong>{completed} / {courseNodes.length} missioni completate</strong><progress value={completed} max={Math.max(1,courseNodes.length)} aria-label="Avanzamento Python"/></div>
            {checkpoint?<><p className="eyebrow">PUNTO IN CUI SEI ARRIVATO</p><h2>{checkpointWorld(checkpoint)??destinationLabel(checkpoint).replace("Python · ","")}</h2><p className="dashboard-stage">{destinationLabel(checkpoint)}</p>
            {image&&<img className="dashboard-world" src={image} alt={checkpointWorld(checkpoint)??""}/>}
            <button className="mission-primary dashboard-resume" onClick={onCheckpoint}>{checkpoint.kind==="mission"&&checkpoint.topic==="variables"&&!hasProgress?"Inizia senza test →":"Prosegui il percorso →"}</button></>:<><h2>{courseNodes.length&&completed===courseNodes.length?"Percorso completato":"Comincia il percorso"}</h2>{!onCheckpoint&&<button className="mission-primary dashboard-resume" onClick={onPlay}>Inizia senza test →</button>}</>}
            {checkpoint?.kind==="mission"&&courseNodes.some(n=>n.topic===checkpoint.topic&&n.unlocked&&!n.progress.bossDone&&n.progress.xp>0)&&<MissionActions onRestart={()=>onRestartTopic?.(checkpoint.topic)??false}/>}
            {showLast&&<button className="scene-back dashboard-last" onClick={onLast}>Rivedi ultima attività · {destinationLabel(last)}</button>}
          </section>
        </div>
        {nextLord&&checkpoint?.kind!=="lord-python"&&<section className="dashboard-boss"><div><p className="eyebrow">SFIDA FACOLTATIVA</p><strong>{nextLord.title}</strong><p>+{nextLord.reward} XP bonus</p></div><button className="scene-back" onClick={()=>onPlayLord?.(nextLord.id)}>Sfida Lord Python →</button></section>}
        <div className="dashboard-actions">{onCourses&&<button className="scene-back" onClick={onCourses}>I miei corsi</button>}<button className="scene-back" onClick={start}>{result?"Ripeti test di livello":"Fai il test di livello"}</button><button className="scene-back" onClick={()=>setShowWorlds(true)}>ESPLORA LE AMBIENTAZIONI</button></div>
        <details className="dashboard-details dashboard-management"><summary>Gestisci missioni</summary>
        <section className="course-grid" aria-label="Corsi">
          <article className="course-card course-active">
            <div className="course-card-heading"><img className="course-icon" src={import.meta.env.BASE_URL + python.icon} alt="" /><div><h3>Python</h3><span className="course-available">Disponibile · {courseNodes.length||15} missioni</span></div></div>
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
            <section className="placement-summary course-extra"><h3>Missioni Python</h3><p>{completed}/{courseNodes.length} argomenti completati</p>
              {courseNodes.map((node,i)=><div className="course-mission-row" key={node.topic}><div><strong>{i+1} · {TOPIC_NAMES[node.topic]}</strong><p>{missionWorld(MISSION_SCENARIOS[node.topic]).title}</p><small>{node.progress.bossDone?"✓ Completata":node.unlocked?"Disponibile":"🔒 Da sbloccare"} · {node.progress.xp}/100 XP</small></div>
              {node.progress.bossDone?<MissionActions onPractice={()=>onPracticeTopic?.(node.topic)}/>:node.unlocked&&<div className="course-actions"><button className="mission-primary" onClick={()=>onPlayTopic?.(node.topic)}>{node.progress.briefingDone?"Riprendi":"Inizia"} →</button><MissionActions onRestart={()=>onRestartTopic?.(node.topic)??false}/></div>}</div>)}
            </section>
            <div className="placement-summary exam-entry"><strong>ESAME FONDAMENTI PYTHON {career.certified?"✓ Superato":""}</strong><p>30 domande cumulative · soglia 27/30 · prova pratica con dieci casi.</p>{career.examUnlocked?<button className="mission-primary" onClick={onPlayExam}>{career.certified?"Rivedi attestato":"Affronta l’esame finale →"}</button>:<p>🔒 Completa tutte le 15 missioni dei fondamenti.</p>}</div>
            {TIER_IDS.map(t=><section className="placement-summary course-extra" key={t}><h3>{EXAM_TIER_NAMES[t]}</h3>
             <div className="tier-exam-entry"><strong>Esame {EXAM_TIER_NAMES[t]} {tierExamState[t]?.passed?"✓ Superato":""}</strong><p>{TIER_LENGTH(t)} domande · soglia {TIER_PASS(t)}/{TIER_LENGTH(t)} · prova pratica</p>{tierExamState[t]?.unlocked?<button className="mission-primary" onClick={()=>onPlayTierExam?.(t)}>{tierExamState[t]?.passed?"Rivedi attestato":"Inizia esame →"}</button>:<p>🔒 Completa i prerequisiti e le missioni del livello.</p>}</div>
            </section>)}
            {career.bossUnlocked&&<section className="placement-summary"><strong>Boss finale del corso Python · Lord Python {career.trophies.includes("supermarket")?"✓ Sconfitto":""}</strong><p>Hai completato tutti gli argomenti e gli esami. Ora affronta l’ultima sfida.</p><button className="mission-primary" onClick={onPlayBoss}>{career.trophies.includes("supermarket")?"Rivedi vittoria":"Affronta il Boss finale →"}</button></section>}

          </article>
        </section>
        </details>
      </>}
    </main>
  );
}


