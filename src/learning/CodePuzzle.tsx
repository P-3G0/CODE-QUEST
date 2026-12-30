import {SqlTokens} from "./SqlCode";
import {formatSql} from "./sqlFormat";
import {assembledCode,puzzleBlocks,solutionBlocks,validSelection,type PuzzleLanguage} from "./codePuzzleLogic";
type Props={mode?:"quiz"|"guided";solution:string;language:PuzzleLanguage;seed:number;selected:number[];onChange:(ids:number[])=>void;onComplete:(code:string)=>void};
export default function CodePuzzle({mode="guided",solution,language,seed,selected,onChange,onComplete}:Props){
 const blocks=puzzleBlocks(solution,language,seed,mode==="quiz"),target=solutionBlocks(solution,language,mode==="quiz").length;
 const picked=validSelection(selected,blocks,target);
 const move=(index:number,delta:number)=>{const next=[...picked],other=index+delta;if(other<0||other>=next.length)return;[next[index],next[other]]=[next[other],next[index]];onChange(next);};
 const format=(id:number)=>blocks.find(b=>b.id===id)?.text;
 return <section className="code-puzzle" aria-label="Ricomponi il codice">
  <h3>{mode==="guided"?"1 · ":""}Ricomponi {language==="python"?"lo script":"la query"}</h3>
  <p>Tocca i blocchi nell’ordine corretto. Usa {target} blocchi e lascia fuori quello intruso.{language==="python"?" Osserva i rientri: fanno parte del codice.":""}</p>
  <div className="puzzle-pool" role="group" aria-label="Blocchi disponibili">
   {blocks.filter(b=>!picked.includes(b.id)).map(b=><button type="button" className="puzzle-block" key={b.id} data-block-id={b.id} disabled={picked.length>=target} onClick={()=>onChange([...picked,b.id])}><code>{language==="sql"?<SqlTokens text={formatSql(b.text)}/>:b.text}</code></button>)}
  </div>
  <div className="puzzle-heading"><strong>Il tuo codice</strong><span aria-live="polite">{picked.length}/{target}</span></div>
  {picked.length===0?<p className="puzzle-empty">Tocca un blocco per iniziare.</p>:<ol className="puzzle-selected">{picked.map((id,i)=><li key={id}><code>{language==="sql"?<SqlTokens text={formatSql(format(id)??"")}/>:format(id)}</code><div className="puzzle-controls"><button type="button" aria-label={"Sposta su il blocco "+(i+1)} disabled={i===0} onClick={()=>move(i,-1)}>↑</button><button type="button" aria-label={"Sposta giù il blocco "+(i+1)} disabled={i===picked.length-1} onClick={()=>move(i,1)}>↓</button><button type="button" aria-label={"Rimuovi il blocco "+(i+1)} onClick={()=>onChange(picked.filter(x=>x!==id))}>×</button></div></li>)}</ol>}
  <div className="puzzle-actions"><button type="button" className="scene-back" disabled={!picked.length} onClick={()=>onChange([])}>Azzera blocchi</button><button type="button" className="mission-primary" disabled={picked.length!==target} onClick={()=>onComplete(assembledCode(blocks,picked))}>{mode==="quiz"?"Conferma ricomposizione":"Porta nell’editor →"}</button></div>
 </section>;
}
