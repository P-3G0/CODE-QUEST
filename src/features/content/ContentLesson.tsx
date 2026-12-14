import { useState } from "react";
import LessonLayout from "../../LessonLayout";
import type { CodeChallengeBlock, ConditionExplorerBlock, LessonBlock, LessonContent, OperatorExplorerBlock, TypeExplorerBlock, VariablePlaygroundBlock } from "./model";
import { parseLessonContent } from "./validateLesson";
import printLessonData from "../../../courses/python/lessons/print.json";
import variablesLessonData from "../../../courses/python/lessons/variables.json";
import operationsLessonData from "../../../courses/python/lessons/operations.json";
import conditionsLessonData from "../../../courses/python/lessons/conditions.json";
import loopsLessonData from "../../../courses/python/lessons/loops.json";

const lessons: Record<string, LessonContent> = {
  "python-001": parseLessonContent(printLessonData),
  "python-002": parseLessonContent(variablesLessonData),
  "python-003": parseLessonContent(operationsLessonData),
  "python-004": parseLessonContent(conditionsLessonData),
  "python-005": parseLessonContent(loopsLessonData),
};
type Props = { lessonId: "python-001" | "python-002" | "python-003" | "python-004" | "python-005"; onBack: () => void; onOpenLab: (code: string) => void; onNext: () => void; onComplete: () => void };

function VariablePlayground({ block }: { block: VariablePlaygroundBlock }) {
  const [value, setValue] = useState(block.initialValue);
  const [previousValue, setPreviousValue] = useState<string | null>(null);
  return (
    <section className="variable-visual" aria-live="polite">
      <div className="variable-visual-heading"><span>MEMORIA DEL PROGRAMMA</span><span className="memory-live">● VALORE ATTUALE</span></div>
      {previousValue && <div className="previous-value"><span>VALORE PRECEDENTE</span><del>{previousValue}</del><span className="change-arrow">↓ sostituito da</span></div>}
      <div className="variable-box"><span className="variable-label">{block.variableName}</span><span className="variable-equals">=</span><span className="variable-value">{value}</span></div>
      <p>La variabile <code>{block.variableName}</code> contiene il testo <strong>{value}</strong>. {block.description}</p>
      <div className="variable-controls">{block.choices.map(choice => <button key={choice.id} type="button" onClick={() => { setPreviousValue(value); setValue(choice.value); }}>{choice.label}</button>)}</div>
    </section>
  );
}

function TypeExplorer({ block }: { block: TypeExplorerBlock }) {
  const [selectedId, setSelectedId] = useState(block.examples[0].id);
  const selected = block.examples.find(item => item.id === selectedId) ?? block.examples[0];
  return (
    <section className="types-section">
      <p className="eyebrow">TRE TIPI DI VALORE DA CONOSCERE</p><h2>Non tutti i dati sono uguali.</h2>
      <p className="section-copy">Seleziona un esempio per vedere come Python rappresenta testo e numeri.</p>
      <div className="type-tabs">{block.examples.map(item => <button key={item.id} className={selectedId === item.id ? "type-tab type-tab-active" : "type-tab"} onClick={() => setSelectedId(item.id)} type="button">{item.label}</button>)}</div>
      <div className="type-example" aria-live="polite"><div className="type-example-code"><span className="variable-label">valore</span> = <strong>{selected.code}</strong></div><div className="type-example-value"><span>VALORE CONTENUTO</span><strong>{selected.value}</strong></div><p>{selected.description}</p></div>
      <div className="type-reminder"><strong>{block.reminderTitle}</strong><p>{block.reminderText}</p></div>
    </section>
  );
}

