import { useState } from "react";
import LessonLayout from "../../LessonLayout";
import { parseLessonContent } from "./validateLesson";
import lessonData from "../../../courses/python/lessons/print.json";

type Props = { onBack: () => void; onOpenLab: (code: string) => void; onNext: () => void; onComplete: () => void };
const lesson = parseLessonContent(lessonData);
const answerStorageKey = `codequest.lesson.${lesson.id}.answer.v1`;

function readSavedAnswer(): string | null {
  try {
    const saved = window.localStorage.getItem(answerStorageKey);
    const quiz = lesson.blocks.find((block) => block.type === "quiz");
    return quiz?.type === "quiz" && quiz.options.some((option) => option.id === saved) ? saved : null;
  } catch {
    return null;
  }
}

export default function ContentLesson({ onBack, onOpenLab, onNext, onComplete }: Props) {
  const [answer, setAnswer] = useState<string | null>(readSavedAnswer);
  const quiz = lesson.blocks.find((block) => block.type === "quiz");
  const completed = quiz?.type === "quiz" && answer === quiz.correctOptionId;

  function chooseAnswer(optionId: string) {
    setAnswer(optionId);
    try {
      window.localStorage.setItem(answerStorageKey, optionId);
    } catch {
      // The lesson remains usable when browser storage is unavailable.
    }
    if (quiz?.type === "quiz" && optionId === quiz.correctOptionId) onComplete();
  }

  return (
    <LessonLayout backLabel="← Academy" missionLabel={`MISSIONE 0${lesson.sequence}`} onBack={onBack}>
      <div className="lesson-progress"><span /></div>
      <p className="eyebrow">{lesson.eyebrow}</p>
      <div className="lesson-kicker">🐍 <span>{lesson.missionLabel} · {lesson.durationMinutes} MIN</span></div>
      <h1 className="lesson-title">{lesson.title}<br /><span>{lesson.titleAccent}</span></h1>
      <p className="lesson-intro">{lesson.intro}</p>
      {lesson.blocks.map((block) => {
        if (block.type === "code-example") return (
          <div className="code-demo" key={block.filename} aria-label="Esempio di codice Python">
            <div className="code-demo-bar"><span /><span /><span /><small>{block.filename}</small></div>
            <pre>{block.code}</pre>
            {block.output !== undefined && <div className="code-output"><span>{block.outputLabel ?? "OUTPUT"}</span><strong>{block.output}</strong></div>}
          </div>
        );
        if (block.type === "callout") return <div className="concept-note" key={block.title}><strong>{block.title}</strong><p>{block.text}</p></div>;
        if (block.type === "explanation") return <p className="section-copy" key={block.text}>{block.text}</p>;
        if (block.type === "quiz") return (
          <section className="quiz-card" key={block.id}>
            <p className="eyebrow">{block.eyebrow}</p><h2>{block.prompt}</h2>
            <div className="answer-list">{block.options.map((option) => (
              <button className={answer === option.id ? "answer-option answer-selected" : "answer-option"} key={option.id} onClick={() => chooseAnswer(option.id)} type="button">
                <span className="answer-radio">{answer === option.id ? "●" : "○"}</span>{option.label}
              </button>
            ))}</div>
            {answer && <div className={completed ? "feedback feedback-correct" : "feedback feedback-wrong"} role="status">
              <strong>{completed ? block.correctTitle : block.incorrectTitle}</strong><p>{completed ? block.correctFeedback : block.incorrectFeedback}</p>
            </div>}
          </section>
        );
        if (block.type === "mini-lab") return completed ? (
          <section className="next-step lesson-next-step" key={block.title}>
            <p className="completion-note">{block.title} {block.description}</p>
            <button className="primary-button" onClick={() => onOpenLab(block.starterCode)} type="button">{block.openLabLabel}</button>
            <button className="secondary-button" onClick={onNext} type="button">{block.nextLessonLabel}</button>
          </section>
        ) : null;
        return null;
      })}
    </LessonLayout>
  );
}
