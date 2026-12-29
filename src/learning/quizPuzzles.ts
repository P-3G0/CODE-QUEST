import type { Topic } from "./conditions";
import type { QuizQuestion } from "./missionLogic";
import type { SqlMission,SqlQuestion } from "./sqlCurriculum";
import {solutionBlocks,type PuzzleLanguage} from "./codePuzzleLogic";

export type QuizPuzzle={language:PuzzleLanguage;solution:string;seed:number};
export function matchesQuizPuzzle(p:QuizPuzzle,code:string){return code===solutionBlocks(p.solution,p.language,true).join("\n");}
type Item=[string,string];
type Templates=(n:number)=>Item[];
const py:Record<Topic,Templates>={
 variables:n=>[
 ["Assegna "+n+" a punti, poi stampa punti.",`punti = ${n}\nprint(punti)`],
 ["Assegna "+n+" a scorta, aggiungi 2 e stampa la scorta.",`scorta = ${n}\nscorta += 2\nprint(scorta)`]],
 conditions:n=>[
 ["Imposta eta a "+n+". Stampa OK se eta raggiunge 5, altrimenti NO.",`eta = ${n}\nif eta >= 5:\n    print("OK")\nelse:\n    print("NO")`],
 ["Imposta scorta a "+n+". Se è inferiore a 4, stampa RIORDINA.",`scorta = ${n}\nif scorta < 4:\n    print("RIORDINA")`]],
 cycles:n=>[
 ["Somma gli interi da 0 a "+(n-1)+" con un ciclo for e stampa il totale.",`totale = 0\nfor i in range(${n}):\n    totale += i\nprint(totale)`],
 ["Per "+n+" iterazioni, stampa il doppio dell'indice.",`for i in range(${n}):\n    doppio = i * 2\n    print(doppio)`]],
 io:n=>[
 ["Leggi un numero intero da input, aggiungi "+n+" e stampa il risultato.",`numero = int(input())\nrisultato = numero + ${n}\nprint(risultato)`],
 ["Leggi un nome, aggiungi il saluto Ciao "+n+" e stampalo.",`nome = input()\nsaluto = "Ciao ${n} " + nome\nprint(saluto)`]],
 arithmetic:n=>[
 ["Calcola il quoziente intero di "+(n*3+1)+" diviso 3 e stampalo.",`numero = ${n*3+1}\nquoziente = numero // 3\nprint(quoziente)`],
 ["Calcola il resto di "+(n*4+1)+" diviso 4 e stampalo.",`numero = ${n*4+1}\nresto = numero % 4\nprint(resto)`]],
 "while-loops":n=>[
 ["Parti da "+n+". Stampa e decrementa il contatore finché è positivo.",`i = ${n}\nwhile i > 0:\n    print(i)\n    i -= 1`],
 ["Parti da zero. Incrementa di 1 fino a "+n+", poi stampa il contatore.",`i = 0\nwhile i < ${n}:\n    i += 1\nprint(i)`]],
 strings:n=>[
 ["Rimuovi gli spazi dalla stringa, convertila in maiuscolo e stampala.",`testo = "  alfa${n}  "\ntesto = testo.strip()\ntesto = testo.upper()\nprint(testo)`],
 ["Crea una stringa, ricava i primi due caratteri e stampali.",`testo = "codice${n}"\nprefisso = testo[:2]\nprint(prefisso)`]],
 lists:n=>[
 ["Crea la lista con 1 e "+n+", aggiungi 9 e stampa la lista.",`valori = [1, ${n}]\nvalori.append(9)\nprint(valori)`],
 ["Crea una lista, ordinala in ordine crescente e stampa il primo valore.",`valori = [${n+8}, 2, ${n}]\nvalori.sort()\nprint(valori[0])`]],
 collections:n=>[
 ["Crea un dizionario con scorta "+n+", incrementa la scorta e stampala.",`dati = {"scorta": ${n}}\ndati["scorta"] += 1\nprint(dati["scorta"])`],
 ["Crea una lista con duplicati, convertila in set e stampa il numero di valori distinti.",`valori = [1, ${n}, 1]\nunici = set(valori)\nprint(len(unici))`]],
 functions:n=>[
 ["Definisci doppio(x) che restituisce x moltiplicato per 2, quindi stampane il risultato per "+n+".",`def doppio(x):\n    return x * 2\nprint(doppio(${n}))`],
 ["Definisci aggiungi(x) che restituisce x + 1, quindi richiama la funzione con "+n+" e stampa il risultato.",`def aggiungi(x):\n    return x + 1\nrisultato = aggiungi(${n})\nprint(risultato)`]],
 exceptions:n=>[
 ["Prova a convertire un testo in intero; intercetta ValueError e stampa ERRORE.",`testo = "x${n}"\ntry:\n    print(int(testo))\nexcept ValueError:\n    print("ERRORE")`],
 ["Prova a dividere "+n+" per zero; intercetta ZeroDivisionError e stampa KO.",`try:\n    print(${n} / 0)\nexcept ZeroDivisionError:\n    print("KO")`]],
 files:n=>[
 ["Apri log"+n+".txt in lettura con with e stampa il testo letto.",`with open("log${n}.txt", "r") as f:\n    testo = f.read()\n    print(testo)`],
 ["Apri note.txt in scrittura con with e scrivi la stringa "+n+" (senza stamparla).",`with open("note.txt", "w") as f:\n    testo = "${n}"\n    f.write(testo)`]],
 modules:n=>[
 ["Importa ceil da math, arrotonda "+n+".5 verso l'alto e stampa.",`from math import ceil\nrisultato = ceil(${n}.5)\nprint(risultato)`],
 ["Importa math, calcola la radice quadrata di "+n*n+" e stampala.",`import math\nrisultato = math.sqrt(${n*n})\nprint(risultato)`]],
 objects:n=>[
 ["Definisci la classe Contatore con attributo valore inizializzato dal costruttore. Crea un oggetto e stampa valore.",`class Contatore:\n    def __init__(self, valore):\n        self.valore = valore\nc = Contatore(${n})\nprint(c.valore)`],
 ["Definisci la classe Saluto con metodo messaggio che restituisce Ciao, poi stampa il risultato del metodo.",`class Saluto:\n    def messaggio(self):\n        return "Ciao ${n}"\ns = Saluto()\nprint(s.messaggio())`]],
 project:n=>[
 ["Definisci una funzione che annulla i valori negativi. Applica la funzione a "+n+" e stampa.",`def valida(x):\n    return max(0, x)\nrisultato = valida(${n})\nprint(risultato)`],
 ["Filtra le quantità positive, poi stampa la loro somma.",`valori = [-1, 0, ${n}]\nvalidi = [x for x in valori if x > 0]\nprint(sum(validi))`]],
 comprehensions:n=>[
 ["Crea i quadrati degli interi da 0 a "+(n-1)+" con una list comprehension e stampa.",`numeri = range(${n})\nquadrati = [x*x for x in numeri]\nprint(quadrati)`],
 ["Filtra i numeri pari con una list comprehension e stampa la lista.",`numeri = range(${n+4})\npari = [x for x in numeri if x % 2 == 0]\nprint(pari)`]],
 functional:n=>[
 ["Usa map e lambda per raddoppiare i valori e stampa una lista.",`valori = [1, ${n}]\ndoppi = map(lambda x: x*2, valori)\nprint(list(doppi))`],
 ["Usa filter e lambda per conservare i positivi e stampa una lista.",`valori = [-1, ${n}, 0]\npositivi = filter(lambda x: x>0, valori)\nprint(list(positivi))`]],
 json:n=>[
 ["Importa json, converti il dizionario in JSON e stampa il testo.",`import json\ntesto = json.dumps({"punti": ${n}})\nprint(testo)`],
 ["Importa json, decodifica il testo JSON e stampa punti.",`import json\ndati = json.loads('{"punti": ${n}}')\nprint(dati["punti"])`]],
 regex:n=>[
 ["Importa re, cerca tutte le cifre nel testo e stampa i risultati.",`import re\ntrovati = re.findall(r"\\d+", "A${n} B12")\nprint(trovati)`],
 ["Importa re, sostituisci le cifre con X e stampa.",`import re\ntesto = re.sub(r"\\d", "X", "A${n}")\nprint(testo)`]],
 datetime:n=>[
 ["Importa date, crea la data e stampa il giorno.",`from datetime import date\ngiorno = date(2027, 1, ${n})\nprint(giorno.day)`],
 ["Importa timedelta, crea una durata di "+n+" giorni e stampa i giorni.",`from datetime import timedelta\ndurata = timedelta(days=${n})\nprint(durata.days)`]],
 "oop-advanced":n=>[
 ["Crea una proprietà valore in sola lettura con @property, poi leggila.",`class Config:\n    @property\n    def valore(self):\n        return ${n}\nprint(Config().valore)`],
 ["Crea un metodo statico doppio e richiamalo senza istanza.",`class Calcolo:\n    @staticmethod\n    def doppio(x):\n        return x*2\nprint(Calcolo.doppio(${n}))`]],
 inheritance:n=>[
 ["Definisci Base con metodo valore, derivane Figlio e stampa il valore ereditato.",`class Base:\n    def valore(self):\n        return ${n}\nclass Figlio(Base):\n    pass\nprint(Figlio().valore())`],
 ["Definisci Base, poi Figlio che sovrascrive valore. Stampa il valore del figlio.",`class Base:\n    def valore(self): return 0\nclass Figlio(Base):\n    def valore(self):\n        return ${n}\nprint(Figlio().valore())`]],
 logging:n=>[
 ["Importa logging, imposta il livello INFO e registra il messaggio.",`import logging\nlogging.basicConfig(level=logging.INFO)\nlogging.info("Evento ${n}")`],
 ["Importa logging, ottieni un logger e registra un avviso.",`import logging\nlogger = logging.getLogger("app")\nlogger.warning("Avviso ${n}")`]],
 testing:n=>[
 ["Definisci doppio e verifica con assert il doppio di "+n+".",`def doppio(x):\n    return x*2\nassert doppio(${n}) == ${n*2}`],
 ["Definisci positivo e verifica con assert che un numero positivo sia accettato.",`def positivo(x):\n    return x > 0\nassert positivo(${n})`]],
 "http-api":n=>[
 ["Simula una risposta JSON di un'API: importazione, decodifica, stampa del valore.",`import json\ndati = json.loads('{"id": ${n}}')\nprint(dati["id"])`],
 ["Simula una risposta HTTP con codice 200 e stampa OK solo se riuscita.",`status = 200\nif status == 200:\n    print("OK ${n}")`]],
 sqlite:n=>[
 ["Apri un database SQLite in memoria, esegui SELECT "+n+" e stampa il valore.",`import sqlite3\ncon = sqlite3.connect(":memory:")\nriga = con.execute("SELECT ${n}").fetchone()\nprint(riga[0])`],
 ["Apri SQLite in memoria, esegui una query con parametro e stampa il risultato.",`import sqlite3\ncon = sqlite3.connect(":memory:")\nriga = con.execute("SELECT ?", (${n},)).fetchone()\nprint(riga[0])`]],
 environments:n=>[
 ["Importa sys, leggi sys."+["executable","version","prefix"][Math.floor((n-3)/4)]+" e stampa il valore.",`import sys\nvalore = sys.${["executable","version","prefix"][Math.floor((n-3)/4)]}\nprint(valore)`],
 ["Importa os, leggi la variabile APP_MODE con valore predefinito e stampala.",`import os\nmodo = os.getenv("APP_MODE", "test${n}")\nprint(modo)`]],
 iterators:n=>[
 ["Crea un iteratore da range e stampa il primo elemento.",`valori = range(${n})\nit = iter(valori)\nprint(next(it))`],
 ["Definisci un generatore con yield, crea l'iteratore e stampa il primo valore.",`def genera():\n    yield ${n}\nit = genera()\nprint(next(it))`]],
 decorators:n=>[
 ["Definisci un decoratore che restituisce la funzione senza modificarla, applicalo a valore e stampa.",`def dec(f):\n    return f\n@dec\ndef valore():\n    return ${n}\nprint(valore())`],
 ["Definisci un decoratore con funzione interna che richiama f; applicalo e stampa il risultato.",`def dec(f):\n    def wrapper():\n        return f()\n    return wrapper\n@dec\ndef valore():\n    return ${n}\nprint(valore())`]],
 typing:n=>[
 ["Definisci doppio con annotazioni int in ingresso e uscita, poi stampa.",`def doppio(x: int) -> int:\n    return x*2\nprint(doppio(${n}))`],
 ["Dichiara una lista di interi annotata, aggiungi un valore e stampa la lista.",`valori: list[int] = [${n}]\nvalori.append(1)\nprint(valori)`]],
 async:n=>[
 ["Importa asyncio, definisci una coroutine che restituisce "+n+", eseguila e stampa il risultato.",`import asyncio\nasync def valore():\n    return ${n}\nprint(asyncio.run(valore()))`],
 ["Importa asyncio, definisci una coroutine che attende con sleep e stampa, poi eseguila.",`import asyncio\nasync def main():\n    await asyncio.sleep(0)\n    print(${n})\nasyncio.run(main())`]]
};
function common(item:Item,language:PuzzleLanguage,seed:number){
 return {question:item[0]+"\nRicomponi il codice nell’ordine richiesto.",explanation:language==="python"?"Le istruzioni devono seguire l’ordine richiesto, rispettando definizioni, dipendenze e rientri.":"La query deve rispettare l’ordine delle clausole e le colonne e condizioni richieste.",correctIndex:0,puzzle:{language,solution:item[1],seed}};
}
export function pythonPuzzle(topic:Topic,run:number,attempt:number,i:number,difficulty:QuizQuestion["difficulty"]):QuizQuestion{
 const n=3+((run+attempt*3+i*2)%12+12)%12;
 const item=py[topic](n)[(i+attempt)%2];
 return {...common(item,"python",run*79+attempt*127+i),difficulty,options:["Composizione corretta","Composizione errata","Sequenza incompleta","Non confermata"]};
}
export function sqlPuzzle(m:SqlMission,attempt:number,i:number):SqlQuestion{
 const t=m.table,n=2+(attempt*3+i)%8;
 const a:Record<string,Item[]>={
 select:[["Mostra tutte le colonne.",`SELECT * FROM ${t}`],["Mostra solo valore.",`SELECT valore FROM ${t}`],["Mostra stato, poi id.",`SELECT stato, id FROM ${t}`],["Mostra quantita, poi id.",`SELECT quantita, id FROM ${t}`]],
 where:[["Mostra nome per quantità inferiori a "+n+".",`SELECT nome FROM ${t} WHERE quantita < ${n}`],["Mostra id se lo stato manca.",`SELECT id FROM ${t} WHERE stato IS NULL`],["Mostra nome se la quantità supera "+n+" e lo stato è attivo.",`SELECT nome FROM ${t} WHERE quantita > ${n} AND stato = 'attivo'`],["Mostra id se la quantità è 0 oppure lo stato manca.",`SELECT id FROM ${t} WHERE quantita = 0 OR stato IS NULL`]],
 order:[["Mostra nome ordinato per nome crescente.",`SELECT nome FROM ${t} ORDER BY nome ASC`],["Mostra gli stati distinti ordinati in modo crescente.",`SELECT DISTINCT stato FROM ${t} ORDER BY stato ASC`],["Mostra i primi "+n+" id, ordinati in modo decrescente.",`SELECT id FROM ${t} ORDER BY id DESC LIMIT ${n}`],["Mostra nome e valore, dal valore più alto.",`SELECT nome, valore FROM ${t} ORDER BY valore DESC`]],
 functions:[["Mostra nome e valore raddoppiato con alias doppio.",`SELECT nome, valore * 2 AS doppio FROM ${t}`],["Mostra nome in maiuscolo, alias etichetta.",`SELECT UPPER(nome) AS etichetta FROM ${t}`],["Mostra id e stato sostituendo NULL con ignoto.",`SELECT id, COALESCE(stato, 'ignoto') FROM ${t}`],["Mostra il valore arrotondato a una cifra decimale.",`SELECT ROUND(valore, 1) FROM ${t}`]],
 groups:[["Conta le righe per stato.",`SELECT stato, COUNT(*) FROM ${t} GROUP BY stato`],["Somma quantità per categoria.",`SELECT categoria_id, SUM(quantita) FROM ${t} GROUP BY categoria_id`],["Calcola valore medio per stato.",`SELECT stato, AVG(valore) FROM ${t} GROUP BY stato`],["Mostra per categoria il valore massimo.",`SELECT categoria_id, MAX(valore) FROM ${t} GROUP BY categoria_id`]],
 having:[["Conta righe per stato, conserva gruppi con almeno "+n+" righe.",`SELECT stato, COUNT(*) FROM ${t} GROUP BY stato HAVING COUNT(*) >= ${n}`],["Somma quantità per categoria, conserva somme maggiori di "+n+".",`SELECT categoria_id, SUM(quantita) FROM ${t} GROUP BY categoria_id HAVING SUM(quantita) > ${n}`],["Media valore per stato, conserva medie inferiori a "+n+".",`SELECT stato, AVG(valore) FROM ${t} GROUP BY stato HAVING AVG(valore) < ${n}`],["Conta righe attive per categoria, conserva gruppi non vuoti.",`SELECT categoria_id, COUNT(*) FROM ${t} WHERE stato = 'attivo' GROUP BY categoria_id HAVING COUNT(*) > 0`]],
 inner:[["Mostra id del record e nome categoria, solo corrispondenze.",`SELECT t.id, c.nome FROM ${t} t INNER JOIN categorie c ON t.categoria_id = c.id`],["Mostra nome del record e nome categoria, solo quantità maggiori di "+n+".",`SELECT t.nome, c.nome FROM ${t} t INNER JOIN categorie c ON t.categoria_id = c.id WHERE t.quantita > ${n}`],["Mostra id e nome categoria, ordinati per id record.",`SELECT t.id, c.nome FROM ${t} t INNER JOIN categorie c ON t.categoria_id = c.id ORDER BY t.id ASC`],["Mostra nome categoria e quantità del record, solo stato attivo.",`SELECT c.nome, t.quantita FROM ${t} t INNER JOIN categorie c ON t.categoria_id = c.id WHERE t.stato = 'attivo'`]],
 left:[["Mostra tutti gli id dei record e nome categoria, anche senza categoria.",`SELECT t.id, c.nome FROM ${t} t LEFT JOIN categorie c ON t.categoria_id = c.id`],["Mostra nome dei record senza categoria corrispondente.",`SELECT t.nome FROM ${t} t LEFT JOIN categorie c ON t.categoria_id = c.id WHERE c.id IS NULL`],["Mostra tutte le categorie e id dei record, anche categorie vuote.",`SELECT c.nome, t.id FROM categorie c LEFT JOIN ${t} t ON t.categoria_id = c.id`],["Mostra categorie senza record associati.",`SELECT c.nome FROM categorie c LEFT JOIN ${t} t ON t.categoria_id = c.id WHERE t.id IS NULL`]],
 case:[["Mostra nome e classe Alta se quantità >= "+n+", altrimenti Bassa.",`SELECT nome, CASE WHEN quantita >= ${n} THEN 'Alta' ELSE 'Bassa' END AS classe FROM ${t}`],["Mostra id e classe Assente se stato NULL, altrimenti Presente.",`SELECT id, CASE WHEN stato IS NULL THEN 'Assente' ELSE 'Presente' END AS classe FROM ${t}`],["Mostra nome e flag 1 per quantità positiva, altrimenti 0.",`SELECT nome, CASE WHEN quantita > 0 THEN 1 ELSE 0 END AS flag FROM ${t}`],["Mostra id e classe Vuoto se quantità = 0 altrimenti Pieno; ordina per id.",`SELECT id, CASE WHEN quantita = 0 THEN 'Vuoto' ELSE 'Pieno' END AS classe FROM ${t} ORDER BY id ASC`]],
 subquery:[["Mostra nome dei record con valore sopra la media.",`SELECT nome FROM ${t} WHERE valore > (SELECT AVG(valore) FROM ${t})`],["Mostra id dei record con quantità massima.",`SELECT id FROM ${t} WHERE quantita = (SELECT MAX(quantita) FROM ${t})`],["Mostra nome dei record con categoria presente, usando IN.",`SELECT nome FROM ${t} WHERE categoria_id IN (SELECT id FROM categorie)`],["Mostra id dei record con categoria esistente, usando EXISTS.",`SELECT t.id FROM ${t} t WHERE EXISTS (SELECT 1 FROM categorie c WHERE c.id = t.categoria_id)`]],
 cte:[["Crea una CTE attivi con i record attivi, poi mostra id dalla CTE.",`WITH attivi AS (SELECT * FROM ${t} WHERE stato = 'attivo') SELECT id FROM attivi`],["Crea una CTE grandi con quantità >= "+n+", poi mostra nome.",`WITH grandi AS (SELECT * FROM ${t} WHERE quantita >= ${n}) SELECT nome FROM grandi`],["Crea una CTE mancanti con stato NULL e conta le righe.",`WITH mancanti AS (SELECT * FROM ${t} WHERE stato IS NULL) SELECT COUNT(*) FROM mancanti`],["Crea una CTE piccoli con quantità < "+n+", poi mostra id in ordine crescente.",`WITH piccoli AS (SELECT * FROM ${t} WHERE quantita < ${n}) SELECT id FROM piccoli ORDER BY id ASC`]],
 window:[["Mostra nome e posizione con ROW_NUMBER per id crescente.",`SELECT nome, ROW_NUMBER() OVER (ORDER BY id ASC) AS posizione FROM ${t}`],["Mostra nome e rango per valore decrescente usando RANK.",`SELECT nome, RANK() OVER (ORDER BY valore DESC) AS rango FROM ${t}`],["Mostra id e somma quantità per categoria senza raggruppare le righe.",`SELECT id, SUM(quantita) OVER (PARTITION BY categoria_id) AS totale FROM ${t}`],["Mostra nome e valore medio per stato senza raggruppare le righe.",`SELECT nome, AVG(valore) OVER (PARTITION BY stato) AS media FROM ${t}`]]
 };
 const item=a[m.id][(i+attempt)%4];
 return {...common(["Tabella: "+t+"\n"+item[0],item[1]],"sql",attempt*127+i),kind:"puzzle",options:["Composizione corretta","Composizione errata","Sequenza incompleta"]};
}
