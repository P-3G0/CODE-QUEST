import { useEffect, useRef, type ReactNode } from "react";
import { ExplanationText, QuestionText } from "./TeachingContent";
import CodePuzzle from "./CodePuzzle";
import {SqlCode,SqlTokens} from "./SqlCode";
import {formatSql} from "./sqlFormat";
import { matchesQuizPuzzle,type QuizPuzzle } from "./quizPuzzles";
import { assembledCode,puzzleBlocks } from "./codePuzzleLogic";
import type { QuizExample } from "./missionLogic";

type Props = {
  language?:"sql"|"python"; feedbackExtra?:ReactNode; secondaryAction?:ReactNode;
  puzzle?: QuizPuzzle; puzzleSelection?: number[]; onPuzzleChange?: (ids:number[])=>void;
  question: string; code?: string; solutionCode?:string; kind?:"concept"|"read"|"choose"|"complete"|"debug"|"puzzle"; options: readonly string[];
  correctIndex: number; selectedIndex: number | null;
  explanation: string; example?: QuizExample;
  index: number; total: number; label: "ESERCIZIO" | "DOMANDA";
  difficulty?: string; attempt?: number; utility?: ReactNode;
  onAnswer: (index: number) => void; onNext: () => void; nextLabel: string;
};

export default function QuizInteraction({ language,feedbackExtra,secondaryAction,puzzle,puzzleSelection=[],onPuzzleChange,question, code, solutionCode, kind, options, correctIndex, selectedIndex, explanation, example, index, total, label, difficulty, attempt, utility, onAnswer, onNext, nextLabel }: Props) {
  const kindLabel=kind?({concept:"CONCETTO",read:"LETTURA",choose:"SCELTA",complete:"COMPLETA",debug:"CORREGGI",puzzle:"RICOMPONI"} as const)[kind]:null;
  const renderAnswer=(value:string)=>language==="sql"&&/^(SELECT|WITH)\b/i.test(value)&&/\bFROM\b/i.test(value)?<code className="sql-option-code"><SqlTokens text={formatSql(value)}/></code>:kind==="complete"||kind==="debug"?<code>{value}</code>:value;
  const answered = selectedIndex !== null;
  const correct = selectedIndex === correctIndex;
  const statusRef = useRef<HTMLDivElement>(null);
  const questionRef = useRef<HTMLHeadingElement>(null);
  const last = useRef({ answered, index, question });
  useEffect(() => {
    const previous = last.current;
    last.current = { answered, index, question };
    const target = answered && !previous.answered ? statusRef.current :
      !answered && (previous.index !== index || previous.question !== question || previous.answered) ? questionRef.current : null;
    if (target) {
      target.focus({ preventScroll: true });
      const rect = target.getBoundingClientRect();
      const panel = target.closest<HTMLElement>(".scene-activity, .placement-activity");
      if (panel) {
        if (!answered) panel.scrollTop = 0;
        else {
          const bounds = panel.getBoundingClientRect();
          if (rect.bottom > bounds.bottom) panel.scrollTop += rect.bottom - bounds.bottom + 8;
          else {
            const heading = questionRef.current;
            const pinned = heading && window.getComputedStyle(heading).position === "sticky" ? heading.getBoundingClientRect().bottom : bounds.top;
            if (rect.top < Math.max(bounds.top, pinned)) panel.scrollTop += rect.top - Math.max(bounds.top, pinned) - 8;
          }
        }
      } else if (rect.bottom > window.innerHeight || rect.top < 0) target.scrollIntoView({ block: "nearest", behavior: "auto" });
    }
  }, [answered, index, question]);

  return <div className="quiz-interaction">
    <div className="quiz-progress-header">
      <span>{label} {index + 1} / {total}</span>
      <div className="quiz-progress-tools">
        {(difficulty||kindLabel) && <span className="quiz-difficulty">{[difficulty?.toUpperCase(),kindLabel].filter(Boolean).join(" · ")}{attempt !== undefined && attempt > 1 ? " · Tent. " + attempt : ""}</span>}
        {utility}
      </div>
    </div>
    <progress className="quiz-progress-bar" max={total} value={index + Number(answered)} aria-label="Risposte registrate" />
    <h3 className={"quiz-question"+(question.includes("\n")?" quiz-question-multiline":"")} ref={questionRef} tabIndex={-1}><QuestionText text={question}/></h3>
    {code && (language==="sql"?<SqlCode text={code} className="quiz-question-code"/>:<pre className="lesson-code quiz-question-code"><code>{code}</code></pre>)}
    {selectedIndex === null ? puzzle ? <CodePuzzle mode="quiz" {...puzzle} selected={puzzleSelection} onChange={ids=>onPuzzleChange?.(ids)} onComplete={code=>onAnswer(matchesQuizPuzzle(puzzle,code)?correctIndex:1)}/> : <div className={"quiz-options" + (options.every(option => option.length <= 30) ? " quiz-options-short" : "")}>
      {options.map((option, i) => <button key={i} type="button" className="quiz-option" onClick={() => onAnswer(i)}>
        <span className="quiz-option-letter">{String.fromCharCode(65 + i)}</span><span>{renderAnswer(option)}</span>
      </button>)}
    </div> : <>
      <div className="quiz-feedback">
        <div ref={statusRef} tabIndex={-1} className={"quiz-status " + (correct ? "is-correct" : "is-incorrect")} role="status" aria-live="polite">
          <span className="quiz-status-icon" aria-hidden="true">{correct ? "✓" : "×"}</span>
          <strong>{correct ? "RISPOSTA CORRETTA" : "RISPOSTA ERRATA"}</strong>
        </div>
        {puzzle ? <div className="quiz-explanation">{!correct&&<><h3>La tua composizione</h3>{language==="sql"?<SqlCode text={assembledCode(puzzleBlocks(puzzle.solution,puzzle.language,puzzle.seed,true),puzzleSelection)}/>:<pre className="lesson-code"><code>{assembledCode(puzzleBlocks(puzzle.solution,puzzle.language,puzzle.seed,true),puzzleSelection)}</code></pre>}</>}<h3>{correct?"Composizione corretta":"Soluzione corretta"}</h3>{language==="sql"?<SqlCode text={puzzle.solution}/>:<pre className="lesson-code"><code>{puzzle.solution}</code></pre>}</div> : <div className={"quiz-answer-grid" + (correct ? "" : " is-incorrect")}>
          {!correct && <div className="quiz-answer-tile is-incorrect"><span>La tua risposta</span><strong>{renderAnswer(options[selectedIndex])}</strong></div>}
          <div className="quiz-answer-tile is-correct"><span>{correct ? "La tua risposta" : "Risposta corretta"}</span><strong>{renderAnswer(options[correctIndex])}</strong></div>
        </div>}
        <section className="quiz-explanation" aria-label="Spiegazione">
          <h3>Spiegazione</h3>
          <ExplanationText text={explanation}/>
          {solutionCode&&<div className="quiz-solved-code"><h4>{language==="sql"?"Query corretta":"Script corretto"}</h4>{language==="sql"?<SqlCode text={solutionCode}/>:<pre className="lesson-code"><code>{solutionCode}</code></pre>}</div>}
          {example && <div className="quiz-example"><span>Esempio</span><div><code>{example.expression}</code><span aria-hidden="true">→</span><code>{example.result}</code></div></div>}
        </section>
        {feedbackExtra}
      </div>
      {secondaryAction?<div className="quiz-action-row"><button type="button" className="mission-primary quiz-next" onClick={onNext}>{nextLabel}<span aria-hidden="true">→</span></button>{secondaryAction}</div>:<button type="button" className="mission-primary quiz-next" onClick={onNext}>{nextLabel}<span aria-hidden="true">→</span></button>}
    </>}
  </div>;
}

