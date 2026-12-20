import { useEffect, useRef } from "react";
import type { QuizExample } from "./missionLogic";

type Props = {
  question: string; code?: string; options: readonly string[];
  correctIndex: number; selectedIndex: number | null;
  explanation: string; example?: QuizExample;
  index: number; total: number; label: "ESERCIZIO" | "DOMANDA";
  difficulty?: string; attempt?: number;
  onAnswer: (index: number) => void; onNext: () => void; nextLabel: string;
};

export default function QuizInteraction({ question, code, options, correctIndex, selectedIndex, explanation, example, index, total, label, difficulty, attempt, onAnswer, onNext, nextLabel }: Props) {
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
      if (rect.bottom > window.innerHeight || rect.top < 0) target.scrollIntoView({ block: "nearest", behavior: "auto" });
    }
  }, [answered, index, question]);

  return <div className="quiz-interaction">
    <div className="quiz-progress-header">
      <span>{label} {index + 1} / {total}</span>
      {difficulty && <span>{difficulty.toUpperCase()}</span>}
    </div>
    <progress className="quiz-progress-bar" max={total} value={index + Number(answered)} aria-label="Risposte registrate" />
    {attempt !== undefined && <div className="quiz-attempt">Tentativo {attempt}</div>}
    <h3 className="quiz-question" ref={questionRef} tabIndex={-1}>{question}</h3>
    {code && <pre className="lesson-code quiz-question-code"><code>{code}</code></pre>}
    {selectedIndex === null ? <div className="quiz-options">
      {options.map((option, i) => <button key={i} type="button" className="quiz-option" onClick={() => onAnswer(i)}>
        <span className="quiz-option-letter">{String.fromCharCode(65 + i)}</span><span>{option}</span>
      </button>)}
    </div> : <>
      <div className="quiz-feedback">
        <div ref={statusRef} tabIndex={-1} className={"quiz-status " + (correct ? "is-correct" : "is-incorrect")} role="status" aria-live="polite">
          <span className="quiz-status-icon" aria-hidden="true">{correct ? "✓" : "×"}</span>
          <div><strong>{correct ? "RISPOSTA CORRETTA" : "RISPOSTA ERRATA"}</strong>
            <small>{correct ? "Ottimo lavoro!" : "Vediamo insieme dove hai sbagliato."}</small></div>
        </div>
        <div className={"quiz-answer-grid" + (correct ? "" : " is-incorrect")}>
          {!correct && <div className="quiz-answer-tile is-incorrect"><span>La tua risposta</span><strong>{options[selectedIndex]}</strong></div>}
          <div className="quiz-answer-tile is-correct"><span>{correct ? "La tua risposta" : "Risposta corretta"}</span><strong>{options[correctIndex]}</strong></div>
        </div>
        <section className="quiz-explanation" aria-label="Spiegazione">
          <h3>Spiegazione</h3>
          <p>{explanation}</p>
          {example && <div className="quiz-example"><span>Esempio</span><div><code>{example.expression}</code><span aria-hidden="true">→</span><code>{example.result}</code></div></div>}
        </section>
      </div>
      <button type="button" className="mission-primary quiz-next" onClick={onNext}>{nextLabel}<span aria-hidden="true">→</span></button>
    </>}
  </div>;
}