function OperatorExplorer({ block }: { block: OperatorExplorerBlock }) {
  const [selectedId, setSelectedId] = useState(block.operators[0].id);
  const [left, setLeft] = useState(block.initialLeft);
  const [right, setRight] = useState(block.initialRight);
  const active = block.operators.find(operator => operator.id === selectedId) ?? block.operators[0];
  const result = active.id === "add" ? left + right
    : active.id === "subtract" ? left - right
    : active.id === "multiply" ? left * right
    : right === 0 ? null : left / right;
  const formattedResult = result === null ? "Non puoi dividere per zero"
    : Number.isInteger(result) ? String(result) : String(Number(result.toFixed(4)));
  return (
    <section className="operator-explorer">
      <div className="operator-heading"><div><p className="eyebrow">ESPLORA GLI OPERATORI</p><h2>{block.title}</h2></div><span className="operator-live">● INTERATTIVO</span></div>
      <p className="section-copy">{block.subtitle}</p>
      <div className="operator-tabs">{block.operators.map(operator => (
        <button key={operator.id} className={selectedId === operator.id ? "operator-tab operator-tab-active" : "operator-tab"} onClick={() => setSelectedId(operator.id)} type="button">
          <strong>{operator.symbol}</strong><span>{operator.label}</span>
        </button>
      ))}</div>
      <div className="calculator-panel" aria-live="polite">
        <div className="calculator-title">PROVA A CAMBIARE I NUMERI</div>
        <div className="calculator-inputs">
          <label>PRIMO VALORE<input aria-label="Primo valore" type="number" value={left} onChange={event => setLeft(Number(event.target.value))} /></label>
          <span className="calculator-operator">{active.symbol}</span>
          <label>SECONDO VALORE<input aria-label="Secondo valore" type="number" value={right} onChange={event => setRight(Number(event.target.value))} /></label>
        </div>
        <div className="calculator-result"><span>RISULTATO</span><strong>{formattedResult}</strong></div>
        <p className="calculator-explanation">{active.meaning}</p>
      </div>
      <div className="operator-example"><span>ESEMPIO NEL MONDO REALE</span><code>{active.example}</code></div>
    </section>
  );
}


function ConditionExplorer({ block }: { block: ConditionExplorerBlock }) {
  const [left, setLeft] = useState(block.initialLeft);
  const [right, setRight] = useState(block.initialRight);
  const [operator, setOperator] = useState(block.comparisons[0].id);
  const active = block.comparisons.find(item => item.id === operator) ?? block.comparisons[0];
  const result = operator === ">" ? left > right : operator === ">=" ? left >= right
    : operator === "==" ? left === right : operator === "!=" ? left !== right
    : operator === "<" ? left < right : left <= right;
  return (
    <section className="condition-explorer">
      <p className="eyebrow">ESPLORA I CONFRONTI</p>
      <h2>{block.title}</h2>
      <p className="section-copy">{block.subtitle}</p>
      <div className="condition-controls">
        <label>VALORE DA CONTROLLARE<input aria-label="Valore da controllare" type="number" value={left} onChange={event => setLeft(Number(event.target.value))} /></label>
        <label>SOGLIA<input aria-label="Soglia" type="number" value={right} onChange={event => setRight(Number(event.target.value))} /></label>
      </div>
      <div className="condition-tabs">{block.comparisons.map(item => (
        <button key={item.id} className={operator === item.id ? "condition-tab condition-tab-active" : "condition-tab"} onClick={() => setOperator(item.id)} type="button">
          <strong>{item.id}</strong><br />{item.label}
        </button>
      ))}</div>
      <div className="condition-result" aria-live="polite"><span>{left} {operator} {right}</span><strong>{result ? "VERO · True" : "FALSO · False"}</strong></div>
      <p className="section-copy">{active.meaning}</p>
    </section>
  );
}


