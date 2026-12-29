import type { Topic } from "./conditions";
import { MISSION_SCENARIOS } from "./missionContract";
import { getMissionVariant, money } from "./missionVariants";

export type DialogueActor="presenter"|"boss"|"hero";
export type DialogueLine={name:string;text:string;actor:DialogueActor;x:number};
/** Keep each comic panel legible on a narrow phone, without changing its text. */
export function dialoguePages(lines:readonly DialogueLine[],limit=105):DialogueLine[]{
 return lines.flatMap(line=>{
  const words=line.text.trim().split(/\s+/),chunks:string[]=[];let page="";
  for(const word of words){
   if(page&&page.length+word.length+1>limit){chunks.push(page);page=word;}else page+=(page?" ":"")+word;
  }
  if(page)chunks.push(page);
  return chunks.map(text=>({...line,text}));
 });
}
export function briefingSpeech(topic:Topic,run:number,hero:string,presenterX:number,heroX:number):DialogueLine[]{
 const s=MISSION_SCENARIOS[topic],variant=getMissionVariant(run);
 const speech=topic==="variables"?`Aiutami, per favore! Ho preso ${variant.guided.qty} ${variant.guided.label} da €${money(variant.guided.price)} l'una, ma sullo scontrino compare soltanto il prezzo di una. La cassa non tiene conto della quantità! E se sbagliasse anche il resto della spesa?`:topic==="conditions"?"Il sistema ordina teste di ricambio anche quando il magazzino ne è pieno! E i clienti ricevono sconti a caso. Abbiamo cento teste e neanche una regola che funzioni.":topic==="cycles"?"Numerano i pezzi a mano, perdono il conto e scartano piante perfette. Puoi automatizzare la verifica del lotto?":s.problem;
 const reply=topic==="variables"?"Ci penso io! Devo capire come conservare i dati dei prodotti e far calcolare il totale al programma.":topic==="conditions"?"Questa volta i dati non bastano. Il programma deve saper prendere decisioni.":topic==="cycles"?"Un ciclo per ripetere l'operazione senza perdere il conto. Ci penso io!":"Obiettivo: "+s.objective;
 return [{name:s.presenter.name,text:speech,actor:"presenter",x:presenterX},{name:hero,text:reply,actor:"hero",x:heroX}];
}
export function speechDuration(text:string){return Math.min(4200,Math.max(1700,text.length*36));}
