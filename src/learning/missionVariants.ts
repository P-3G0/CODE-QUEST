import { VARIABLES_QUIZ, VARIABLES_QUIZ_VARIANT_B, type QuizQuestion } from "./missionLogic";

type Product = { label: string; name: string; price: number; qty: number };
export type MissionVariant = { guided: Product; bakery: Product; boss: [Product, Product] };
const initial: MissionVariant = { guided: {label:"cassette di mele", name:"Mela", price:2.5, qty:2}, bakery:{label:"confezioni di pane",name:"Pane",price:1.8,qty:4}, boss:[{label:"cassette di mele",name:"Mela",price:2.5,qty:3},{label:"cassette di pere",name:"Pera",price:1.75,qty:2}] };
const produce = [{label:"cassette di pere",name:"Pera"},{label:"vaschette di fragole",name:"Fragola"},{label:"sacchetti di arance",name:"Arancia"},{label:"grappoli d'uva",name:"Uva"},{label:"cestini di pomodori",name:"Pomodoro"},{label:"confezioni di kiwi",name:"Kiwi"}];
const bakery = [{label:"confezioni di grissini",name:"Grissini"},{label:"sacchetti di panini",name:"Panini"},{label:"confezioni di biscotti",name:"Biscotti"},{label:"pagnotte",name:"Pagnotta"},{label:"confezioni di focaccia",name:"Focaccia"},{label:"sacchetti di taralli",name:"Taralli"}];
export function safeRun(value: unknown): number { return typeof value === "number" && Number.isSafeInteger(value) && value >= 0 ? value : 0; }
export function getMissionVariant(run: number): MissionVariant {
  run=safeRun(run); if(run===0) return initial;
  const i=(run-1)%produce.length, cycle=Math.floor((run-1)/produce.length)%25;
  const item=(list: typeof produce, j:number, cents:number, qty:number):Product=>({...list[j%list.length],price:cents/100,qty});
  return {guided:item(produce,i,125+25*i+5*cycle,2+(i%4)),
    bakery:item(bakery,i,145+20*i+5*cycle,3+(i%4)),
    boss:[item(produce,i+1,175+25*i+5*cycle,3+(i%3)),item(produce,i+3,95+30*i+5*cycle,2+(i%4))]};
}
export const money = (price:number) => price.toFixed(2).replace(".",",");
export const productTotal = (p:Product) => Math.round(p.price*100)*p.qty/100;
export const bossTotal = (v:MissionVariant) => Math.round((productTotal(v.boss[0])+productTotal(v.boss[1]))*100)/100;
export const guidedProgram = (p: Product) => 'prodotto = '+JSON.stringify(p.name)+'\nprezzo = '+p.price.toFixed(2)+'\nquantita = '+p.qty+'\ntotale = prezzo * quantita\nprint(totale)';
export function matchesMoneyOutput(output:string, expected:number) {
  const clean=output.trim();
  return /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][-+]?\d+)?$/.test(clean) && Number.isFinite(Number(clean)) && Math.abs(Number(clean)-expected)<1e-8;
}
export function questionsForRun(run:number, attempt:number):QuizQuestion[] {
  if(run===0 && attempt<2)return attempt===0?VARIABLES_QUIZ:VARIABLES_QUIZ_VARIANT_B;
  const variant=getMissionVariant(run+attempt);
  const p=variant.guided, q=variant.bakery;
  const n=2+(run+attempt)%8, k=1+(run+2*attempt)%5;
  const make=(question:string,correct:string,wrong:string[],explanation:string,index:number):QuizQuestion=>{
    const options=[correct,...wrong];const rotate=(run+attempt+index)%4;
    return {question, options:options.slice(rotate).concat(options.slice(0,rotate)),correctIndex:(4-rotate)%4,explanation};
  };
  return [
    make('Come si conserva il nome '+p.name+' in Python?', 'articolo = "'+p.name+'"', ['articolo == "'+p.name+'"','"'+p.name+'" = articolo','articolo = '+p.name], 'Per assegnare una stringa usa = e racchiudi il testo tra virgolette.',0),
    make('Che tipo ha quantita = '+p.qty+'?', 'int',['str','float','bool'],'Un numero intero senza punto decimale è int.',1),
    make('Che tipo ha prezzo = '+p.price.toFixed(2)+'?', 'float',['int','str','bool'],'Un numero con punto decimale è float.',2),
    make('Quanto costa acquistare '+p.qty+' '+p.label+' a '+money(p.price)+' € ciascuna?', money(productTotal(p)),[money(productTotal(p)+1),money(p.price),money(productTotal(p)+2)],'Moltiplica prezzo unitario per quantità.',3),
    make('Con scorta = '+n+' e poi scorta = scorta + '+k+', quanto vale scorta?',String(n+k),[String(n),String(n+k+1),String(n+k+2)],'La nuova assegnazione sostituisce il valore precedente con la somma.',4),
    make('Quale istruzione stampa il nome del prodotto '+q.name+' memorizzato nella variabile articolo?', 'print(articolo)',['print("articolo")','articolo = print','display(articolo)'],'print(articolo) stampa il valore, non il nome della variabile.',5),
    make('Quale nome è valido per la quantità di '+q.name+'?', 'quantita_'+q.name.toLowerCase(),['2quantita','quantita prodotto','quantita-prodotto'],'Un nome di variabile non può contenere spazi, trattini o iniziare con una cifra.',6),
    make('Quale valore contiene a dopo a = "'+n+'"?','Una stringa',['Un intero','Un float','Un booleano'],'Le virgolette trasformano anche le cifre in testo.',7),
    make('Come aggiorni il prezzo a '+q.price.toFixed(2)+'?', 'prezzo = '+q.price.toFixed(2),['prezzo == '+q.price.toFixed(2),q.price.toFixed(2)+' = prezzo','prezzo : '+q.price.toFixed(2)],'Il singolo uguale assegna il nuovo valore; == confronta.',8),
    make('Quale istruzione memorizza il costo complessivo usando prezzo e quantita?', 'totale = prezzo * quantita',['totale = prezzo + quantita','totale == prezzo * quantita','prezzo * quantita = totale'],'La moltiplicazione calcola il costo e = lo memorizza in totale.',9)
  ];
}
