import type { CharacterId } from "../game/characters";
import type { Topic } from "./conditions";
import { TOPIC_ORDER, type Practice } from "./pythonModules";
import { questionsForTopic } from "./questionBank";
import { safeRun } from "./missionVariants";
import type { QuizQuestion } from "./missionLogic";

import { EXAM_LENGTH,EXAM_PASS,EXAM_VERSION } from "./examRules";
export { EXAM_LENGTH,EXAM_PASS,EXAM_XP,EXAM_VERSION } from "./examRules";
export type ExamQuestion=QuizQuestion & {topic:Topic};
export type ExamCertificate={version:1;score:number;total:number;passedAt:string};
export type ExamDraft={version:1;attempt:number;answers:number[];code:string};
export function examQuestions(attempt:number):ExamQuestion[]{
 const n=safeRun(attempt);
 // Sample every single topic twice, once from the first two difficulty
 // groups and once from the last two. Rotate the route on each attempt.
 const ordered=[...TOPIC_ORDER.slice(n%TOPIC_ORDER.length),...TOPIC_ORDER.slice(0,n%TOPIC_ORDER.length)];
 const sets=ordered.map((topic,i)=>({topic,q:questionsForTopic(topic,n+17,n+13+i,2)}));
 return [...sets.map(({topic,q},i)=>({...q[(n+i*3)%10],topic})),...sets.map(({topic,q},i)=>({...q[10+(n+i*7)%10],topic}))];
}
export function examScore(answers:readonly number[],questions:readonly ExamQuestion[]){
 return answers.reduce((sum,a,i)=>sum+Number(a===questions[i]?.correctIndex),0);
}
export function passedExamTheory(answers:readonly number[],questions:readonly ExamQuestion[]){
 return answers.length===EXAM_LENGTH&&questions.length===EXAM_LENGTH&&examScore(answers,questions)>=EXAM_PASS;
}
const key=(id:CharacterId)=>"code-quest:python-final:v1:"+id;
export function readExamCertificate(id:CharacterId):ExamCertificate|null{
 try{const c=JSON.parse(localStorage.getItem(key(id))??"null") as ExamCertificate|null;
 return c?.version===EXAM_VERSION&&Number.isInteger(c.score)&&c.score>=EXAM_PASS&&c.score<=EXAM_LENGTH&&c.total===EXAM_LENGTH&&typeof c.passedAt==="string"&&Number.isFinite(Date.parse(c.passedAt))?c:null;}catch{return null;}
}
export function saveExamCertificate(id:CharacterId,score:number):ExamCertificate|null{
 const existing=readExamCertificate(id);
 if(existing)return existing;
 if(!Number.isInteger(score)||score<EXAM_PASS||score>EXAM_LENGTH)return null;
 try{const c:ExamCertificate={version:EXAM_VERSION,score,total:EXAM_LENGTH,passedAt:new Date().toISOString()};localStorage.setItem(key(id),JSON.stringify(c));return readExamCertificate(id);}catch{return null;}
}
export const emptyExamDraft=(attempt=0):ExamDraft=>({version:EXAM_VERSION,attempt,answers:[],code:""});
export function readExamDraft(id:CharacterId):ExamDraft{
 try{const d=JSON.parse(localStorage.getItem(key(id)+":draft")??"null") as ExamDraft|null;
 if(d?.version===EXAM_VERSION&&Number.isSafeInteger(d.attempt)&&d.attempt>=0&&Array.isArray(d.answers)&&d.answers.length<=EXAM_LENGTH&&d.answers.every(a=>Number.isInteger(a)&&a>=0&&a<4)&&typeof d.code==="string")return d;}catch{/* storage unavailable */}
 return emptyExamDraft();
}
export function saveExamDraft(id:CharacterId,d:ExamDraft):boolean{try{localStorage.setItem(key(id)+":draft",JSON.stringify(d));return true;}catch{return false;}}

