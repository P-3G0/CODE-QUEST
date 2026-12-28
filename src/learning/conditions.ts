import { ALL_EXTRA_TOPICS, type AllExtraTopic } from "./pythonModules";
import type { QuizExample, QuizQuestion } from "./missionLogic";
import { safeRun } from "./missionVariants";

export type Topic = "variables" | "conditions" | "cycles" | AllExtraTopic;
export const TOPIC_NAMES: Record<Topic,string> = {variables:"Variabili", conditions:"Condizioni", cycles:"Cicli", ...Object.fromEntries(ALL_EXTRA_TOPICS.map(m=>[m.id,m.name]))} as Record<Topic,string>;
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
  const q=(question:string,correct:string,wrong:string[],explanation:string,index:number,example?:QuizExample,code?:string):QuizQuestion=>{
    const options=[correct,...wrong], shift=(seed+index*3)%4;
    return {question, code, options:options.slice(shift).concat(options.slice(0,shift)),correctIndex:(4-shift)%4,explanation,example,difficulty:(["Base","Intermedio","Applicazione","Avanzato"] as const)[Math.floor(index/5)]};
  };
  return [
    q("Quale parola chiave introduce una decisione?", "if", ["def","for","print"],"`if` esegue il blocco solo quando la condizione vale `True`.",0),
    q("Quale operatore verifica l'uguaglianza?", "==", ["=",">","!="],"`==` confronta due valori.\n`=` assegna un valore.",1),
    q("Quale condizione vale True?", n+" < "+b,[n+" > "+b,n+" == "+b,n+" >= "+b],"Il numero "+n+" è minore di "+b+".",2,{expression:n+" < "+b,result:"True"}),
    q("Dopo una condizione if, quale simbolo è necessario?",":",[";",".","="],"I due punti introducono il blocco indentato.",3),
    q("Quando si esegue il blocco else?","Quando le condizioni precedenti sono false",["Sempre","Solo se if è vero","Prima di if"],"else gestisce il caso alternativo.",4),
    q("Confronto: `"+n+" != "+b+"`\n\nQuale valore logico restituisce il confronto?","True",["False","None","Errore"],"`!=` significa diverso da.\nI due valori sono diversi, quindi il risultato è `True`.",5,{expression:n+" != "+b,result:"True"}),
    q("Quale parola chiave introduce una condizione alternativa tra `if` ed `else`?","elif",["elseif","otherwise","then"],"`elif` significa altrimenti se.\nVerifica un'altra condizione solo se le precedenti sono false.",6),
    q("La scorta deve essere almeno "+n+" unità, soglia inclusa.\n\nQuale condizione verifica questa regola?","scorta >= "+n,["scorta > "+n,"scorta != "+n,"scorta < "+n],"`>=` significa maggiore o uguale.\nInclude anche il valore esatto della soglia.",7),
    q("Quale valore logico restituisce l’espressione `True and False`?","False",["True","None","1"],"`and` richiede che entrambe le condizioni siano vere.\nSe una è falsa, il risultato è `False`.",8,{expression:"True and False",result:"False"}),
    q("Quale valore logico restituisce l’espressione `not True`?","False",["True","None","Errore"],"`not` inverte il valore logico.\n`True` diventa `False`.",9,{expression:"not True",result:"False"}),
    q("Dati di magazzino:\n`scorta = "+n+"`\n`soglia = "+b+"`\n\nRegola: RIORDINA se `scorta < soglia`, altrimenti OK.\n\nQuale esito deve restituire il programma?","RIORDINA",["OK","SCONTO","ERRORE"],"La condizione è vera perché "+n+" è inferiore a "+b+".",10,{expression:n+" < "+b,result:"True"}),
    q("Dati di magazzino:\n`scorta = "+n+"`\n`soglia = "+n+"`\n\nRegola: RIORDINA se `scorta < soglia`, altrimenti OK.\n\nQuale esito deve restituire il programma?","OK",["RIORDINA","ENTRAMBI","Errore"],"Il simbolo `<` significa strettamente minore.\nScorta e soglia sono entrambe "+n+". Il confronto è falso.\nIl riordino non parte.",11,{expression:n+" < "+n,result:"False"}),
    q("Il cliente può accedere se ha una tessera valida O un coupon valido: basta uno dei due requisiti.\n\nQuale operatore logico devi usare?", "or", ["and","not","=="],"`or` è vero se almeno un requisito è vero.",12),
    q("Dati del cliente:\n`tessera = True`\n`totale = "+n+"`\n\nRegola: lo sconto si applica se la tessera è valida E il totale è almeno "+b+" (`and`).\n\nIl cliente ha diritto allo sconto?","No",["Sì","Sempre","Errore"],"La tessera è valida.\nIl totale è sotto la soglia.\n`and` richiede entrambe le condizioni vere.",13,{expression:"True and "+n+" >= "+b,result:"False"}),
    q("Le quantità negative non sono valide.\n\nQuale istruzione if permette di intercettare una quantità inferiore a zero?","if quantita < 0:",["if quantita > 0:","if quantita = 0:","if quantita != 0:"],"Una quantità negativa è inferiore a zero.",14),
    q("Cosa stampa questo programma?","A",["B","C","A e B"],"`if` è vero.\nPython esegue il primo ramo valido e salta `elif` ed `else`.",15,undefined,"x = "+n+"\nif x >= "+n+":\n    print('A')\nelif x > 0:\n    print('B')\nelse:\n    print('C')"),
    q("Dato iniziale: `x = "+n+"`\n\nQuale espressione restituisce `True`?","0 < x < "+b,["x > "+b+" and x < 0","not (x > 0)","x == "+b],"Il confronto concatenato verifica entrambi i limiti.",16,{expression:"0 < "+n+" < "+b,result:"True"}),
    q("Regola: SCONTO se il totale raggiunge almeno la soglia E la tessera è valida. In caso contrario: NORMALE.\n\nQuale esito deve restituire il programma per i dati riportati qui sotto?","SCONTO",["NORMALE","ERRORE","Nessun output"],"La soglia è inclusiva (`>=`).\nLa tessera è valida.\nEntrambe le condizioni sono vere.",17,{expression:b+" >= "+b+" and True",result:"True"},"totale = "+b+"\ntessera = True\nsoglia = "+b+""),
    q("Perché controllare il totale negativo prima dello sconto?", "Per non trattare un totale non valido come una spesa normale",["Per velocizzare il monitor","Per evitare di usare variabili","Per stampare due risultati"],"I casi non validi vanno gestiti prima delle regole normali.",18),
    q("Dati di magazzino:\n`scorta = "+n+"`\n`soglia = "+n+"`\n\nIl programma stampa RIORDINA, ma deve riordinare solo se la scorta è strettamente inferiore alla soglia.\n\nQuale confronto corregge l’errore?", "Usa scorta < soglia",["Usa scorta <= soglia","Usa scorta == soglia","Usa scorta >= soglia"],"Il confronto stretto < esclude esattamente la soglia.",19)
  ];
}

