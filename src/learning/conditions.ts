import type { QuizExample, QuizQuestion } from "./missionLogic";
import { safeRun } from "./missionVariants";

export type Topic = "variables" | "conditions" | "cycles";
export const TOPIC_NAMES: Record<Topic,string> = {variables:"Variabili", conditions:"Condizioni", cycles:"Cicli"};
export const conditionThreshold = (run:number) => 4 + safeRun(run)%7;
export const discountThreshold = (run:number) => 20 + 5*(safeRun(run)%7);
type Case = { inputs: Record<string,number|boolean>; expected:string };
export function stockCases(run:number):Case[] {
  const limit=conditionThreshold(run);
  return [limit-1,limit,limit+2,0].map(quantita=>({inputs:{quantita},expected:quantita<limit?"RIORDINA":"OK"}));
}
export function checkoutCases(run:number):Case[] {
  const limit=discountThreshold(run);
  return [
    {totale:-1,tessera:true},{totale:0,tessera:true},{totale:limit-1,tessera:true},
    {totale:limit,tessera:true},{totale:limit+3,tessera:false},{totale:limit+5,tessera:true}
  ].map(inputs=>({inputs,expected:inputs.totale<0?"ERRORE":inputs.totale>=limit&&inputs.tessera?"SCONTO":"NORMALE"}));
}
export const conditionGuidedCode = (run:number) => [
  "scorta = "+(conditionThreshold(run)-1),
  "if scorta < "+conditionThreshold(run)+":",
  '    print("RIORDINA")',
  "else:",
  '    print("OK")'
].join("\n");
export const expectedCaseOutput = (cases:Case[])=>cases.map(c=>c.expected).join("\n");
export const matchesCaseOutput = (output:string,cases:Case[])=>output.trim().replace(/\r/g,"")===expectedCaseOutput(cases);
// Use a fresh Python namespace each time, so earlier inputs and state cannot leak.
export function conditionCaseProgram(code:string,cases:Case[]):string {
  const literal=(v:number|boolean)=>typeof v==="boolean"?(v?"True":"False"):String(v);
  return cases.map(({inputs})=>{
    const namespace="{"+Object.entries(inputs).map(([k,v])=>JSON.stringify(k)+": "+literal(v)).join(", ")+"}";
    return "exec("+JSON.stringify(code)+", "+namespace+")";
  }).join("\n");
}
export function conditionsQuestions(run:number,attempt:number):QuizQuestion[] {
  const seed=(safeRun(run)%997)*17+(safeRun(attempt)%997)*7;
  const n=3+seed%9, b=n+2;
  const q=(question:string,correct:string,wrong:string[],explanation:string,index:number,example?:QuizExample):QuizQuestion=>{
    const options=[correct,...wrong], shift=(seed+index*3)%4;
    return {question, options:options.slice(shift).concat(options.slice(0,shift)),correctIndex:(4-shift)%4,explanation,example,difficulty:(["Base","Intermedio","Applicazione","Avanzato"] as const)[Math.floor(index/5)]};
  };
  return [
    q("Quale parola chiave introduce una decisione?", "if", ["def","for","print"],"if esegue un blocco soltanto se la sua condizione è vera.",0),
    q("Quale operatore verifica l'uguaglianza?", "==", ["=",">","!="],"== confronta due valori; = assegna un valore.",1),
    q("Quale condizione vale True?", n+" < "+b,[n+" > "+b,n+" == "+b,n+" >= "+b],"Il numero "+n+" è minore di "+b+".",2,{expression:n+" < "+b,result:"True"}),
    q("Dopo una condizione if, quale simbolo è necessario?",":",[";",".","="],"I due punti introducono il blocco indentato.",3),
    q("Quando si esegue il blocco else?","Quando le condizioni precedenti sono false",["Sempre","Solo se if è vero","Prima di if"],"else gestisce il caso alternativo.",4),
    q("Che cosa restituisce "+n+" != "+b+"?","True",["False","None","Errore"],"!= significa diverso da; i due valori sono diversi.",5,{expression:n+" != "+b,result:"True"}),
    q("Che cosa completa una condizione alternativa prima di else?","elif",["elseif","otherwise","then"],"elif significa altrimenti se e verifica un'altra condizione.",6),
    q("Quale condizione include anche il valore "+n+"?","scorta >= "+n,["scorta > "+n,"scorta != "+n,"scorta < "+n]," >= comprende l'uguaglianza.",7),
    q("Che cosa vale True and False?","False",["True","None","1"],"and è vero soltanto quando entrambi gli operandi sono veri.",8,{expression:"True and False",result:"False"}),
    q("Cosa vale not True?","False",["True","None","Errore"],"not inverte un valore booleano.",9,{expression:"not True",result:"False"}),
    q("Scorta = "+n+". Riordina solo se scorta < "+b+". Quale esito?","RIORDINA",["OK","SCONTO","ERRORE"],"La condizione è vera perché "+n+" è inferiore a "+b+".",10,{expression:n+" < "+b,result:"True"}),
    q("Scorta = "+n+". Riordina se scorta < "+n+". Quale esito?","OK",["RIORDINA","ENTRAMBI","Errore"],"Il simbolo < significa strettamente minore. Poiché scorta e soglia sono entrambe "+n+", il confronto è falso: il riordino non parte.",11,{expression:n+" < "+n,result:"False"}),
    q("La tessera o un coupon bastano per accedere. Quale operatore?", "or", ["and","not","=="],"or è vero se almeno un requisito è vero.",12),
    q("Il cliente ha tessera=True e totale="+n+". Sconto se tessera and totale >= "+b+". Sconto?","No",["Sì","Sempre","Errore"],"La tessera è valida, ma il totale non raggiunge la soglia.",13,{expression:"True and "+n+" >= "+b,result:"False"}),
    q("Come rendi una quantità negativa un errore?","if quantita < 0:",["if quantita > 0:","if quantita = 0:","if quantita != 0:"],"Una quantità negativa è inferiore a zero.",14),
    q("Con x="+n+", if x >= "+n+" stampa A; elif x > 0 stampa B; else C. Cosa stampa?","A",["B","C","A e B"],"In una catena if/elif/else viene eseguito il primo ramo vero.",15),
    q("Se x="+n+", quale espressione è vera?","0 < x < "+b,["x > "+b+" and x < 0","not (x > 0)","x == "+b],"Il confronto concatenato verifica entrambi i limiti.",16,{expression:"0 < "+n+" < "+b,result:"True"}),
    q("Sconto se totale >= "+b+" e tessera; totale="+b+", tessera=True. Quale esito?","SCONTO",["NORMALE","ERRORE","Nessun output"],"La soglia è inclusiva e la tessera è vera.",17,{expression:b+" >= "+b+" and True",result:"True"}),
    q("Perché controllare il totale negativo prima dello sconto?", "Per non trattare un totale non valido come una spesa normale",["Per velocizzare il monitor","Per evitare di usare variabili","Per stampare due risultati"],"I casi non validi vanno gestiti prima delle regole normali.",18),
    q("Un programma stampa RIORDINA anche quando scorta="+n+" e soglia="+n+". Deve riordinare solo sotto soglia: quale correzione?", "Usa scorta < soglia",["Usa scorta <= soglia","Usa scorta == soglia","Usa scorta >= soglia"],"Il confronto stretto < esclude esattamente la soglia.",19)
  ];
}
