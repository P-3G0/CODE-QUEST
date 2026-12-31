import {revisedSqlQuestions} from "./sqlQuizV5";
import {sqlPuzzle,type QuizPuzzle} from "./quizPuzzles";
import { futureWorld } from "../game/futureWorlds";
import {diverseSqlQuestions,type SqlQuestionKind} from "./sqlQuestionBank";

export type SqlTask={prompt:string;query:string;ordered?:boolean};
export type SqlMission={id:string;topic:string;worldId:string;table:string;names:readonly string[];lesson:string;concepts:readonly [string,string,string,string][];tasks:readonly [SqlTask,SqlTask,SqlTask];award:string};
const task=(prompt:string,query:string,ordered=false):SqlTask=>({prompt,query,ordered});
const m=(id:string,topic:string,worldId:string,table:string,names:string[],lesson:string,concepts:SqlMission["concepts"],tasks:SqlMission["tasks"],award:string):SqlMission=>({id,topic,worldId,table,names,lesson,concepts,tasks,award});
export const SQL_MISSIONS: readonly SqlMission[]=[
m("select","SELECT e FROM","museo-dei-fossili-non-del-tutto-morti","reperti",["Teschio","Ammonite","Dente","Costola","Trilobite","Uovo"],"Un database contiene tabelle; ogni riga è un record e ogni colonna un attributo. SELECT sceglie le colonne, FROM indica la tabella. Non usare SELECT * se servono solo alcune colonne.",[
["Quale clausola seleziona le colonne?","SELECT","FROM","WHERE"],["Quale clausola indica la tabella?","FROM","SELECT","ORDER BY"],["Cosa rappresenta una riga?","Un record","Una tabella","Un tipo di dato"],["Cosa restituisce SELECT *?","Tutte le colonne","Una sola riga","Solo i numeri"],["Come separi due colonne in SELECT?", "Con una virgola","Con AND","Con un punto e virgola"]],
[task("Mostra id e nome di tutti i reperti.","SELECT id, nome FROM reperti"),task("Mostra nome e quantita dei reperti.","SELECT nome, quantita FROM reperti"),task("Mostra id, nome e valore, in questo ordine di colonne.","SELECT id, nome, valore FROM reperti")],"Tavoletta SELECT"),
m("where","WHERE, AND, OR e NULL","zoo-degli-umani-gestito-da-animali","recinti",["Recinto 1","Recinto 2","Recinto 3","Recinto 4","Recinto 5","Recinto 6"],"WHERE filtra le righe. AND richiede entrambe le condizioni; OR almeno una. Usa IS NULL per i valori mancanti, non = NULL. Le parentesi rendono esplicita la precedenza.",[
["Quale clausola filtra le righe?","WHERE","FROM","SELECT"],["Quando è vera A AND B?","Quando entrambe sono vere","Quando almeno una è vera","Sempre"],["Quando è vera A OR B?","Quando almeno una è vera","Solo se entrambe false","Mai"],["Come trovi i valori mancanti?","IS NULL","= NULL","<> NULL"],["A cosa serve >=?","Maggiore o uguale","Solo maggiore","Minore o uguale"]],
[task("Mostra nome e quantita dei recinti con quantita >= 4.","SELECT nome, quantita FROM recinti WHERE quantita >= 4"),task("Mostra id e nome dei recinti con stato = 'attivo' e quantita >= 3.","SELECT id, nome FROM recinti WHERE stato='attivo' AND quantita>=3"),task("Mostra nome e stato dei recinti con stato mancante oppure quantita < 3.","SELECT nome, stato FROM recinti WHERE stato IS NULL OR quantita<3")],"Filtro dei recinti"),
m("order","ORDER BY, DISTINCT e LIMIT","set-cinematografico","riprese",["Ciak A","Ciak B","Ciak C","Ciak D","Ciak E","Ciak F"],"ORDER BY ordina il risultato (ASC crescente, DESC decrescente). DISTINCT elimina duplicati dell'intera combinazione di colonne. LIMIT limita le righe; per un risultato prevedibile ordina prima.",[
["Come ordini dal più grande al più piccolo?","DESC","ASC","DISTINCT"],["Quale clausola elimina i duplicati?","DISTINCT","LIMIT","WHERE"],["Cosa fa LIMIT 3?","Restituisce al massimo 3 righe","Seleziona 3 colonne","Elimina 3 righe"],["L’ordine senza ORDER BY è garantito?","No","Sì, per nome","Sì, per id"],["Come risolvi una parità di valore?","Aggiungi una seconda colonna a ORDER BY","Usa DISTINCT","Usa WHERE"]],
[task("Mostra nome e valore ordinati per valore crescente, poi id crescente.","SELECT nome,valore FROM riprese ORDER BY valore ASC,id ASC",true),task("Mostra le categorie distinte (categoria_id), in ordine crescente, esclusi i NULL.","SELECT DISTINCT categoria_id FROM riprese WHERE categoria_id IS NOT NULL ORDER BY categoria_id",true),task("Mostra nome e valore delle tre riprese di valore maggiore; a parità usa id crescente.","SELECT nome,valore FROM riprese ORDER BY valore DESC,id ASC LIMIT 3",true)],"Ciak ordinato"),
m("functions","Calcoli, alias e funzioni","macelleria-vegetariana","ordini",["Carote","Melanzane","Tofu","Cavolo","Zucca","Piselli"],"Le espressioni SQL possono moltiplicare colonne e creare valori calcolati. AS assegna un alias. UPPER trasforma il testo in maiuscolo; COALESCE restituisce il primo valore non NULL.",[
["Come assegni un alias?","AS","WHERE","FROM"],["Quale funzione restituisce il primo valore non NULL?","COALESCE","COUNT","LOWER"],["Quale funzione rende il testo maiuscolo?","UPPER","ROUND","LENGTH"],["Come calcoli quantità per prezzo?","quantita * valore","quantita AND valore","quantita + valore"],["Un alias modifica la tabella originale?","No","Sì","Solo le chiavi"]],
[task("Mostra nome e quantita * valore come totale.","SELECT nome,quantita*valore AS totale FROM ordini"),task("Mostra nome in maiuscolo e stato, sostituendo NULL con 'mancante'.","SELECT UPPER(nome),COALESCE(stato,'mancante') FROM ordini"),task("Mostra nome e totale (quantita * valore) dei soli ordini con totale >= 30.","SELECT nome,quantita*valore FROM ordini WHERE quantita*valore>=30")],"Bilancia del calcolo"),
m("groups","COUNT, SUM, AVG e GROUP BY","far-west","conti",["Saloon","Emporio","Fabbro","Locanda","Telegrafo","Stalla"],"COUNT(*) conta le righe, COUNT(colonna) i valori non NULL. SUM somma, AVG calcola la media dei non NULL. GROUP BY crea un gruppo per ogni valore della colonna indicata.",[
["Quale funzione conta tutte le righe?","COUNT(*)","SUM(*)","AVG(*)"],["Quale funzione somma i valori?","SUM","COUNT","MAX"],["Quale funzione calcola la media?","AVG","SUM","MIN"],["A cosa serve GROUP BY?","A creare gruppi","A ordinare sempre","A eliminare tabelle"],["COUNT(stato) include i NULL?","No","Sì","Solo se zero"]],
[task("Mostra il numero totale di conti e la somma della quantita.","SELECT COUNT(*),SUM(quantita) FROM conti"),task("Mostra categoria_id e somma di quantita per ciascuna categoria, esclusi i NULL.","SELECT categoria_id,SUM(quantita) FROM conti WHERE categoria_id IS NOT NULL GROUP BY categoria_id"),task("Mostra categoria_id, numero di conti e somma di quantita per categoria (escludi NULL).","SELECT categoria_id,COUNT(*),SUM(quantita) FROM conti WHERE categoria_id IS NOT NULL GROUP BY categoria_id")],"Registro dello sceriffo"),
m("having","HAVING e filtri aggregati","boutique-cuccioli-pericolosi","adozioni",["Chihuahua","Iguana","Furetto","Piranha","Corvo","Riccio"],"WHERE agisce sulle righe prima del raggruppamento; HAVING agisce sui gruppi dopo GROUP BY. Per filtrare SUM o COUNT usa HAVING. Le due clausole possono convivere.",[
["Quale clausola filtra i gruppi?","HAVING","WHERE","FROM"],["Quale clausola filtra le righe prima del raggruppamento?","WHERE","HAVING","ORDER BY"],["Quale espressione trova gruppi con almeno 2 righe?","HAVING COUNT(*) >= 2","WHERE COUNT(*) >= 2","SELECT COUNT(*) < 2"],["Dove va HAVING?","Dopo GROUP BY","Prima di FROM","Prima di SELECT"],["È possibile usare WHERE e HAVING insieme?","Sì","No","Solo con LIMIT"]],
[task("Mostra categoria_id e numero di adozioni per categorie con almeno 2 righe; escludi NULL.","SELECT categoria_id,COUNT(*) FROM adozioni WHERE categoria_id IS NOT NULL GROUP BY categoria_id HAVING COUNT(*)>=2"),task("Mostra categoria_id e somma delle quantita, solo per categorie con somma >= 7; escludi NULL.","SELECT categoria_id,SUM(quantita) FROM adozioni WHERE categoria_id IS NOT NULL GROUP BY categoria_id HAVING SUM(quantita)>=7"),task("Mostra categoria_id e numero di adozioni attive, solo categorie con almeno 2 adozioni attive.","SELECT categoria_id,COUNT(*) FROM adozioni WHERE stato='attivo' AND categoria_id IS NOT NULL GROUP BY categoria_id HAVING COUNT(*)>=2")],"Sigillo HAVING"),
m("inner","INNER JOIN e chiavi","jurassic-pork","esemplari",["Porcosauro","Suinodonte","Grufosauro","Scrofodonte","Cinghialrex","Maialtrice"],"Le tabelle sono collegate tramite chiavi. INNER JOIN mantiene solo i record che hanno una corrispondenza in entrambe le tabelle. ON specifica la condizione; usa alias per distinguere colonne omonime.",[
["Quale join mantiene solo le corrispondenze?","INNER JOIN","LEFT JOIN","CROSS JOIN"],["Dove scrivi la relazione tra chiavi?","ON","HAVING","LIMIT"],["Quale colonna identifica univocamente una categoria?","categorie.id","categorie.nome","esemplari.quantita"],["Come distingui due colonne nome?","Alias della tabella, per esempio e.nome","Solo con DISTINCT","Con LIMIT"],["Un record senza categoria corrispondente compare in INNER JOIN?","No","Sì","Sempre due volte"]],
[task("Mostra nome esemplare e nome categoria per gli esemplari con categoria corrispondente.","SELECT e.nome,c.nome FROM esemplari e INNER JOIN categorie c ON e.categoria_id=c.id"),task("Mostra id esemplare e nome categoria per gli esemplari attivi con categoria corrispondente.","SELECT e.id,c.nome FROM esemplari e INNER JOIN categorie c ON e.categoria_id=c.id WHERE e.stato='attivo'"),task("Mostra nome categoria e somma quantita degli esemplari corrispondenti.","SELECT c.nome,SUM(e.quantita) FROM esemplari e INNER JOIN categorie c ON e.categoria_id=c.id GROUP BY c.id,c.nome")],"Chiave relazionale"),
m("left","LEFT JOIN e record mancanti","b-squad","incarichi",["Radar","Furgone","Gadget","Radio","Casco","Mappa"],"LEFT JOIN conserva tutte le righe della tabella a sinistra. Se non c’è corrispondenza, le colonne di destra sono NULL. Con WHERE c.id IS NULL trovi i record orfani.",[
["Quale join conserva tutte le righe della tabella sinistra?","LEFT JOIN","INNER JOIN","CROSS JOIN"],["Cosa vale c.id senza corrispondenza?","NULL","0","Stringa vuota"],["Quale filtro trova gli orfani?","WHERE c.id IS NULL","WHERE c.id = NULL","WHERE c.id > 0"],["Un filtro sulla tabella destra in WHERE può eliminare righe senza match?","Sì","No","Solo con SUM"],["Quale join useresti per un report anche senza relazione?","LEFT JOIN","INNER JOIN","UNION"]],
[task("Mostra nome incarico e nome categoria, anche senza categoria corrispondente.","SELECT i.nome,c.nome FROM incarichi i LEFT JOIN categorie c ON i.categoria_id=c.id"),task("Mostra id e nome dei soli incarichi senza categoria corrispondente.","SELECT i.id,i.nome FROM incarichi i LEFT JOIN categorie c ON i.categoria_id=c.id WHERE c.id IS NULL"),task("Mostra nome incarico e nome categoria; usa 'non assegnata' quando manca la corrispondenza.","SELECT i.nome,COALESCE(c.nome,'non assegnata') FROM incarichi i LEFT JOIN categorie c ON i.categoria_id=c.id")],"Radar dei record orfani"),
m("case","CASE WHEN e classificazione","medio-dario","circuiti",["Quadro A","Tubo B","Cavo C","Quadro D","Presa E","Volt F"],"CASE WHEN condizione THEN valore ELSE alternativa END calcola una nuova categoria. Le condizioni vengono valutate in ordine. Il CASE può essere impiegato in SELECT e nelle aggregazioni.",[
["Quale espressione produce una categoria condizionale?","CASE WHEN","GROUP BY","ORDER BY"],["Cosa fa ELSE?","Gestisce le condizioni non soddisfatte","Termina la tabella","Ordina le righe"],["Quale parola chiude CASE?","END","FROM","STOP"],["Se più WHEN sono veri, quale vince?","Il primo vero","L’ultimo vero","Tutti"],["CASE deve necessariamente modificare i dati?","No","Sì","Solo con JOIN"]],
[task("Mostra nome e 'alto' se valore >= 10, altrimenti 'basso'.","SELECT nome,CASE WHEN valore>=10 THEN 'alto' ELSE 'basso' END FROM circuiti"),task("Mostra nome e 'ignoto' se stato NULL, 'ok' se attivo, altrimenti 'guasto'.","SELECT nome,CASE WHEN stato IS NULL THEN 'ignoto' WHEN stato='attivo' THEN 'ok' ELSE 'guasto' END FROM circuiti"),task("Mostra categoria_id e numero di circuiti con valore >= 10 (somma di 1 o 0), escludi categorie NULL.","SELECT categoria_id,SUM(CASE WHEN valore>=10 THEN 1 ELSE 0 END) FROM circuiti WHERE categoria_id IS NOT NULL GROUP BY categoria_id")],"Circuito CASE"),
m("subquery","Subquery, IN ed EXISTS","andata-nel-passato","eventi",["Salto A","Salto B","Futuro C","Ieri D","Oggi E","Domani F"],"Una subquery è una query annidata. Una subquery scalare restituisce un singolo valore; IN confronta un insieme, EXISTS verifica se esiste almeno una riga. Attenzione a NOT IN con NULL.",[
["Una subquery scalare restituisce cosa?","Un valore","Una nuova tabella permanente","Sempre tutte le righe"],["Quale operatore verifica l'esistenza di righe?","EXISTS","SUM","LIMIT"],["Quale operatore confronta una lista di valori?","IN","AS","FROM"],["NOT IN con NULL può causare risultati inattesi?","Sì","No","Mai in SQLite"],["Come trovi i valori sopra la media?","WHERE valore > (SELECT AVG(valore) ...)","WHERE AVG(valore) > valore","ORDER BY AVG(valore)"]],
[task("Mostra nome e valore degli eventi con valore sopra la media di tutti gli eventi.","SELECT nome,valore FROM eventi WHERE valore>(SELECT AVG(valore) FROM eventi)"),task("Mostra nome e categoria_id degli eventi con una categoria presente in categorie.","SELECT nome,categoria_id FROM eventi WHERE categoria_id IN (SELECT id FROM categorie)"),task("Mostra nome degli eventi senza una categoria corrispondente usando NOT EXISTS.","SELECT e.nome FROM eventi e WHERE NOT EXISTS (SELECT 1 FROM categorie c WHERE c.id=e.categoria_id)")],"Cronometro delle subquery"),
m("cte","CTE, WITH e query leggibili","base-militare","consegne",["Casse","Tende","Ricambi","Moduli","Uniformi","Radio"],"WITH definisce una Common Table Expression, un risultato temporaneo utilizzabile dalla query successiva. Puoi separare prefiltri e aggregazioni per rendere leggibile il codice. La CTE non crea una tabella permanente.",[
["Quale parola introduce una CTE?","WITH","CREATE","JOIN"],["Una CTE persiste dopo la query?","No","Sì","Solo se ha GROUP BY"],["Come assegni il nome a una CTE?","WITH nome AS (...)","WITH AS nome","SELECT WITH nome"],["Perché usare una CTE?","Per separare passaggi logici","Per cambiare i dati automaticamente","Per saltare il FROM"],["Possono esserci più CTE nella stessa query?","Sì, separate da virgola","No","Solo con DELETE"]],
[task("Crea una CTE attive che seleziona le consegne attive; mostra nome e quantita dalla CTE.","WITH attive AS (SELECT * FROM consegne WHERE stato='attivo') SELECT nome,quantita FROM attive"),task("Crea una CTE totali con categoria_id e somma quantita per categoria non NULL; mostra le categorie con totale >= 7.","WITH totali AS (SELECT categoria_id,SUM(quantita) AS totale FROM consegne WHERE categoria_id IS NOT NULL GROUP BY categoria_id) SELECT categoria_id,totale FROM totali WHERE totale>=7"),task("Mostra nome categoria e totale quantita per le consegne attive con categoria corrispondente, usando una CTE.","WITH attive AS (SELECT * FROM consegne WHERE stato='attivo') SELECT c.nome,SUM(a.quantita) FROM attive a JOIN categorie c ON a.categoria_id=c.id GROUP BY c.id,c.nome")],"Modulo WITH"),
m("window","Funzioni finestra e ranking","lavanderia-carta-igienica-usata","lotti",["Rotolo A","Rotolo B","Rotolo C","Rotolo D","Rotolo E","Rotolo F"],"Le funzioni finestra usano OVER: calcolano valori mantenendo le righe originali. ROW_NUMBER numera le righe; PARTITION BY separa i gruppi; ORDER BY nella finestra stabilisce la sequenza.",[
["Quale clausola introduce una finestra?","OVER","HAVING","WHERE"],["ROW_NUMBER riduce le righe in gruppi?","No","Sì","Solo con COUNT"],["Cosa fa PARTITION BY?","Separa le finestre in gruppi","Cancella i duplicati","Ordina la tabella fisica"],["Come rendi il ranking deterministico nei pareggi?","Aggiungi id a ORDER BY nella finestra","Usa WHERE","Usa LIMIT"],["RANK e ROW_NUMBER sono sempre uguali nei pareggi?","No","Sì","Solo per NULL"]],
[task("Mostra nome, valore e numero di riga ordinato per valore DESC, id ASC. Ordina il risultato nello stesso modo.","SELECT nome,valore,ROW_NUMBER() OVER(ORDER BY valore DESC,id ASC) FROM lotti ORDER BY valore DESC,id ASC",true),task("Mostra nome e totale quantita della sua categoria, mantenendo le singole righe, escluse categorie NULL.","SELECT nome,SUM(quantita) OVER(PARTITION BY categoria_id) FROM lotti WHERE categoria_id IS NOT NULL"),task("Mostra nome e ranking ROW_NUMBER per categoria, ordinato per valore DESC e id ASC; escludi categorie NULL.","SELECT nome,ROW_NUMBER() OVER(PARTITION BY categoria_id ORDER BY valore DESC,id ASC) FROM lotti WHERE categoria_id IS NOT NULL")],"Medaglia della finestra")
];
export const SQL_STAGES=["Briefing","Lezione","Verifica","Laboratorio","Scrittura query","Mini-Boss"] as const;
export type SqlRow={id:number;nome:string;categoria_id:number|null;quantita:number;valore:number;stato:string|null};
export const CATEGORIES=[{id:1,nome:"Alfa"},{id:2,nome:"Beta"},{id:3,nome:"Gamma"}];
export function sqlRows(mission:SqlMission,variant:number):SqlRow[]{
 return mission.names.map((nome,i)=>({id:i+1,nome:variant===0?nome:nome+" "+(variant+1),categoria_id:[1,1,2,2,variant%2===0?null:9,3][i],quantita:1+((i*3+variant*2)%7),valore:5+((i*7+variant*3)%17),stato:[ "attivo","attivo","fermo","attivo",null,"fermo"][((i+variant)%6)]}));
}
export function sqlWorld(mission:SqlMission){return futureWorld(mission.worldId)!;}
export function sqlBackground(mission:SqlMission,stage:number,base:string){return base+"assets/worlds/"+mission.worldId+"/"+["01-ingresso","01-ingresso","02-verifica","03-laboratorio","04-scrittura","05-miniboss"][Math.min(5,stage)]+".webp";}
export type SqlQuestion={question:string;options:string[];correctIndex:number;explanation:string;code?:string;solutionCode?:string;kind?:SqlQuestionKind|"puzzle";puzzle?:QuizPuzzle};
export const SQL_QUIZ_VERSION=5 as const;
export type SqlQuizVersion=1|2|3|4|5;
const concept=(q:readonly [string,string,string,string],seed:number):SqlQuestion=>{
 const options=[q[1],q[2],q[3]],n=seed%3;const rotated=[...options.slice(n),...options.slice(0,n)];
 return {question:q[0],options:rotated,correctIndex:rotated.indexOf(q[1]),explanation:"Risposta: "+q[1]+". "+(q[0].includes("NULL")?"Controlla il trattamento dei valori mancanti.":"Riprendi la regola vista nella lezione.")};
};
const probe=(m:SqlMission,i:number,attempt:number):SqlQuestion=>{
 const n=i+attempt*19, a=2+n%6,b=5+(n*3)%7,c=1+(n*5)%8;
 const table=m.table, v=[a,b,c];
 let code="",question="",answer=0,explanation="";
 switch(m.id){
 case "select":code="SELECT "+(i%2?"nome, valore":"nome")+" FROM "+table;question="La tabella contiene "+(a+3)+" righe e 6 colonne.\nQuante "+(i%2?"colonne":"righe")+" restituisce la query?";answer=i%2?2:a+3;explanation="SELECT sceglie le colonne; senza WHERE tutte le righe sono restituite.";break;
 case "where":code="SELECT * FROM "+table+" WHERE quantita "+(i%2?">":">=")+" "+b;question="Le tre quantità sono "+v.join(", ")+".\nQuante righe soddisfano la condizione?";answer=v.filter(x=>i%2?x>b:x>=b).length;explanation="Applica il confronto a ciascuna riga; >= comprende il valore uguale.";break;
 case "order":code="SELECT valore FROM "+table+" ORDER BY valore "+(i%2?"ASC":"DESC")+" LIMIT 1";question="I valori sono "+v.join(", ")+".\nQuale valore viene restituito?";answer=i%2?Math.min(...v):Math.max(...v);explanation="ORDER BY ordina prima che LIMIT selezioni la prima riga.";break;
 case "functions":code="SELECT "+(i%2?"quantita * valore":"COALESCE(valore, "+c+")")+" FROM "+table;question=i%2?"Una riga ha quantita = "+a+" e valore = "+b+".\nQual è il risultato?":"Una riga ha valore = NULL.\nQual è il risultato?";answer=i%2?a*b:c;explanation=i%2?"Moltiplica quantità per valore.":"COALESCE restituisce il primo argomento non NULL.";break;
 case "groups":code="SELECT "+(i%2?"SUM(quantita)":"COUNT(quantita)")+" FROM "+table;question="Le quantità sono "+a+", "+b+", NULL e "+c+".\nQual è il risultato?";answer=i%2?a+b+c:3;explanation="SUM e COUNT(colonna) ignorano i NULL.";break;
 case "having":code="SELECT categoria_id FROM "+table+" GROUP BY categoria_id HAVING COUNT(*) >= "+b;question="I gruppi Alfa, Beta, Gamma contengono "+v.join(", ")+" righe.\nQuanti gruppi restano?";answer=v.filter(x=>x>=b).length;explanation="HAVING si applica al conteggio di ciascun gruppo.";break;
 case "inner":code="SELECT * FROM "+table+" t JOIN categorie c ON t.categoria_id=c.id";question="Ci sono "+a+" record con categoria esistente e "+c+" senza categoria. Le chiavi categoria sono uniche.\nQuante righe risultano?";answer=a;explanation="INNER JOIN elimina le righe senza corrispondenza.";break;
 case "left":code="SELECT * FROM "+table+" t LEFT JOIN categorie c ON t.categoria_id=c.id"+(i%2?" WHERE c.id IS NULL":"");question="Ci sono "+a+" record con categoria esistente e "+c+" senza categoria. Le chiavi categoria sono uniche.\nQuante righe risultano?";answer=i%2?c:a+c;explanation=i%2?"Il filtro conserva soltanto i record orfani.":"LEFT JOIN mantiene tutte le righe a sinistra.";break;
 case "case":code="SELECT CASE WHEN valore >= "+b+" THEN 1 ELSE 0 END FROM "+table;question="Una riga ha valore = "+a+".\nQuanto restituisce CASE?";answer=a>=b?1:0;explanation="Se la condizione è vera restituisce 1, altrimenti 0.";break;
 case "subquery":code="SELECT valore FROM "+table+" WHERE valore > (SELECT AVG(valore) FROM "+table+")";question="I valori sono "+v.join(", ")+".\nQuante righe sono sopra la media?";answer=v.filter(x=>x>(a+b+c)/3).length;explanation="Calcola prima la media dei tre valori, poi confronta ogni riga.";break;
 case "cte":code="WITH x AS (SELECT * FROM "+table+" WHERE quantita >= "+b+")\nSELECT COUNT(*) FROM x";question="Le quantità sono "+v.join(", ")+".\nQuale conteggio produce la CTE?";answer=v.filter(x=>x>=b).length;explanation="La CTE filtra le righe; COUNT(*) conta quelle rimaste.";break;
 default:code="SELECT ROW_NUMBER() OVER (ORDER BY valore DESC) FROM "+table;question="La tabella contiene "+(a+c)+" righe.\nQual è l'ultimo numero di riga nella finestra?";answer=a+c;explanation="ROW_NUMBER assegna numeri consecutivi da 1 al numero di righe.";break;
 }
 const opts=[String(answer),String(answer+1),String(answer===0?2:answer-1)];const rotate=(n+i)%3;const options=[...opts.slice(rotate),...opts.slice(0,rotate)];
 return {question,code,options,correctIndex:options.indexOf(String(answer)),explanation};
};
// Four independent skill banks: choose five different exercises from each.
function selectQuestions(attempt:number):SqlQuestion[]{
 const a=3+attempt%4,b=7+attempt%5,c=2+attempt%3;
 const data="Dati disponibili (tre righe):\nid | nome | quantita\n1 | Teschio | "+a+"\n2 | Ammonite | "+b+"\n3 | Dente | "+c;
 type Entry=[string,string,string,string,string,string?];
 const banks:Entry[][]=[
 [
 ["Quale istruzione indica le colonne da leggere?","SELECT","FROM","TABLE","SELECT elenca le colonne richieste."],
 ["Nel database, che cosa rappresenta una colonna?","Un attributo del record","Un record intero","Un database distinto","Ogni colonna contiene un tipo di informazione, ad esempio nome."],
 ["Che cosa rappresenta un singolo reperto nella tabella?","Una riga","Una colonna","Una query","Una riga rappresenta un record."],
 ["Quale simbolo richiede tutte le colonne?","*","#","%","L'asterisco dopo SELECT seleziona tutte le colonne."],
 ["Da quale parte della query capisci dove sono memorizzati i dati?","FROM reperti","SELECT nome","SELECT *","FROM indica la tabella sorgente."],
 ["Una query SELECT corretta modifica i reperti salvati?","No, legge i dati","Sì, elimina le righe","Sì, rinomina le colonne","SELECT è una lettura: non modifica i dati memorizzati."],
 ["Se servono soltanto i nomi, perché evitare SELECT *?","Per leggere solo i dati necessari","Per eliminare i nomi duplicati","Per ordinare automaticamente","Specificare nome evita di restituire colonne inutili."],
 ["In una query SELECT, come separi più colonne?","Con una virgola","Con AND","Con due punti","La virgola separa le espressioni nell'elenco SELECT."]
 ],
 [
 ["Quale query restituisce soltanto nome e quantita dei reperti?","SELECT nome, quantita FROM reperti","SELECT * FROM reperti","SELECT nome FROM reperti","Occorre indicare entrambe le colonne, nell'ordine richiesto."],
 ["Il direttore vuole tutti i dati disponibili. Quale query scegli?","SELECT * FROM reperti","SELECT nome FROM reperti","SELECT id FROM reperti","SELECT * restituisce tutte le colonne."],
 ["Mostra prima valore, poi nome. Quale query rispetta l'ordine?","SELECT valore, nome FROM reperti","SELECT nome, valore FROM reperti","SELECT valore FROM reperti","L'ordine delle colonne dipende dall'elenco dopo SELECT."],
 ["Quale query legge unicamente gli identificativi?","SELECT id FROM reperti","SELECT nome FROM reperti","SELECT id, nome FROM reperti","id è l'unica colonna richiesta."],
 ["Vuoi un elenco con stato e quantita. Quale query è corretta?","SELECT stato, quantita FROM reperti","SELECT stato, quantita","SELECT stato, nome FROM reperti","Servono entrambe le colonne e la tabella sorgente."],
 ["Quale parte manca per indicare la tabella?","FROM reperti","SELECT reperti","nome, reperti","La clausola FROM deve indicare la tabella.","SELECT nome\n_____"],
 ["Questa query legge quale tabella?","reperti","categorie","nome","La tabella è quella dopo FROM.","SELECT nome FROM reperti"],
 ["Qual è l'intestazione del risultato?","quantita | nome","nome | quantita","id | nome","Le colonne compaiono nell'ordine specificato.","SELECT quantita, nome FROM reperti"]
 ],
 [
 ["Vuoi due colonne distinte, id e nome. Correggi la query che invece usa nome come alias di id.","SELECT id, nome FROM reperti","SELECT id AND nome FROM reperti","SELECT id; nome FROM reperti","Inserisci la virgola fra id e nome.","SELECT id nome FROM reperti"],
 ["Quale versione mette SELECT e FROM nell'ordine corretto?","SELECT nome FROM reperti","FROM reperti SELECT nome","SELECT reperti FROM nome","Prima SELECT con le colonne, poi FROM con la tabella."],
 ["Perché questa query non legge il database atteso?","Manca FROM reperti","Manca un asterisco","Manca una seconda colonna","Senza FROM non è indicata la tabella.","SELECT nome"],
 ["La tabella contiene id, nome, quantita, valore, stato e categoria_id. Quale nome di colonna è errato?","prezzo","valore","quantita","prezzo non è tra le colonne disponibili."],
 ["Il museo chiede nome e valore, ma la query mostra anche id. Come la correggi?","SELECT nome, valore FROM reperti","SELECT id, nome FROM reperti","SELECT * FROM reperti","Rimuovi id dall'elenco SELECT.","SELECT id, nome, valore FROM reperti"],
 ["Quale query usa il nome della tabella al posto di una colonna?","SELECT reperti FROM reperti","SELECT nome FROM reperti","SELECT id FROM reperti","reperti è il nome della tabella, non una sua colonna."],
 ["L'operatore ha scritto FROM nome. Qual è la correzione?","FROM reperti","FROM id","FROM quantita","nome è una colonna; reperti è la tabella.","SELECT nome FROM nome"],
 ["Voglio leggere e non modificare i dati. Quale azione è appropriata?","Eseguire SELECT nome FROM reperti","Eliminare i record","Aggiornare tutti i nomi","SELECT legge senza scrivere nel database."]
 ],
 [
 [data+"\nQuali valori restituisce la colonna nome?","Teschio, Ammonite, Dente","1, 2, 3",a+", "+b+", "+c,"SELECT nome restituisce i nomi, senza altre colonne.","SELECT nome FROM reperti"],
 [data+"\nQuali valori restituisce quantita?",a+", "+b+", "+c,"1, 2, 3","Teschio, Ammonite, Dente","Leggi la colonna quantita in tutte e tre le righe.","SELECT quantita FROM reperti"],
 [data+"\nQuante celle (valori) complessive contiene il risultato?", "6","3","9","Tre righe per due colonne fanno sei valori.","SELECT id, nome FROM reperti"],
 [data+"\nQuale coppia compare nel record con id 2?","Ammonite | "+b,"Ammonite | "+a,"Teschio | "+b,"Nel record 2 il nome è Ammonite e la quantità è "+b+".","SELECT nome, quantita FROM reperti"],
 [data+"\nQuali colonne sono escluse dal risultato?","id e quantita","nome e id","Nessuna","La query restituisce solo nome.","SELECT nome FROM reperti"],
 [data+"\nQuante righe restituisce la query?","3","1","2","Senza filtri la query include tutti e tre i record.","SELECT id FROM reperti"],
 [data+"\nQuale coppia compare per il reperto Dente?",c+" | Dente",b+" | Dente","Dente | "+c,"La query restituisce prima quantita, poi nome.","SELECT quantita, nome FROM reperti"],
 [data+"\nQuante colonne restituisce questa query?","3","1","2","id, nome e quantita sono tre colonne.","SELECT id, nome, quantita FROM reperti"]
 ]
 ];
 return banks.flatMap((bank,k)=>Array.from({length:5},(_,i)=>{
 const [question,correct,wrong1,wrong2,explanation,code]=bank[(i+attempt*5+k*2)%bank.length];
 const raw=[correct,wrong1,wrong2],rotate=(i+k+attempt)%3,options=[...raw.slice(rotate),...raw.slice(0,rotate)];
 return {question,options,correctIndex:options.indexOf(correct),explanation,code};
 }));
}
// Versions 1 and 2 remain reproducible for quizzes already underway.
const quizVersion=(version:SqlQuizVersion|boolean):SqlQuizVersion=>version===true?1:version===false?2:version;
export function sqlQuestions(mission:SqlMission,attempt=0,version:SqlQuizVersion|boolean=SQL_QUIZ_VERSION):SqlQuestion[]{
 const v=quizVersion(version);
 if(v===5)return revisedSqlQuestions(mission,attempt,sqlQuestions(mission,attempt,3));
 if(v===4){const prior=sqlQuestions(mission,attempt,3).slice(0,16);return Array.from({length:4},(_,i)=>[...prior.slice(i*4,i*4+4),sqlPuzzle(mission,attempt,i)]).flat();}
 if(v===3){
  if(mission.id!=="select")return diverseSqlQuestions(mission,attempt);
  const old=selectQuestions(attempt),kinds:SqlQuestionKind[]=["concept","choose","debug","read"];
  return Array.from({length:20},(_,i)=>{const round=Math.floor(i/4),group=(i%4+round+attempt)%4;return {...old[group*5+round],kind:kinds[group]};});
 }
 if(mission.id==="select"&&v===2)return selectQuestions(attempt);
 return [...mission.concepts.map((q,i)=>concept(q,i+attempt)),...Array.from({length:15},(_,i)=>probe(mission,i,attempt))];
}
export function sqlExamQuestions(attempt=0,version:SqlQuizVersion|boolean=SQL_QUIZ_VERSION){
 const requested=quizVersion(version),v=requested>=4?3:requested;
 return Array.from({length:30},(_,i)=>{const mission=SQL_MISSIONS[i%SQL_MISSIONS.length];
  const index=v===3?(Math.floor(i/SQL_MISSIONS.length)*7+i%SQL_MISSIONS.length+attempt)%20:(i*7+attempt)%20;
  return sqlQuestions(mission,attempt,v)[index];
 });
}
export const SQL_EXAM_TASK=task("Mostra nome categoria e somma del totale (quantita * valore) per gli ordini attivi con categoria esistente. Mantieni solo gruppi con totale >= 30.","SELECT c.nome,SUM(t.quantita*t.valore) FROM ordini t JOIN categorie c ON t.categoria_id=c.id WHERE t.stato='attivo' GROUP BY c.id,c.nome HAVING SUM(t.quantita*t.valore)>=30");
export const SQL_BOSS_TASK=task("Per ogni categoria presente, anche senza ordini attivi, mostra nome categoria e totale (quantita * valore) degli ordini attivi. Usa 0 quando mancano ordini. Ordina per totale decrescente, poi nome categoria crescente.","SELECT c.nome,COALESCE(SUM(t.quantita*t.valore),0) AS totale FROM categorie c LEFT JOIN ordini t ON t.categoria_id=c.id AND t.stato='attivo' GROUP BY c.id,c.nome ORDER BY totale DESC,c.nome ASC",true);