type Entry=[string,string,string];
export function finalPractice(attempt:number):Practice{
 const n=2+safeRun(attempt)%23;
 const datasets:Entry[][]=[
 [["A",String(n),"125"],["B","1","200"],["A","2","50"]],
 [],[["A","0","500"],["B","2","0"]],[["A","no","100"],["B","2","xx"],["C","-1","300"]],
 [["B","3","100"],["A","3","100"]],[["B","4","50"],["A","2","70"],["B","3","40"]],
 [["Z","1","1"],["X","2","400"],["Z","-3","100"],["A","3","200"]],
 [["B",String(n+3),"17"],["A","0","0"],["C","1","40"],["C","TEST","0"]],
 [["Q","2","50"],["A","1","100"],["C","10","10"],["Q","0","10"]],
 [["C","2","100"],["B","1","101"],["C","3","100"],["A","not","4"],["Z","4","-1"]]
 ];
 const cases=datasets.map(rows=>{
  const totals:Record<string,number>={};let valid=0,invalid=0,total=0;
  for(const [area,qty,price] of rows){
   if(!/^\d+$/.test(qty)||!/^\d+$/.test(price)){invalid++;continue;}
   const sum=Number(qty)*Number(price);valid++;total+=sum;totals[area]=(totals[area]??0)+sum;
  }
  const max=Object.keys(totals).sort((a,b)=>totals[b]-totals[a]||a.localeCompare(b))[0]??"NESSUNO";
  const csv="reparto,quantita,prezzo\n"+rows.map(row=>row.join(",")).join("\n")+"\n";
  return {setup:"with open('ordini.csv','w',encoding='utf-8') as f:\n    f.write("+JSON.stringify(csv)+")",expected:valid+" "+invalid+" "+total+" "+max};
 });
 return {
  title:"Esame pratico · Il registro ordini impossibili",
  objective:"Produci un riepilogo affidabile leggendo il CSV degli ordini. Il programma deve funzionare con dati nuovi e non validi.",
  data:["Il file virtuale ordini.csv contiene le colonne reparto, quantita, prezzo.","Il prezzo unitario è espresso in centesimi. Quantità e prezzo devono essere interi non negativi. I reparti sono lettere maiuscole.","Il file può essere vuoto o contenere righe errate. Non riscrivere il file in ingresso."],
  steps:["Importa csv e leggi ordini.csv con csv.DictReader e with open().","Definisci una classe Ordine con quantità e prezzo e un metodo che restituisce il subtotale (quantità × prezzo).","Definisci una funzione di validazione che converte i valori con int() e gestisce ValueError. Scarta anche i negativi.","Conta righe valide ed errate. Accumula il totale in centesimi e i subtotali per reparto in un dizionario.","Identifica il reparto con il maggior totale. Scorri i reparti in ordine alfabetico con sorted(reparti). Aggiorna il migliore soltanto se il totale aumenta. Se non ci sono righe valide usa NESSUNO.","Stampa esattamente i quattro risultati su una sola riga."],
  output:"Quattro campi separati da uno spazio: VALIDI ERRATI TOTALE REPARTO. Esempio: A,2,100 e B,1,50 producono 2 0 250 A.",
  required:["node:Import","node:With","call:open","attr:DictReader","node:ClassDef","node:FunctionDef","node:Return","node:Try","name:ValueError","call:int","node:For","node:If","node:Dict","call:print"],
  solution:`import csv
class Ordine:
    def __init__(self, q, p):
        self.q = q
        self.p = p
    def subtotale(self):
        return self.q * self.p
def valida(r):
    try:
        q = int(r["quantita"])
        p = int(r["prezzo"])
    except ValueError:
        return None
    if q < 0 or p < 0:
        return None
    return Ordine(q, p)
validi = 0
errati = 0
totale = 0
reparti = {}
with open("ordini.csv", encoding="utf-8") as f:
    for r in csv.DictReader(f):
        o = valida(r)
        if o is None:
            errati += 1
            continue
        validi += 1
        val = o.subtotale()
        totale += val
        rep = r["reparto"]
        reparti[rep] = reparti.get(rep, 0) + val
vincitore = sorted(reparti, key=lambda x: (-reparti[x], x))[0] if reparti else "NESSUNO"
print(validi, errati, totale, vincitore)`,
  cases
 };
}
