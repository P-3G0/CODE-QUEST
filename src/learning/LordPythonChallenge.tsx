import "./lordPython.css";
import {Trophy} from "./CareerCard";
import {useEffect,useRef,useState} from "react";
import type {CharacterId} from "../game/characters";
import type {EvolutionStage} from "../game/evolution";
import {emptyLordDraft,lordEncounter,lordPass,readLordDraft,saveLordDraft,saveLordWin,type LordEncounterId} from "../game/lordPython";
import {lordQuestions} from "./lordPythonQuiz";
import {TOPIC_NAMES} from "./conditions";
import QuizInteraction from "./QuizInteraction";
import PlacementCharacter from "./PlacementCharacter";
import FailureReaction from "./FailureReaction";
import LordPythonArena from "./LordPythonArena";
import {lordQuizPose} from "../game/lordPythonArt";
export default function LordPythonChallenge({character,stage,id,won,onBack,onVictory}:{character:CharacterId;stage:EvolutionStage;id:LordEncounterId;won:boolean;onBack:()=>void;onVictory:()=>void}){
 const encounter=lordEncounter(id),[draft,setDraft]=useState(()=>readLordDraft(character,id)),[error,setError]=useState("");
 const answered=useRef(draft.selected!==null);
 const questions=lordQuestions(id,draft.attempt),done=draft.answers.length===questions.length,score=draft.answers.filter((a,i)=>a===questions[i].correctIndex).length;
 const passed=done&&score>=lordPass(id);
 const current=questions[draft.answers.length];
 useEffect(()=>saveLordDraft(character,id,draft),[character,id,draft]);
 function finish(){if(!saveLordWin(character,id)){setError("Premio non salvato. Riprova quando la memoria locale è disponibile.");return;}setError("");onVictory();}
 function choose(i:number){if(answered.current||done||won)return;answered.current=true;setDraft(d=>({...d,selected:i}));}
 function next(){if(draft.selected===null||done||won)return;const answers=[...draft.answers,draft.selected];answered.current=false;setDraft(d=>({...d,answers,selected:null}));if(answers.length===questions.length&&answers.filter((a,i)=>a===questions[i].correctIndex).length>=lordPass(id))finish();}
 function retry(){answered.current=false;setError("");setDraft(emptyLordDraft(draft.attempt+1));}
 return <main className="app-shell level-boss-shell">
 <header className="topbar"><div><p className="eyebrow">PYTHON · INCONTRO {id}/4 · {encounter.threshold} XP MISSIONI</p><h1>Lord Python</h1></div><button className="scene-back menu-return" onClick={onBack}>← Menu corsi</button></header>
 <LordPythonArena character={character} stage={stage} form={id} pose={lordQuizPose(won,done,passed,draft.selected,current?.correctIndex)} animationKey={draft.attempt+":"+draft.answers.length} dialogue={encounter.taunt}/>
 <section className="mission-card lord-challenge"><div className="mission-content">
 <div className="lord-transmission"><p className="eyebrow">LORD PYTHON TI SFIDA</p><h2>{encounter.title}</h2></div>
 {won?<><div className="victory-banner" role="status"><h2>SFIDA SUPERATA!</h2><PlacementCharacter character={character} stage={stage} reaction={{outcome:"win",count:id-1}}/><Trophy id={`lord-python-${id}`}/><strong className="career-xp">+{encounter.reward} XP bonus · Sigillo {id}/4</strong><p>Lord Python è sfuggito. Ti aspetta la prossima sfida.</p></div><button className="mission-primary" onClick={onBack}>Torna al corso</button></>:done?<><div className={"quiz-status "+(passed?"is-correct":"is-incorrect")} role="status"><strong>{passed?"SFIDA SUPERATA":"SFIDA NON SUPERATA"} · {score}/{questions.length}</strong></div>{!passed&&<FailureReaction character={character} stage={stage} count={draft.attempt}/>}<p>Soglia: {lordPass(id)}/{questions.length}. Nessun XP o progresso perso.</p>{passed?<button className="mission-primary" onClick={finish}>Salva la vittoria</button>:<button className="mission-primary" onClick={retry}>Riprova con nuove domande</button>}{error&&<p role="alert">{error}</p>}</>:<>
 <p>{questions.length} domande sugli argomenti completati · soglia {lordPass(id)}/{questions.length} · premio +{encounter.reward} XP.</p>
 <QuizInteraction question={current.question} code={current.code} options={current.options} correctIndex={current.correctIndex} selectedIndex={draft.selected} explanation={current.explanation} example={current.example} difficulty={current.difficulty} index={draft.answers.length} total={questions.length} label="DOMANDA" utility={<span>{TOPIC_NAMES[current.topic]}</span>} onAnswer={choose} onNext={next} nextLabel={draft.answers.length+1===questions.length?"Vedi risultato":"Prossima domanda"}/>
 </>}
 </div></section></main>;
}
