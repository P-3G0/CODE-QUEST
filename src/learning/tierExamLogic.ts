import type { CharacterId } from "../game/characters";
import { ALL_TOPIC_ORDER, type Practice } from "./pythonModules";
import { questionsForTopic } from "./questionBank";
import { type ExamQuestion,type ExamCertificate,type ExamDraft,emptyExamDraft } from "./finalExamLogic";
import { TIER_TOPICS,TIER_LENGTH,TIER_PASS,type TierExamId } from "./tierExamRules";
const key=(id:CharacterId,t:TierExamId)=>"code-quest:python-tier:v1:"+t+":"+id;
export function readTierCertificate(id:CharacterId,t:TierExamId):ExamCertificate|null{
 try{const c=JSON.parse(localStorage.getItem(key(id,t))??"null") as ExamCertificate|null;
 return c?.version===1&&Number.isInteger(c.score)&&c.score>=TIER_PASS(t)&&c.score<=TIER_LENGTH(t)&&c.total===TIER_LENGTH(t)&&Number.isFinite(Date.parse(c.passedAt))?c:null;}catch{return null;}
}
export function saveTierCertificate(id:CharacterId,t:TierExamId,score:number):ExamCertificate|null{
 if(readTierCertificate(id,t))return readTierCertificate(id,t);
 if(!Number.isInteger(score)||score<TIER_PASS(t)||score>TIER_LENGTH(t))return null;
 try{localStorage.setItem(key(id,t),JSON.stringify({version:1,score,total:TIER_LENGTH(t),passedAt:new Date().toISOString()}));return readTierCertificate(id,t);}catch{return null;}
}
export function readTierDraft(id:CharacterId,t:TierExamId):ExamDraft{
 try{const d=JSON.parse(localStorage.getItem(key(id,t)+":draft")??"null") as ExamDraft|null;
 if(d?.version===1&&Number.isSafeInteger(d.attempt)&&d.attempt>=0&&Array.isArray(d.answers)&&d.answers.length<=TIER_LENGTH(t)&&d.answers.every(a=>Number.isInteger(a)&&a>=0&&a<4)&&typeof d.code==="string")return d;}catch{}
 return emptyExamDraft();
}
export function saveTierDraft(id:CharacterId,t:TierExamId,d:ExamDraft){try{localStorage.setItem(key(id,t)+":draft",JSON.stringify(d));return true;}catch{return false;}}
export function tierQuestions(t:TierExamId,attempt:number):ExamQuestion[]{
 const topics=t==="general"?ALL_TOPIC_ORDER:TIER_TOPICS[t];
 return Array.from({length:TIER_LENGTH(t)},(_,i)=>{
 const topic=topics[(i+attempt)%topics.length];
 const qs=questionsForTopic(topic,attempt+33,attempt+11);
 return {...qs[(Math.floor(i/topics.length)*5+i*3+attempt)%20],topic};
 });
}
export function tierPractice(t:TierExamId,attempt:number):Practice{
 const n=3+Math.max(0,attempt)%17;
 const rows=[[n,-1,n+1,n],[],[0],[1,1,1],[-3,-2], [n+8,2], [n+1,-4,0],[n-1,n+2], [2,0,2],[n,-n,n+4]];
 const q=(v:unknown)=>JSON.stringify(v);
 if(t==="intermediate"){
  return {title:"Archivio dei servizi validi",objective:"Leggi un archivio JSON, conserva soltanto codici validi e quantità positive, poi stampa il totale.",data:["archivio: una stringa JSON contenente oggetti con codice e q.","Un codice valido è formato da AB seguito da due cifre."],steps:["Decodifica con json.loads.","Usa re.fullmatch e una list comprehension.","Somma le quantità selezionate."],output:"Un numero intero.",required:["node:ListComp","attr:loads","attr:fullmatch","call:sum","call:print"],solution:"import json,re\ndati=json.loads(archivio)\nvalidi=[x['q'] for x in dati if re.fullmatch(r'AB\\d{2}',x['codice']) and x['q']>0]\nprint(sum(validi))",cases:rows.map((r,j)=>{const a=r.map((v,i)=>({codice:i%3===2?"ERR":"AB"+String((j+i)%100).padStart(2,"0"),q:v}));return {setup:"archivio="+q(q(a)),expected:String(a.filter(x=>x.codice!=="ERR"&&x.q>0).reduce((s,x)=>s+x.q,0))}})};
 }
 if(t==="advanced"){
  return {title:"Incassi del deposito",objective:"Registra gli incassi validi con SQLite e crea un riepilogo verificabile.",data:["valori: lista di interi.","Gli incassi validi sono positivi."],steps:["Crea una classe Registro con metodo aggiungi.","Apri una connessione SQLite :memory: e crea una tabella.","Aggiungi i valori positivi con un parametro SQL.","Usa COUNT e SUM, convertendo NULL in 0."],output:"Conteggio e totale separati da uno spazio.",required:["node:ClassDef","node:FunctionDef","attr:connect","attr:execute","attr:fetchone","call:print"],solution:"import sqlite3\nclass Registro:\n    def __init__(self):\n        self.db=sqlite3.connect(':memory:')\n        self.db.execute('CREATE TABLE incassi (q INTEGER)')\n    def aggiungi(self,x):\n        if x>0: self.db.execute('INSERT INTO incassi VALUES (?)',(x,))\nr=Registro()\nfor x in valori: r.aggiungi(x)\na,b=r.db.execute('SELECT COUNT(*), COALESCE(SUM(q),0) FROM incassi').fetchone()\nprint(a,b)\nr.db.close()",cases:rows.map(r=>{const a=r.filter(x=>x>0);return {setup:"valori="+q(r),expected:a.length+" "+a.reduce((s,x)=>s+x,0)}})};
 }
 if(t==="expert"){
  return {title:"Controlli concorrenti",objective:"Genera i valori validi, elaborali con coroutine e applica un decoratore di trasformazione.",data:["valori: lista di interi.","Valori negativi: da scartare."],steps:["Crea un generatore con yield.","Definisci un decoratore che somma 1 al risultato di una coroutine.","Annota la funzione e usa await e asyncio.gather.","Stampa la somma dei quadrati incrementati."],output:"Un intero.",required:["node:Yield","node:AsyncFunctionDef","node:Await","attr:gather","call:sum","call:print"],async:true,solution:"import asyncio\ndef validi(xs):\n    for x in xs:\n        if x>=0: yield x\ndef incrementa(f):\n    async def wrapper(x):\n        return (await f(x))+1\n    return wrapper\n@incrementa\nasync def quadrato(x:int)->int:\n    await asyncio.sleep(0)\n    return x*x\nr=await asyncio.gather(*(quadrato(x) for x in validi(valori)))\nprint(sum(r))",cases:rows.map(r=>({setup:"valori="+q(r),expected:String(r.filter(x=>x>=0).reduce((s,x)=>s+x*x+1,0))}))};
 }
 return {title:"Boss generale · Centrale dei mondi",objective:"Realizza la pipeline completa: decodifica JSON, valida codici, elabora in asincrono e registra i risultati nel database.",data:["archivio: JSON con codice e q.","Codici validi AB + due cifre. Quantità positive."],steps:["Decodifica il JSON e seleziona i record validi con regex.","Crea una coroutine annotata che raddoppia la quantità.","Usa asyncio.gather per elaborare tutti i record.","Inserisci i risultati in SQLite usando parametri.","Stampa conteggio e totale, anche in assenza di record."],output:"Due interi separati da spazio.",required:["attr:loads","attr:fullmatch","node:ListComp","node:AsyncFunctionDef","node:Await","attr:gather","attr:execute","attr:fetchone","call:print"],async:true,solution:"import json,re,asyncio,sqlite3\ndati=json.loads(archivio)\na=[x['q'] for x in dati if re.fullmatch(r'AB\\d{2}',x['codice']) and x['q']>0]\nasync def calcola(x:int)->int:\n    await asyncio.sleep(0)\n    return x*2\nr=await asyncio.gather(*(calcola(x) for x in a))\ndb=sqlite3.connect(':memory:')\ndb.execute('CREATE TABLE risultati (q INTEGER)')\nfor x in r: db.execute('INSERT INTO risultati VALUES (?)',(x,))\nc,s=db.execute('SELECT COUNT(*), COALESCE(SUM(q),0) FROM risultati').fetchone()\nprint(c,s)\ndb.close()",cases:rows.map((r,j)=>{const a=r.map((v,i)=>({codice:i%3===2?"ERR":"AB"+String((j+i)%100).padStart(2,"0"),q:v}));const b=a.filter(x=>x.codice!=="ERR"&&x.q>0);return {setup:"archivio="+q(q(a)),expected:b.length+" "+b.reduce((s,x)=>s+x.q*2,0)}})};
}
