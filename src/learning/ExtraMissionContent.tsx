import type { ModuleData, Practice } from "./pythonModules";
import { ExerciseBrief, InlineConcepts, TeachingBlock, DataTypes } from "./TeachingContent";
export function ExtraBriefing({module,characterName}:{module:ModuleData;characterName:string}) {
  return <div className="briefing-copy"><h3>{module.mission}</h3>
    <TeachingBlock title={module.presenter}><p>«{module.problem}»</p></TeachingBlock>
    <TeachingBlock title={characterName} variant="task"><p>Obiettivo: {module.goal}</p></TeachingBlock>
    <p>Supera la verifica, sperimenta il codice e affronta {module.boss} per ottenere {module.reward.name}.</p></div>;
}
export function ExtraLesson({module}:{module:ModuleData}){
 return <><h3>{module.name}</h3>{module.name==="Input, output e tipi"&&<DataTypes/>}{module.lessons.map(l=><TeachingBlock key={l.title} title={l.title}><ul className="teaching-points">{l.points.map((p,i)=><li key={i}><InlineConcepts text={p}/></li>)}</ul><pre className="lesson-code"><code>{l.example}</code></pre><h4>Risultato</h4><pre className="python-output">{l.result}</pre></TeachingBlock>)}</>;
}
export function ExtraMethod({practice}:{practice:Practice}){
 return <TeachingBlock title="Dal problema al codice"><ol className="teaching-points"><li>Identifica i dati iniziali.</li>{practice.steps.map((p,i)=><li key={i}><InlineConcepts text={p}/></li>)}<li>Esegui il programma. Confronta il risultato con quello atteso.</li></ol></TeachingBlock>;
}
export function ExtraExercise({exercise,guided=false}:{exercise:Practice;guided?:boolean}){
 const systemNames=[...new Set(exercise.cases.flatMap(c=>Array.from(c.setup.matchAll(/^([A-Za-z][A-Za-z_0-9]*)\s*=(?!=)/gm),m=>m[1])))].filter(n=>n!=="input");
 return <ExerciseBrief variables={systemNames.map(name=>({name,source:"system",description:"Valore fornito dal sistema per ogni caso. Non sostituirlo con un valore fisso."}))} title={exercise.title} objective={exercise.objective} data={exercise.data.map((p,i)=><InlineConcepts key={i} text={p}/>)} steps={exercise.steps.map((p,i)=><InlineConcepts key={i} text={p}/>)} output={<>{exercise.output}{guided&&<pre className="python-output">{exercise.cases[0].expected}</pre>}</>} checks={[guided?"Ricomponi i blocchi, poi modifica il codice nell’editor ed eseguilo per verificare il risultato.":"Il sistema fornisce i dati per più casi. Non sovrascriverli con valori fissi.",`${exercise.cases.length} casi da superare. Il programma deve rispettare i passaggi richiesti.`]}/>;
}


