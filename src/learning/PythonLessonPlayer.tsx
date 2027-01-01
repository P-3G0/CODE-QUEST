import {useEffect,useState} from "react";
import type {Topic} from "./conditions";
import traceData from "./pythonLessonTraces.json";
import {PythonPlayground} from "./LessonPlayground";
import {InlineConcepts} from "./TeachingContent";
import "./pythonLessonPlayer.css";
import {StudyCheckpoint,studyQuestion,focusStudy} from "./StudyCheckpoint";
import {coreTheory,coreQuestions} from "./studyCoreContent";
import type {ReactNode} from "react";
import {useRef} from "react";

type Step={line:number;event:string;scope:string;variables:{name:string;value:string;type:string}[];output:string;detail?:string|null};
type Demo={title:string;code:string;expected:string;points:string[];input?:string;experiment?:string;steps:Step[]};
const conceptChecks:Record<string,[string,string,string,string,string]>={
 "Convertire i dati": [
  "Quanto vale int('7') + 2?",
  "9",
  "72",
  "Errore",
  "int converte il testo '7' nel numero 7, prima dell'addizione."
 ],
 "Precedenza": [
  "Quanto vale 2 + 5 * 3?",
  "17",
  "21",
  "30",
  "La moltiplicazione viene eseguita prima dell'addizione."
 ],
 "Quoziente e resto": [
  "Quanto vale 19 % 4?",
  "3",
  "4",
  "4.75",
  "19 = 4 × 4 + 3: % restituisce il resto."
 ],
 "Calcoli monetari": [
  "Un prezzo è 235 centesimi. Quanto costano 3 pezzi, in centesimi?",
  "705",
  "7.05",
  "238",
  "Moltiplicando interi in centesimi si mantiene un risultato esatto."
 ],
 "Separare e ricomporre": [
  "Quale valore produce 'a,b,c'.split(',')?",
  "['a', 'b', 'c']",
  "'abc'",
  "['a,b,c']",
  "split divide il testo in una lista usando il separatore."
 ],
 "Set e duplicati": [
  "Quanti elementi contiene set([1, 1, 2, 2, 3])?",
  "3",
  "5",
  "2",
  "Un set conserva soltanto valori distinti."
 ],
 "Errori di esecuzione": [
  "Quale eccezione genera int('ciao')?",
  "ValueError",
  "ZeroDivisionError",
  "SyntaxError",
  "Il codice è sintatticamente valido ma il testo non rappresenta un intero."
 ],
 "Gestire errori specifici": [
  "Quale gestore cattura una divisione per zero?",
  "except ZeroDivisionError:",
  "except ValueError:",
  "except SyntaxError:",
  "ZeroDivisionError è la classe di eccezione corrispondente."
 ],
 "Leggere un file": [
  "Quale modalità apre un file esistente in sola lettura?",
  "r",
  "w",
  "a",
  "r apre in lettura senza sovrascrivere il file."
 ],
 "Scrivere": [
  "Un file contiene A. Lo apri in modalità a e scrivi B. Che cosa contiene?",
  "AB",
  "B",
  "A",
  "La modalità a accoda senza cancellare il contenuto precedente."
 ],
 "Sovrascrivere o aggiungere?": [
  "Un file contiene A. Lo apri in modalità w e scrivi B. Che cosa contiene?",
  "B",
  "AB",
  "A",
  "w tronca il contenuto precedente prima di scrivere."
 ],
 "Importare": [
  "Dopo import math, quale espressione calcola la radice di 36?",
  "math.sqrt(36)",
  "sqrt.math(36)",
  "math(36)",
  "Si accede a una funzione del modulo con il punto."
 ],
 "Funzioni matematiche": [
  "Quanto vale math.ceil(4.1)?",
  "5",
  "4",
  "4.1",
  "ceil arrotonda verso l'alto all'intero successivo."
 ],
 "Statistiche di base": [
  "Qual è la media di [3, 6, 9]?",
  "6",
  "9",
  "18",
  "La somma è 18; divisa per 3 dà 6."
 ],
 "Importare un nome con alias": [
  "Dopo import math as m, quale istruzione è valida?",
  "m.sqrt(9)",
  "math.sqrt(9)",
  "sqrt.m(9)",
  "L'alias m è il nome locale assegnato al modulo."
 ],
 "Testo JSON e oggetti Python": [
  "Quale funzione trasforma una stringa JSON in un oggetto Python?",
  "json.loads(testo)",
  "json.dumps(testo)",
  "json.dump(testo)",
  "loads legge testo JSON; dumps produce testo JSON."
 ],
 "File e formati": [
  "Quale funzione scrive un oggetto Python in un file JSON aperto?",
  "json.dump(obj, file)",
  "json.load(file)",
  "json.loads(file)",
  "dump serializza l'oggetto e lo scrive nel file."
 ],
 "Pattern e corrispondenze": [
  "Il pattern [A-Z]{2} con fullmatch accetta quale testo?",
  "AB",
  "ABC",
  "A1",
  "Il pattern richiede esattamente due lettere maiuscole."
 ],
 "Estrarre e sostituire": [
  "Quale funzione sostituisce le corrispondenze di un pattern?",
  "re.sub",
  "re.findall",
  "re.fullmatch",
  "sub sostituisce; findall raccoglie le corrispondenze."
 ],
 "Date e intervalli": [
  "Aggiungi timedelta(days=2) al 30 gennaio 2027: quale data ottieni?",
  "2027-02-01",
  "2027-01-32",
  "2027-01-31",
  "Gli oggetti date gestiscono automaticamente il cambio di mese."
 ],
 "Orari e fusi": [
  "Per confrontare timestamp tra due fusi, quale riferimento è preferibile?",
  "UTC",
  "Ora locale senza fuso",
  "Solo il giorno del mese",
  "UTC offre un riferimento comune a entrambi i timestamp."
 ],
 "Date reali, non testo": [
  "Quanto vale (date(2027,2,2) - date(2027,1,31)).days?",
  "2",
  "28",
  "-2",
  "La sottrazione gestisce il cambio di mese e produce una durata."
 ],
 "Assert e debugging": [
  "Che cosa genera assert 3 == 4?",
  "AssertionError",
  "ValueError",
  "Nessun errore",
  "La condizione è falsa; assert solleva AssertionError quando attivo."
 ],
 "Log strutturato": [
  "Con livello WARNING, quale messaggio supera il filtro?",
  "ERROR",
  "INFO",
  "DEBUG",
  "ERROR ha gravità maggiore di WARNING."
 ],
 "Filtrare i messaggi per gravità": [
  "Con livello ERROR, quale messaggio viene mostrato?",
  "CRITICAL",
  "WARNING",
  "INFO",
  "CRITICAL supera la soglia ERROR."
 ],
 "Richieste e risposte": [
  "Una risposta HTTP 404 indica normalmente che…",
  "La risorsa non è stata trovata",
  "La richiesta è riuscita",
  "Sono state inviate troppe richieste",
  "404 è Not Found; 429 segnala troppe richieste."
 ],
 "Database e connessione": [
  "Quale metodo legge tutte le righe del risultato di una query?",
  "fetchall()",
  "fetchone()",
  "close()",
  "fetchall restituisce tutte le righe rimanenti."
 ],
 "Parametri e transazioni": [
  "Quale operazione annulla modifiche non ancora confermate?",
  "rollback()",
  "commit()",
  "fetchall()",
  "rollback annulla la transazione corrente; commit la conferma."
 ],
 "Isolare il progetto": [
  "Quale comando crea un ambiente virtuale su PC?",
  "python -m venv .venv",
  "python -m pip list",
  "python --version",
  "venv crea un ambiente separato per le dipendenze."
 ],
 "Verificare quale versione esegue il codice": [
  "Quale comando mostra la versione dell'interprete Python selezionato?",
  "python --version",
  "pip install python",
  "python -m venv .venv",
  "--version mostra la versione dell'interprete."
 ],
 "Iteratori a consumo": [
  "it = iter([8, 9]); quale valore produce il secondo next(it)?",
  "9",
  "8",
  "None",
  "Ogni next avanza l'iteratore, quindi il secondo legge 9."
 ],
 "Consumare un iteratore": [
  "Dopo aver letto tutti gli elementi, quanto restituisce next(it, 'stop')?",
  "'stop'",
  "Il primo elemento",
  "L'ultimo elemento",
  "Il secondo argomento è il valore di riserva quando l'iteratore è esaurito."
 ]
};
function pythonChecks(demo:Demo){
 const fresh=coreQuestions(demo.title);if(fresh)return fresh;
 const final=demo.steps[demo.steps.length-1],display=(v:string)=>v.trimEnd()||"Nessuna stampa";
 const output=display(final.output);
 const q1=studyQuestion("Che cosa stampa il programma al termine?",output,[...demo.steps.slice(0,-1).reverse().map(s=>display(s.output)),"Nessuna stampa","Errore prima di completare la stampa",output+"\n"+output],"L’output accumulato al termine è:\n"+output,demo.code);
 const snapshot=[...demo.steps].reverse().find(s=>s.variables.length);
 const variable=snapshot?.variables[0];
 const concept=conceptChecks[demo.title];
 const q2=concept?studyQuestion(concept[0],concept[1],concept.slice(2,4),concept[4]):variable&&snapshot?studyQuestion("Nel passaggio "+(demo.steps.indexOf(snapshot)+1)+", "+(snapshot.event==="finish"?"al termine del programma":"prima della riga "+snapshot.line+" (blocco "+snapshot.scope+")")+", quale valore ha "+variable.name+"?",variable.value,[...demo.steps.flatMap(s=>s.variables.filter(v=>v.name===variable.name).map(v=>v.value)),...snapshot.variables.filter(v=>v.name!==variable.name).map(v=>v.value),"Non definita","None","0"],"Nel passaggio indicato "+variable.name+" vale "+variable.value+" (tipo "+variable.type+").",demo.code):studyQuestion("Quale istruzione compare nella prima riga del programma?",demo.code.split("\n")[0],[...demo.code.split("\n").slice(1),"pass","print(0)"],"Il programma comincia con questa istruzione: "+demo.code.split("\n")[0]);
 return [q1,q2] as const;
}
function describe(step:Step,code:string):string{
 if(step.event==="finish")return "Il programma è terminato. Le variabili e l'output mostrano lo stato finale.";
 if(step.event==="exception")return "Python ha sollevato "+(step.detail??"un'eccezione")+". Può proseguire se trova un gestore except adatto.";
 if(step.event==="return")return step.detail!=null?"La funzione o il generatore consegna il valore "+step.detail+".":"Il blocco di codice restituisce il controllo al chiamante.";
 const line=code.trim();
 if(/^if |^elif |^while /.test(line))return "Python valuta la condizione. La prossima riga eseguita dipenderà dal suo valore.";
 if(/^for /.test(line))return "Python richiede il prossimo elemento del ciclo. Se non ce ne sono altri, esce dal ciclo.";
 if(/^print\(/.test(line))return "Python calcola gli argomenti di print e li aggiunge all'output.";
 if(/^def |^async def /.test(line))return "Python incontra una definizione di funzione. Il corpo viene eseguito quando viene chiamata.";
 if(/^class /.test(line))return "Python costruisce la classe e ne esegue le definizioni.";
 if(/^return\b|^yield\b/.test(line))return "Python valuta l'espressione prima di consegnarne il valore.";
 if(/^import |^from /.test(line))return "Python importa i nomi necessari dal modulo indicato.";
 if(/^try:/.test(line))return "Python entra nel blocco da controllare per eventuali eccezioni.";
 if(/^except /.test(line))return "Python verifica se questo gestore corrisponde all'eccezione sollevata.";
 if(/^with /.test(line))return "Python entra o esce dal contesto gestito da with.";
 if(/^[A-Za-z_]\w*\s*(?:[+*/-]?=)(?!=)/.test(line))return "Python valuta il lato destro e aggiorna la variabile. Il nuovo valore sarà visibile al passaggio successivo.";
 return "Python esegue l'istruzione evidenziata. Osserva il prossimo passaggio per vedere cosa cambia.";
}

export type PythonLessonPosition={example:number;step:number};
export function normalisePythonLessonPosition(topic:Topic,position:unknown):PythonLessonPosition{
 const p=position as Partial<PythonLessonPosition>|null|undefined;
 const demos=traceData[topic] as Demo[];
 if(!p||!Number.isInteger(p.example)||p.example!<0||p.example!>=demos.length)return {example:0,step:0};
 return {example:p.example!,step:Number.isInteger(p.step)&&p.step!>=0&&p.step!<demos[p.example!].steps.length?p.step!:0};
}
export default function PythonLessonPlayer({topic,position,onPosition,compact=false,theory}:{topic:Topic;position?:PythonLessonPosition;onPosition?:(p:PythonLessonPosition)=>void;compact?:boolean;theory?:ReactNode}){
 const demos=traceData[topic] as Demo[];
 const [initial]=useState(()=>normalisePythonLessonPosition(topic,position));
 const [ex,setEx]=useState(initial.example),[index,setIndex]=useState(initial.step),[playing,setPlaying]=useState(false),[view,setView]=useState<"lesson"|"checkpoint"|"theory">("lesson");
 // Store deliberate navigation and the end of playback; autoplay itself does not
 // create a cloud write for every frame.
 useEffect(()=>{if(!playing)onPosition?.({example:ex,step:index});},[playing,ex,index,onPosition]);
 const practice=demos.find(d=>d.experiment)!;
 const demo=demos[ex],step=demo.steps[index],last=index===demo.steps.length-1;
 const lines=demo.code.split("\n");
 const previous=demo.steps[index-1];
 const headRef=useRef<HTMLElement>(null);
 const switchView=(v:"lesson"|"checkpoint"|"theory")=>{setPlaying(false);setView(v);focusStudy();};
 const nextExample=(n:number)=>{setPlaying(false);setEx(n);setIndex(0);setView("lesson");if(!compact)focusStudy();};
 useEffect(()=>{
  if(!playing)return;
  if(last){setPlaying(false);return;}
  const timer=window.setTimeout(()=>setIndex(i=>Math.min(i+1,demo.steps.length-1)),1700);
  return ()=>window.clearTimeout(timer);
 },[playing,index,last,demo.steps.length]);
 const next=()=>{setPlaying(false);if(last&&ex<demos.length-1)nextExample(ex+1);else if(!last)setIndex(i=>i+1);};
 const back=()=>{setPlaying(false);if(index>0)setIndex(i=>i-1);else if(ex>0){setEx(ex-1);setIndex(demos[ex-1].steps.length-1);}};
 const toggle=()=>{if(playing){setPlaying(false);return;}if(last)setIndex(0);setPlaying(true);};
 // Resolve the most recent conditional from actual trace events, never by evaluating user text.
 let decisionIndex=-1;if(topic==="conditions")for(let j=0;j<=index;j++){const s=demo.steps[j];if(s.event==="line"&&/^\s*(if|elif)\s/.test(lines[s.line-1]??""))decisionIndex=j;}
 const decision=decisionIndex>=0?demo.steps[decisionIndex]:undefined;
 const afterDecision=decisionIndex>=0&&decisionIndex<index?demo.steps[decisionIndex+1]:undefined;
 const indent=(line:string)=>line.length-line.trimStart().length;
 let endBody=decision?.line??0;if(decision){const depth=indent(lines[decision.line-1]??"");while(endBody<lines.length&&(!lines[endBody].trim()||indent(lines[endBody])>depth))endBody++;}
 const branch=decision&&afterDecision?afterDecision.event==="line"&&afterDecision.line>decision.line&&afterDecision.line<=endBody:undefined;
 if(!compact&&view==="checkpoint")return <section className={"python-lesson-player study-checkpoint-screen"+(ex===demos.length-1?" study-checkpoint-final":"")} aria-label="Lezione Python interattiva">
  <header className="study-challenge-head"><button type="button" className="scene-back" onClick={()=>switchView("lesson")}>← Torna alla spiegazione</button><span className="study-kicker">MICROLEZIONE {ex+1} / {demos.length}</span><h3>{demo.title}</h3></header>
  <StudyCheckpoint key={ex} questions={[...pythonChecks(demo)]}/>
  <div className="study-actions study-next"><button type="button" className="scene-back" onClick={()=>nextExample(ex)}>↻ Ripeti microlezione</button>{ex<demos.length-1?<button type="button" className="mission-primary" onClick={()=>nextExample(ex+1)}>Prossimo esempio →</button>:<button type="button" className="scene-back" onClick={()=>switchView("theory")}>Riepilogo →</button>}</div>
  <p className="study-note">Puoi proseguire anche senza rispondere.</p>
 </section>;
 if(!compact&&view==="theory")return <section className="python-lesson-player study-theory-screen" aria-label="Lezione Python interattiva"><button type="button" className="scene-back" onClick={()=>switchView("lesson")}>← Torna alla microlezione</button>{theory}<PythonPlayground key={topic} initial={practice.code} experiment={practice.experiment!}/></section>;
 return <section className={"python-lesson-player"+(!compact?" study-lesson":"")} aria-label="Lezione Python interattiva">
  <header ref={headRef} className="python-lesson-head">
   {!compact&&<><span className="study-kicker">MICROLEZIONE {ex+1} / {demos.length}</span><div className="study-steps" aria-hidden="true">{demos.map((_,i)=><i key={i} className={i<ex?"done":i===ex?"current":""}/>)}</div></>}
   <h3>{demo.title}</h3>
   {compact&&<label>Esempio {ex+1} di {demos.length}<select aria-label="Indice degli esempi Python" value={ex} onChange={e=>nextExample(Number(e.target.value))}>{demos.map((d,i)=><option value={i} key={i}>{i+1}. {d.title}</option>)}</select></label>}
  </header>
  <section className="study-concept"><h4>Come funziona</h4>{(coreTheory(demo.title)??demo.points).map((p,i)=><p key={i}><InlineConcepts text={p}/></p>)}</section>
  {demo.input&&<p className="python-lesson-input">Dato inserito dall'utente: <code>{demo.input.trim()}</code></p>}
  <div className="python-lesson-controls">
   <div className="python-lesson-progress"><strong>Passaggio {index+1} di {demo.steps.length}</strong><progress max={demo.steps.length} value={index+1} aria-label="Avanzamento esempio"/></div>
   <div className="python-lesson-buttons">
    <button className="scene-back" disabled={index===0&&ex===0} onClick={back}>← Indietro</button>
    <button className="scene-back" onClick={toggle}>{playing?"❚❚ Pausa":"▶ Riproduci"}</button>
    <button className="mission-primary" disabled={compact&&last&&ex===demos.length-1} onClick={()=>!compact&&last?switchView("checkpoint"):next()}>{last?compact?"Prossimo esempio →":"Esercitati →":"Avanti →"}</button>
   </div>
  </div>
  <div className="python-lesson-step" aria-live={playing?"off":"polite"}>
   <strong>{step.event==="finish"?"Risultato finale":step.event==="exception"?"Eccezione":step.event==="return"?"Valore consegnato":"Prossima istruzione · riga "+step.line}</strong>
   <p>{describe(step,lines[step.line-1]??"")}</p>
  </div>
  <div className="python-trace-code" role="region" aria-label="Codice Python con riga evidenziata">
   {lines.map((line,i)=><div className={"python-trace-line"+(step.line===i+1&&step.event!=="finish"?" is-current":"")} key={i}><span aria-hidden="true">{i+1}</span><code>{line||" "}</code></div>)}
  </div>
  {!compact&&decision&&<div className="study-decision" aria-live={playing?"off":"polite"}><div><span>Condizione</span><code>{(lines[decision.line-1]??"").trim().replace(/:$/,"")}</code></div><div className={branch===true?"decision-true":branch===false?"decision-false":""}><span>Esito</span><strong>{branch===undefined?"In valutazione…":branch?"True · vero":"False · falso"}</strong></div></div>}
  <div className="python-trace-state">
   <section aria-label="Stato delle variabili"><h4>Variabili {step.scope==="<module>"?"del programma":"· "+step.scope}</h4>
    {step.variables.length?<div className="python-var-list">{step.variables.map(v=><div key={v.name} className={"python-var"+(previous?.scope===step.scope&&previous.variables.some(p=>p.name===v.name&&p.value===v.value)?"":" changed")}><code>{v.name}</code><span>{v.value}</span><small>{v.type}</small></div>)}</div>:<p className="python-trace-empty">Nessun valore semplice ancora visibile in questo blocco.</p>}
   </section>
   <section aria-label="Output accumulato"><h4>Output</h4><pre className="python-output">{step.output||"Nessuna stampa"}</pre></section>
  </div>
  {!compact&&last&&<button type="button" className="mission-primary study-start-challenge" onClick={()=>switchView("checkpoint")}>Metti alla prova →</button>}
  <PythonPlayground key={topic} initial={practice.code} experiment={practice.experiment!}/>
  {!compact&&<button type="button" className="scene-back study-theory-link" onClick={()=>switchView("theory")}>Riepilogo completo della lezione</button>}
 </section>;
}
