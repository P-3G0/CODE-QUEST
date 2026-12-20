import type { QuizExample, QuizQuestion } from "./missionLogic";
import { safeRun } from "./missionVariants";

export const cycleBatch = (run: number) => 4 + safeRun(run)%5;
export const cyclesGuidedCode = (run:number) => [
  "lotto = "+cycleBatch(run),
  "contati = 0",
  "for numero in range(lotto):",
  "    contati = contati + 1",
  "print(contati)"
].join("\n");
export const cycleSumCases = (run:number) => [0,1,cycleBatch(run),cycleBatch(run)+3].map(lotto=>({inputs:{lotto},expected:String(lotto*(lotto+1)/2)}));
export const cycleDefectCases = (run:number) => [
  {lotto:0,passo:2},{lotto:1,passo:2},{lotto:6,passo:2},{lotto:7,passo:3},
  {lotto:cycleBatch(run)+5,passo:4},{lotto:3,passo:1}
].map(inputs=>({inputs,expected:String(Math.floor(inputs.lotto/inputs.passo))}));
export function usesLoop(code:string){return /^\s*for\s+[A-Za-z_]\w*\s+in\s+range\s*\(/m.test(code)&&/\bprint\s*\(/.test(code);}
export function cyclesQuestions(run:number,attempt:number):QuizQuestion[]{
  const seed=safeRun(run)*17+safeRun(attempt)*7;
  const n=3+seed%9, m=n+2;
  const q=(question:string,correct:string,wrong:string[],explanation:string,index:number,example?:QuizExample,code?:string):QuizQuestion=>{
    const options=[correct,...wrong], shift=(seed+index*3)%4;
    return {question, code, options:options.slice(shift).concat(options.slice(0,shift)),correctIndex:(4-shift)%4,explanation,example,difficulty:(["Base","Intermedio","Applicazione","Avanzato"] as const)[Math.floor(index/5)]};
  };
  return [
    q("Quale parola chiave ripete un blocco per ogni valore?", "for", ["if","def","else"],"for percorre una sequenza ripetendo il blocco indentato.",0),
    q("Quali numeri genera range("+n+")?", "Da 0 a "+(n-1),["Da 1 a "+n,"Solo "+n,"Da 0 a "+n],"`range(n)` parte da 0.\nIl limite finale n è escluso.",1,{expression:"list(range("+n+"))",result:"["+Array.from({length:n},(_,i)=>i).join(", ")+"]"}),
    q("Quale simbolo chiude la riga for?", ":",[";",".","="],"I due punti introducono il blocco.",2),
    q("Come indichi le istruzioni da ripetere?", "Con l'indentazione",["Con le virgolette","Con una virgola","Con #"],"Le istruzioni indentate formano il corpo del ciclo.",3),
    q("Quante volte gira for i in range("+n+")?",String(n),[String(n-1),String(n+1),"0"],"range(n) genera esattamente n valori.",4,{expression:"len(range("+n+"))",result:String(n)}),
    q("Qual è l'ultimo numero di range(1, "+m+")?",String(m-1),[String(m),"0","1"],"Il limite finale è escluso.",5),
    q("Quale range genera da 1 a "+n+" inclusi?","range(1, "+(n+1)+")",["range("+n+")","range(1, "+n+")","range(0, "+n+")"],"Aggiungi 1 al limite finale per includere n.",6),
    q("A cosa serve un accumulatore?","A sommare risultati progressivamente",["A cancellare i dati","A interrompere sempre il ciclo","A importare librerie"],"Inizializza l'accumulatore prima del ciclo.\nAggiornalo a ogni iterazione.",7),
    q("total parte da 0. In "+n+" giri aggiungi 2 ogni volta. Quanto vale total?",String(2*n),[String(n),String(2*n+1),String(2*n-1)],"Ogni giro aggiunge 2, quindi "+n+" × 2.",8,{expression:n+" * 2",result:String(n*2)}),
    q("Che cosa stampa print(i) nel corpo di un for range(3)?","0, 1, 2 su righe diverse",["1, 2, 3","3","0, 1, 2, 3"],"print viene eseguito una volta per valore.",9),
    q("Con range(0) quante iterazioni avvengono?","0",["1","2","Infinite"],"`range(0)` è vuoto.\nIl corpo non viene eseguito.",10,{expression:"list(range(0))",result:"[]"}),
    q("Dove inizializzi totale = 0 per sommare tutto?","Prima del ciclo",["Dentro ogni iterazione","Dopo il ciclo","In print"],"Inizializza prima del ciclo.\nAzzerare l'accumulatore a ogni giro fa perdere il totale precedente.",11),
    q("Quale operatore calcola il resto di una divisione?","%",["/","*","+"],"`%` restituisce il resto della divisione.\n`6 % 3` vale 0.",12,{expression:"6 % 3",result:"0"}),
    q("Come riconosci un numero pari?","i % 2 == 0",["i / 2 == 0","i % 2 == 1","i == 2"],"I numeri pari sono divisibili per 2 senza resto.",13,{expression:"8 % 2 == 0",result:"True"}),
    q("Dove metti print(totale) per stampare solo il totale finale?","Dopo il ciclo, senza indentazione",["Dentro ogni giro","Prima di inizializzare","Nella condizione"],"Fuori dal ciclo viene eseguito una sola volta, dopo la somma.",14),
    q("Somma degli interi da 1 a "+n+" inclusi?",String(n*(n+1)/2),[String(n*(n+1)/2-1),String(n*(n+1)/2+1),String(n*(n+1)/2+2)],"Il totale è la somma 1 + 2 + … + "+n+".",15,{expression:"sum(range(1, "+(n+1)+"))",result:String(n*(n+1)/2)}),
    q("Come visitare solo le posizioni multiple di 3 tra 1 e "+m+"?","for i in range(1, "+(m+1)+"): poi if i % 3 == 0",["if i == 3 soltanto","for i in range("+m+"): sempre","if i % 3 == 1"],"`for` visita le posizioni.\n`if` seleziona quelle con resto zero.",16),
    q("Quanto vale contati alla fine del ciclo?","contati vale 4",["contati vale 3","contati vale 0","Errore"],"Il ciclo esegue quattro iterazioni.\nIl contatore aumenta di 1 a ogni giro.",17,undefined,"contati = 0\nfor i in range(4):\n    contati = contati + 1"),
    q("Un lotto ha "+m+" pezzi. Uno difettoso ogni 2 posizioni (2,4,…). Quanti difetti?",String(Math.floor(m/2)),[String(Math.floor(m/2)+1),String(Math.floor(m/2)+2),String(m)],"Si contano i multipli positivi di 2 fino a "+m+".",18),
    q("Perché provare un lotto vuoto?", "Per verificare che il totale resti zero",["Per rendere il codice più lento","Per evitare i cicli","Per stampare sempre uno"],"`range(0)` non esegue il ciclo.\nIl contatore deve restare al valore iniziale 0.",19)
  ];
}