function LoopExplorer({ block }: { block: import("./model").LoopExplorerBlock }) {
  const [count, setCount] = useState(block.initialCount);
  const [kind, setKind] = useState<"for" | "while">("for");
  const code = (kind === "for" ? block.forTemplate : block.whileTemplate).replaceAll("{{count}}", String(count));
  return (
    <section className="loop-explorer">
      <p className="eyebrow">ESPLORA UN CICLO</p><h2>{block.title}</h2>
      <p className="section-copy">{block.subtitle}</p>
      <div className="loop-controls"><label htmlFor="loop-count">NUMERO DI CAMPIONI<input id="loop-count" type="range" min={block.minCount} max={block.maxCount} value={count} onChange={event => setCount(Number(event.target.value))} /></label><output className="loop-count" htmlFor="loop-count">{count}</output></div>
      <div className="loop-tabs"><button className={kind === "for" ? "loop-tab loop-tab-active" : "loop-tab"} onClick={() => setKind("for")} type="button">CICLO FOR</button><button className={kind === "while" ? "loop-tab loop-tab-active" : "loop-tab"} onClick={() => setKind("while")} type="button">CICLO WHILE</button></div>
      <div className="code-demo"><div className="code-demo-bar"><span/><span/><span/><small>{kind === "for" ? "ciclo_for.py" : "ciclo_while.py"}</small></div><pre>{code}</pre></div>
      <div className="loop-steps" aria-label={`${count} iterazioni`}>{Array.from({length:count},(_,i)=><span className="loop-step" key={i}>{i+1}</span>)}</div>
      <p className="loop-summary">{(kind === "for" ? block.forSummary : block.whileSummary).replaceAll("{{count}}", String(count))}</p>
    </section>
  );
}
function LoopConcepts({ block }: { block: import("./model").LoopConceptsBlock }) {
  return <section className="loop-visual"><p className="eyebrow">FOR O WHILE?</p><h2>Due strumenti, due modi di ripetere.</h2><div className="loop-visual-grid">{block.items.map(item => <div key={item.id}><strong>{item.title}</strong><p>{item.text}</p></div>)}</div></section>;
}

function CodeChallenge({ block, onOpenLab, onNext, completed }: { block: CodeChallengeBlock; onOpenLab: (code: string) => void; onNext: () => void; completed: boolean }) {
  const [code, setCode] = useState("");
  return (
    <section className="practice-card">
      <p className="eyebrow">{block.eyebrow}</p><h2>{block.title}</h2>
      <div className="mini-lab-task"><strong>{block.taskTitle}</strong><p>{block.task}</p></div>
      <p className="section-copy">Scrivi il programma nell’area qui sotto. Quando hai finito, premi il pulsante per eseguirlo davvero con Python.</p>
      <div className="code-demo editor-example"><div className="code-demo-bar"><span/><span/><span/><small>esempio · solo da consultare</small></div><pre>{block.exampleCode}</pre></div>
      <label className="practice-label" htmlFor={block.editorId ?? "variables-practice"}>{block.editorLabel}</label>
      <textarea id={block.editorId ?? "variables-practice"} className="practice-editor" value={code} placeholder={block.placeholder} onChange={event => setCode(event.target.value)} spellCheck={false} autoCapitalize="off" autoCorrect="off" />
      <button className="primary-button" disabled={!code.trim()} onClick={() => onOpenLab(code)} type="button">{block.openLabLabel}</button>
      {(!block.nextLessonAfterQuiz || completed) && <button className="secondary-button" onClick={onNext} type="button">{block.nextLessonLabel}</button>}
    </section>
  );
}

