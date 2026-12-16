import { useMemo, useState } from "react";
import { selectQuestions, isCorrect, recordAnswer, buildAssessmentResult } from "./assessment/engine";
import { getRecent, saveRecent } from "./assessment/storage";
import type { CourseConfig, LevelScore, Question, Result } from "./assessment/types";
type Props={config:CourseConfig;onComplete:(r:Result)=>void;onSkip:()=>void;onContinue:()=>void;onBack:()=>void};
export default function AssessmentScreen({config,onComplete,onSkip,onContinue,onBack}:Props){
 const QUESTIONS_PER_LEVEL = 5;
const LEVEL_PASS_SCORE = 4;
const [phase,setPhase]=useState<"intro"|"questions"|"result">("intro");
 const [levelIndex,setLevelIndex]=useState(0),[questionIndex,setQuestionIndex]=useState(0);
 const [selected,setSelected]=useState<string|null>(null),[feedback,setFeedback]=useState<boolean|null>(null);
 const [scores,setScores]=useState<LevelScore[]>([]),[result,setResult]=useState<Result|null>(null);
 const sets=useMemo(()=>selectQuestions(config,getRecent(config.courseId)),[config]);
 const level=config.levels[levelIndex],question:Question|undefined=sets[levelIndex]?.[questionIndex];
 function start(){saveRecent(config.courseId,sets.flat().map(q=>q.id));setPhase("questions");}
 function finish(updated:LevelScore[]){
  const r=buildAssessmentResult(config,updated,levelIndex);
  setResult(r);setPhase("result");onComplete(r);
 }
 function advance(){
  if(!question||feedback===null)return;
  const updated=recordAnswer(scores,level,levelIndex,feedback);
  setScores(updated);setSelected(null);setFeedback(null);
  if(questionIndex<QUESTIONS_PER_LEVEL-1){setQuestionIndex(questionIndex+1);return;}
  if(updated[levelIndex].correct>=LEVEL_PASS_SCORE&&levelIndex<config.levels.length-1){setLevelIndex(levelIndex+1);setQuestionIndex(0);return;}
  finish(updated);
 }
 const progress=scores.reduce((n,s)=>n+s.attempted,0)+(phase==="questions"?questionIndex+1:0);
 return <main className="app-shell">
  <header className="topbar"><button className="back-button" onClick={phase==="intro"?onBack:onSkip} type="button">← {phase==="intro"?"Academy":"Esci dal test"}</button><a className="brand" href="/" onClick={e=>{e.preventDefault();onBack();}}><span className="brand-mark">CQ</span><span>CODE<span className="brand-accent">QUEST</span></span></a><span className="beta-label">SKILL CHECK · {config.title.toUpperCase()}</span></header>
  {phase==="intro"&&<section className="assessment-wrap"><p className="eyebrow">VALUTAZIONE INIZIALE · {config.title.toUpperCase()}</p><h1 className="assessment-title">Da dove <span>partiamo?</span></h1><p className="lesson-intro">Qualche domanda per capire cosa conosci già. Il percorso si adatterà alle tue competenze: non è un esame e puoi saltarlo o ripeterlo quando vuoi.</p><div className="assessment-overview"><div><strong>5</strong><span>domande per livello</span></div><div><strong>3</strong><span>livelli progressivi</span></div><div><strong>5–15</strong><span>domande totali</span></div></div><div className="concept-note"><strong>Come funziona</strong><p>Passi al livello successivo con almeno 4 risposte corrette su 5. Se il risultato è inferiore, consolidiamo quel livello prima di proseguire.</p></div><button className="primary-button" onClick={start} type="button">INIZIA LA VALUTAZIONE →</button><button className="secondary-button" onClick={onSkip} type="button">SALTA PER ORA · VAI ALLE LEZIONI</button></section>}
  {phase==="questions"&&question&&<section className="assessment-wrap"><div className="assessment-topline"><span className="eyebrow">LIVELLO {levelIndex+1} DI {config.levels.length} · {level.label.toUpperCase()}</span><span className="assessment-counter">{progress} / {config.levels.length*QUESTIONS_PER_LEVEL} max</span></div><div className="assessment-track"><span style={{width:`${progress/(config.levels.length*QUESTIONS_PER_LEVEL)*100}%`}}/></div><p className="assessment-topic">{level.description}</p><div className="assessment-question-panel"><p className="eyebrow">DOMANDA {questionIndex+1} DI {QUESTIONS_PER_LEVEL}</p><h1 className="assessment-question">{question.prompt}</h1></div><div className="answer-list">{question.options.map(o=><button key={o.id} className={selected===o.id?"answer-option answer-selected":"answer-option"} onClick={()=>setSelected(o.id)} disabled={feedback!==null} type="button"><span className="answer-radio">{selected===o.id?"●":"○"}</span>{o.label}</button>)}</div>{feedback!==null&&<div className={feedback?"feedback feedback-correct":"feedback feedback-wrong"} role="status"><strong>{feedback?"✓ Risposta corretta":"Risposta non corretta"}</strong><p>{question.explanation}</p></div>}{feedback===null?<button className="primary-button" disabled={!selected} onClick={()=>selected&&setFeedback(isCorrect(question,selected))} type="button">CONFERMA RISPOSTA →</button>:<button className="primary-button" onClick={advance} type="button">{questionIndex===2?"CONCLUDI IL LIVELLO →":"PROSSIMA DOMANDA →"}</button>}</section>}
  {phase==="result"&&result&&<section className="assessment-wrap"><p className="eyebrow">VALUTAZIONE COMPLETATA · {config.title.toUpperCase()}</p><h1 className="assessment-title">Il tuo punto <span>di partenza.</span></h1><div className="assessment-score"><strong>{result.percentage}%</strong><span>{result.correct} risposte corrette su {result.attempted}</span></div><div className="assessment-level-result"><span>LIVELLO CONSIGLIATO</span><strong>{result.recommendedLevel}</strong><p>{result.note}</p></div><div className="assessment-breakdown">{result.scores.map(s=><div key={s.levelId}><span>{s.label}</span><strong>{s.correct}/{s.attempted}</strong></div>)}</div><p className="assessment-footnote">Questa è una fotografia iniziale delle tue competenze. Puoi ripetere la valutazione; XP e livello di gioco restano separati.</p><button className="primary-button" onClick={onContinue} type="button">ENTRA NEL PERCORSO →</button></section>}
 </main>;
}
