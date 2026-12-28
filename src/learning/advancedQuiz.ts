import { ADVANCED_MODULES, ADVANCED_TOPIC_IDS, type AdvancedTopic } from "./advancedModules";
import type { QuizQuestion } from "./missionLogic";
const concepts=[["Quale espressione crea una nuova lista a partire dagli elementi di dati?|[x for x in dati]|Modifica sempre la lista originale|Crea una tupla|Ordina automaticamente|Le parentesi quadre costruiscono una nuova lista.","Quale comprehension crea un set contenente soltanto gli elementi distinti di dati?|{x for x in dati}|[x for x in dati]|(x for x in dati)|{x:x for x in dati}|Un set conserva elementi unici."],["Che cosa restituisce map in Python 3?|Un iteratore|Una lista sempre|Un intero|Una stringa|Consuma l'iteratore con list se serve.","Che cosa fa filter?|Conserva i valori per cui il predicato è vero|Ordina gli elementi|Modifica i valori|Rimuove sempre gli zeri|Il predicato determina l'inclusione."],["Come si converte una stringa JSON in oggetto Python?|json.loads|json.dumps|str|json.write|loads analizza il testo JSON.","Come si serializza un dizionario in testo JSON?|json.dumps|json.loads|dict|open|dumps restituisce una stringa."],["Quale funzione del modulo re verifica che un’espressione regolare corrisponda all’intera stringa?|re.fullmatch|re.search|re.split|re.sub|fullmatch deve coprire tutto il testo.","Che cosa significa \\d+ in una regex?|Una o più cifre|Zero o più lettere|Una sola cifra sempre|Qualsiasi carattere|Il simbolo + richiede almeno una ripetizione."],["Quale tipo del modulo datetime rappresenta una durata?|timedelta|date|strptime|strftime|timedelta rappresenta un intervallo.","Quale metodo converte una stringa in una data secondo un formato specificato?|strptime|strftime|join|splitlines|strptime applica un formato a una stringa."],["A cosa serve @dataclass?|Generare metodi come __init__|Cancellare gli attributi|Creare un database|Impedire oggetti|La dataclass riduce codice ripetitivo.","A cosa serve default_factory per una lista?|Creare una lista indipendente per istanza|Condividere la lista fra istanze|Convertirla in stringa|Renderla immutabile|Una funzione crea un nuovo valore per ogni istanza."],["Come richiami il metodo della classe base?|super()|parent[]|base()|self.parent|super consente di accedere alla catena di ereditarietà.","Cos'è il polimorfismo?|Stessa interfaccia con comportamenti diversi|Duplicazione obbligatoria|Stesso oggetto sempre|Una sola classe possibile|Il comportamento dipende dal tipo concreto."],["Quale livello di logging indica un errore?|ERROR|DEBUG|INFO|NOTSET|ERROR segnala un problema serio.","A cosa serve assert?|Verificare un'invariante durante lo sviluppo|Sostituire sempre la validazione pubblica|Stampare testo|Sopprimere eccezioni|assert può essere disabilitato e non sostituisce validazione."],["Quale metodo di unittest verifica che due valori siano uguali?|assertEqual|assertPrint|assertString|assertRun|assertEqual verifica l'uguaglianza.","Quale caso va incluso nei test?|Un caso limite|Solo il risultato ideale|Solo un input casuale|Solo l'interfaccia|I casi limite aiutano a trovare errori."],["Quale codice di stato HTTP indica normalmente che una richiesta GET è riuscita?|200|404|500|401|200 significa OK.","Quale metodo HTTP è normalmente usato per leggere una risorsa?|GET|DELETE|PATCH|POST|GET recupera una rappresentazione senza modificarla."],["Come passi parametri a SQLite?|Placeholder ? e tupla di valori|Concatenazione di input|Interpolazione f-string sempre|Commenti SQL|I placeholder separano dati e istruzioni.","Quale metodo della connessione SQLite conferma e rende permanenti le modifiche della transazione?|commit|rollback|fetchall|close|commit conferma la transazione."],["A cosa serve venv?|Isolare le dipendenze del progetto|Compilare Python in SQL|Installare il sistema operativo|Cancellare pip|Un ambiente virtuale separa i pacchetti.","Cosa contiene tipicamente requirements.txt?|Dipendenze Python|Solo password|Codice HTML|Database binari|Elenca i pacchetti necessari al progetto."],["Che cosa fa yield?|Sospende e restituisce un valore|Termina sempre il processo|Crea una lista completa|Ritorna un booleano|Un generatore riprende dalla sospensione.","Cosa succede a next su iteratore esaurito?|StopIteration|Ritorna sempre None|Riparte automaticamente|Stampa zero|L'eccezione segnala la fine."],["Che cosa riceve tipicamente un decoratore di funzione?|Una funzione|Solo interi|Solo stringhe|Un modulo obbligatorio|Il decoratore restituisce un callable modificato.","A cosa serve functools.wraps?|Preservare metadati della funzione decorata|Eseguire più processi|Eliminare gli argomenti|Ordinare le funzioni|wraps aiuta a mantenere nome e documentazione."],["I type hints vengono imposti automaticamente a runtime?|No|Sempre|Solo per int|Solo per list|Le annotazioni documentano e aiutano strumenti statici.","Che cosa descrive list[int]?|Lista di interi prevista|Un intero|Un insieme|Una lista necessariamente vuota|L'annotazione specifica il tipo previsto degli elementi."],["Che cosa fa await?|Attende un awaitable cedendo il controllo quando necessario|Blocca sempre tutto il processo|Crea un thread per forza|Converte in stringa|La coroutine può sospendersi durante un'attesa.","A cosa serve asyncio.gather?|Attendere più awaitable insieme|Ordinare numeri|Creare un database|Sincronizzare file|Raccoglie i risultati mantenendo l'ordine degli argomenti."]];
const levels=["Base","Intermedio","Applicazione","Avanzato"] as const;
export function advancedQuestions(topic:AdvancedTopic,run:number,attempt:number):QuizQuestion[]{
 const seed=Math.max(0,Math.floor(run||0))+Math.max(0,Math.floor(attempt||0))*7;
 const m=ADVANCED_MODULES[topic];
 const index=ADVANCED_TOPIC_IDS.indexOf(topic);
 const rows:QuizQuestion[]=[];
 const used=new Set<string>();
 const make=(question:string,correct:string,wrong:string[],explanation:string,difficulty:QuizQuestion["difficulty"],code?:string)=>{
  const opts=[...new Set([correct,...wrong,"Nessun output","Errore","Non determinabile","0"])].slice(0,4);
  const shift=(seed+rows.length*3+index)%4;
  const options=[...opts.slice(shift),...opts.slice(0,shift)];
  rows.push({question,options,correctIndex:options.indexOf(correct),explanation,difficulty,code});
 };
 for(let i=0;i<4;i++){
  const level=levels[i];
  if(i<2){
   const [q,a,b,c,d,e]=concepts[index][i].split("|");
   make(q,a,[b,c,d],e,level);
  }else{
   const lesson=m.lessons[i-2];
   make("Quale risultato produce questo esempio?",lesson.result,[m.lessons[3-i].result,"True","False","Errore"],lesson.points.join("\n"),level,lesson.example);
  }
  for(let j=0;j<4;j++){
   let k=0;
   while(k<100){
    const set=m.practices(seed+13+i*5+j+k);
    const exercise=i===0&&k<20?set.guided:i<=1&&k<40?set.autonomous:set.boss;
    const c=exercise.cases[(seed+i+j+k)%exercise.cases.length];
    const code=c.setup+"\n"+exercise.solution;
    k++;
    if(used.has(code))continue;
    used.add(code);
    make("Quale risultato produce il codice?",c.expected,exercise.cases.map(x=>x.expected).filter(x=>x!==c.expected),"Applica le istruzioni nell’ordine indicato. "+exercise.steps.join("\n")+"\nRisultato atteso: "+c.expected,level,code);
    break;
   }
   if(k===100&&rows.length<(i+1)*5) {const e=m.practices(seed+j).autonomous;const c=e.cases[j%e.cases.length];make("Quale risultato produce il codice? (caso "+(j+1)+")",c.expected,e.cases.map(x=>x.expected),e.steps.join("\n"),level,c.setup+"\n"+e.solution);}
  }
 }
 return rows;
}

