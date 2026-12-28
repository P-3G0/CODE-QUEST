import type { ReactNode } from "react";

/** Author short, explicit teaching units. Code tokens remain readable and safe. */
const TYPE_COLORS: Record<string, string> = { str:"text", int:"integer", float:"decimal", bool:"boolean" };
export function ConceptCode({children}:{children:string}) {
  const color=TYPE_COLORS[children];
  return <code className={"concept-code"+(color ? " type-"+color : "")}>{children}</code>;
}
export function InlineConcepts({text}:{text:string}) {
  return <>{text.split(/(`[^`\n]+`)/g).map((part,i)=>part.startsWith("`") && part.endsWith("`")
    ? <ConceptCode key={i}>{part.slice(1,-1)}</ConceptCode> : part)}</>;
}
/** Preserve authored line breaks, with the final paragraph as the actual request. */
export function QuestionText({text}:{text:string}) {
  const parts=text.split(/\r?\n[ \t]*\r?\n/);
  if(parts.length===1) return <InlineConcepts text={text}/>;
  return <>{parts.slice(0,-1).map((part,i)=><span className="quiz-question-context" key={i}><InlineConcepts text={part}/></span>)}
    <span className="quiz-question-request"><InlineConcepts text={parts[parts.length-1]}/></span></>;
}
export function ExplanationText({text}:{text:string}) {
  const points=text.split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
  return points.length>1 ? <ul className="explanation-points">{points.map((point,i)=><li key={i}><InlineConcepts text={point}/></li>)}</ul>
    : <p><InlineConcepts text={points[0]??""}/></p>;
}
export function TeachingBlock({title,children,variant="default"}:{title:string;children:ReactNode;variant?:"default"|"data"|"task"|"output"|"check"}) {
  return <section className={"teaching-block teaching-"+variant}><h4>{title}</h4>{children}</section>;
}
export function DataTypes() {
  const types=[{name:"str",description:"Testo",example:'prodotto = "Mela"',rule:"Anche un numero tra virgolette è testo."},
    {name:"int",description:"Numero intero",example:"quantita = 2",rule:"Senza parte decimale."},
    {name:"float",description:"Numero decimale",example:"prezzo = 2.50",rule:"In Python si usa il punto decimale."},
    {name:"bool",description:"Valore logico",example:"disponibile = True",rule:"Può valere True o False."}];
  return <ul className="data-type-grid">{types.map(type=><li key={type.name} className={"data-type-card type-"+TYPE_COLORS[type.name]}>
    <div><ConceptCode>{type.name}</ConceptCode><strong>{type.description}</strong></div>
    <pre className="type-example"><code>{type.example}</code></pre>
    <p>{type.rule}</p>
  </li>)}</ul>;
}

type VariableSpec={name:string;description:string;source:"system"|"create"|"fixed"};
export function VariableGuide({variables}:{variables:readonly VariableSpec[]}){
  return <section className="variable-guide" aria-label="Variabili dell'esercizio">
    <h4>Variabili dell'esercizio</h4>
    <ul>{variables.map(v=><li key={v.name}><div><ConceptCode>{v.name}</ConceptCode><span className={"variable-source "+v.source}>{v.source==="system"?"GIÀ FORNITA":v.source==="create"?"DA CREARE (nome suggerito)":"VALORE DELLA REGOLA"}</span></div><p>{v.description}</p></li>)}</ul>
  </section>;
}
type ExerciseProps={
  title:string; objective:string; data:ReactNode[];
  steps:ReactNode[]; output:ReactNode; checks:ReactNode[]; variables?:VariableSpec[];
};
/** Same hierarchy in every guided lab, autonomous challenge and boss. */
export function ExerciseBrief({title,objective,data,steps,output,checks,variables}:ExerciseProps) {
  return <div className="exercise-brief">
    <h3>{title}</h3>
    <p className="exercise-objective">{objective}</p>
    <TeachingBlock title="Dati disponibili" variant="data"><ul className="teaching-points">{data.map((item,i)=><li key={i}>{item}</li>)}</ul></TeachingBlock>
    {variables?.length ? <VariableGuide variables={variables}/>:null}
    <TeachingBlock title="Cosa devi fare" variant="task"><ol className="teaching-points">{steps.map((item,i)=><li key={i}>{item}</li>)}</ol></TeachingBlock>
    <TeachingBlock title="Output richiesto" variant="output"><p>{output}</p></TeachingBlock>
    <TeachingBlock title="Verifica e vincoli" variant="check"><ul className="teaching-points">{checks.map((item,i)=><li key={i}>{item}</li>)}</ul></TeachingBlock>
  </div>;
}
export function ExerciseError({message}:{message:string}) {
  const [intro,...points]=message.split("\n- ");
  return <div className="teaching-error" role="alert"><h4>Controlla il codice</h4>
    {points.length ? <><p>{intro}</p><ul className="teaching-points">{points.map((point,i)=><li key={i}>{point}</li>)}</ul></>
      : <pre className="python-output error">{message}</pre>}
  </div>;
}