export default function ContentLesson({ lessonId, onBack, onOpenLab, onNext, onComplete }: Props) {
  const lesson = lessons[lessonId];
  const answerStorageKey = `codequest.lesson.${lesson.id}.answer.v1`;
  const quiz = lesson.blocks.find((block) => block.type === "quiz");
  function readSavedAnswer(): string | null {
    try {
      const saved = window.localStorage.getItem(answerStorageKey);
      return quiz?.type === "quiz" && quiz.options.some(option => option.id === saved) ? saved : null;
    } catch { return null; }
  }
  const [answer, setAnswer] = useState<string | null>(readSavedAnswer);
  const completed = quiz?.type === "quiz" && answer === quiz.correctOptionId;

  function chooseAnswer(optionId: string) {
    setAnswer(optionId);
    try { window.localStorage.setItem(answerStorageKey, optionId); } catch { /* Storage is optional. */ }
    if (quiz?.type === "quiz" && optionId === quiz.correctOptionId) onComplete();
  }

  return (
    <LessonLayout backLabel={lesson.sequence === 1 ? "← Academy" : `← Missione ${String(lesson.sequence - 1).padStart(2, "0")}`} missionLabel={`MISSIONE 0${lesson.sequence}`} onBack={onBack}>
      <div className="lesson-progress"><span className={lesson.sequence === 2 ? "progress-variables" : ""} /></div>
      <p className="eyebrow">{lesson.eyebrow}</p>
      <div className="lesson-kicker">🐍 <span>{lesson.missionLabel} · {lesson.durationMinutes} MIN</span></div>
      <h1 className="lesson-title">{lesson.title}<br /><span>{lesson.titleAccent}</span></h1>
      <p className="lesson-intro">{lesson.intro}</p>
      {lesson.blocks.map((block: LessonBlock, index) => {
        if (block.type === "variable-playground") return <VariablePlayground block={block} key={index} />;
        if (block.type === "type-explorer") return <TypeExplorer block={block} key={index} />;
        if (block.type === "operator-explorer") return <OperatorExplorer block={block} key={index} />;
        if (block.type === "condition-explorer") return <ConditionExplorer block={block} key={index} />;
        if (block.type === "loop-explorer") return <LoopExplorer block={block} key={index} />;
        if (block.type === "loop-concepts") return <LoopConcepts block={block} key={index} />;
        if (block.type === "code-challenge") return <CodeChallenge block={block} onOpenLab={onOpenLab} onNext={onNext} completed={Boolean(completed)} key={index} />;
        if (block.type === "code-example") return <div className="code-demo" key={block.filename} aria-label="Esempio di codice Python"><div className="code-demo-bar"><span /><span /><span /><small>{block.filename}</small></div><pre>{block.code}</pre>{block.output !== undefined && <div className="code-output"><span>{block.outputLabel ?? "OUTPUT"}</span><strong>{block.output}</strong></div>}</div>;
        if (block.type === "callout") return <div className="concept-note" key={block.title}><strong>{block.title}</strong><p>{block.text}</p></div>;
        if (block.type === "explanation") return <p className="section-copy" key={block.text}>{block.text}</p>;
        if (block.type === "quiz") return (
          <section className="quiz-card" key={block.id}>
            <p className="eyebrow">{block.eyebrow}</p><h2>{block.prompt.split("\n").map((line, i) => <span key={i}>{line}{i < block.prompt.split("\n").length - 1 && <br />}</span>)}</h2>
            {block.prompt.includes("\n") && <pre className="question-code">{block.prompt.split("\n").slice(1).join("\n")}</pre>}
            <div className="answer-list">{block.options.map(option => <button className={answer === option.id ? "answer-option answer-selected" : "answer-option"} key={option.id} onClick={() => chooseAnswer(option.id)} type="button"><span className="answer-radio">{answer === option.id ? "●" : "○"}</span>{option.label}</button>)}</div>
            {answer && <div className={completed ? "feedback feedback-correct" : "feedback feedback-wrong"} role="status"><strong>{completed ? block.correctTitle : block.incorrectTitle}</strong><p>{completed ? block.correctFeedback : block.incorrectFeedback}</p></div>}
          </section>
        );
        if (block.type === "mini-lab") return completed ? <section className="next-step lesson-next-step" key={index}><p className="completion-note">{block.title} {block.description}</p><button className="primary-button" onClick={() => onOpenLab(block.starterCode)} type="button">{block.openLabLabel}</button><button className="secondary-button" onClick={onNext} type="button">{block.nextLessonLabel}</button></section> : null;
        return null;
      })}
    </LessonLayout>
  );
}
