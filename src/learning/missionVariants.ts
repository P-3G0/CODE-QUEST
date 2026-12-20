import type { QuizExample, QuizQuestion } from "./missionLogic";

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
  const seed = (safeRun(run)%997)*17+(safeRun(attempt)%997)*7;
  const n=3+seed%9, k=2+seed%5, price=2+seed%6, name= getMissionVariant(seed).guided.name;
  const make=(question:string,correct:string,wrong:string[],explanation:string,index:number,example?:QuizExample):QuizQuestion=>{
    const options=[correct,...wrong], rotate=(seed+index*3)%4;
    const difficulty = (["Base","Intermedio","Applicazione","Avanzato"] as const)[Math.floor(index/5)];
    return {question, options:options.slice(rotate).concat(options.slice(0,rotate)),correctIndex:(4-rotate)%4,explanation,example,difficulty};
  };
  return [
    make("A cosa serve una variabile?", "A conservare un valore con un nome", ["A colorare lo schermo","A chiudere Python","A ripetere una istruzione"], "Una variabile associa un nome a un valore.",0),
    make("Come assegni il numero "+n+" alla quantità?", "quantita = "+n, ["quantita == "+n,n+" = quantita","quantita : "+n], "Un solo = assegna il valore di destra al nome di sinistra.",1),
    make("Che tipo ha quantita = "+n+"?", "int", ["str","float","bool"], "Un numero intero senza punto decimale è int.",2,{expression:"type("+n+")",result:"<class 'int'>"}),
    make("Che tipo ha prezzo = "+price+".50?", "float", ["int","str","bool"], "Un numero con punto decimale è float.",3,{expression:"type("+price+".50)",result:"<class 'float'>"}),
    make("Come assegni il nome "+name+" come testo?", 'articolo = "'+name+'"', ['articolo == "'+name+'"','"'+name+'" = articolo','articolo = '+name], "Il testo si scrive tra virgolette e si assegna con =.",4),
    make("Quale nome di variabile è valido?", "prezzo_prodotto", ["2prezzo","prezzo prodotto","prezzo-prodotto"], "Usa lettere, underscore e cifre non iniziali, senza spazi o trattini.",5),
    make("Che tipo ha disponibile = True?", "bool", ["int","str","float"], "True e False sono valori booleani.",6),
    make("Con prezzo = "+price+", cosa stampa print(prezzo)?", String(price), ["prezzo","print(prezzo)","Niente"], "print mostra il valore contenuto nella variabile.",7,{expression:"print("+price+")",result:String(price)}),
    make('Che tipo ha codice = "'+n+'"?', "str", ["int","float","bool"], "Le virgolette trasformano anche le cifre in testo.",8),
    make("Con scorta = "+n+"; scorta = scorta + "+k+", qual è la scorta?", String(n+k), [String(n),String(n+k+1),String(n+k+2)], "La nuova assegnazione sostituisce il valore precedente.",9,{expression:n+" + "+k,result:String(n+k)}),
    make("Ci sono "+n+" prodotti da €"+price+" ciascuno. Qual è il totale?", String(n*price), [String(n*price+1),String(n*price-1),String(n*price+2)], "Moltiplica il prezzo unitario per la quantità.",10,{expression:price+" * "+n,result:String(price*n)}),
    make("Quale istruzione calcola e salva il costo complessivo?", "totale = prezzo * quantita", ["totale = prezzo + quantita","totale == prezzo * quantita","prezzo * quantita = totale"], "Il simbolo * moltiplica; = salva il risultato.",11),
    make("Scorta iniziale "+(n+k)+", venduti "+k+" prodotti: quale formula aggiorna scorta?", "scorta = scorta - "+k, ["scorta == scorta - "+k,"scorta = scorta + "+k,"scorta = "+k], "Sottrai i prodotti venduti dalla scorta precedente.",12,{expression:(n+k)+" - "+k,result:String(n)}),
    make("Con articolo = "+JSON.stringify(name)+", cosa stampa print(\"articolo\")?", "articolo", [name,"Niente","Errore"], "Con le virgolette print mostra il testo letterale, non il valore della variabile.",13),
    make("Due spese costano €"+n+" e €"+k+". Quale istruzione salva la somma usando spesa1 e spesa2?", "totale = spesa1 + spesa2", ["totale == spesa1 + spesa2","totale = spesa1 * spesa2","totale = spesa1 - spesa2"], "Somma i due importi e assegna il risultato a totale.",14,{expression:n+" + "+k,result:String(n+k)}),
    make("Esegui a = "+n+"; b = a; a = "+(n+1)+". Quanto vale b?", String(n), [String(n+1),String(n+2),"a"], "b conserva il valore assegnato prima della modifica di a.",15),
    make('Cosa stampa print("'+n+'" + "'+k+'")?', String(n)+String(k), [String(n+k),String(n*k),"Errore"], "Il + fra stringhe unisce i testi, non somma i numeri.",16,{expression:JSON.stringify(String(n))+" + "+JSON.stringify(String(k)),result:JSON.stringify(String(n)+String(k))}),
    make("Esegui prezzo = "+price+"; quantita = "+n+"; totale = prezzo * quantita; quantita = "+(n+1)+". Quanto vale totale?", String(price*n), [String(price*(n+1)),String(price*n+1),String(price*n-1)], "totale conserva il calcolo già eseguito: per aggiornarlo serve una nuova assegnazione.",17),
    make("Una cassa vende "+n+" articoli da €"+price+" e "+k+" articoli da €1. Quanto stampa il totale dei due gruppi?", String(n*price+k), [String(n*price+k+1),String(n*price+k-1),String(n*price+k+2)], "Calcola i due subtotali e sommali.",18,{expression:n+" * "+price+" + "+k+" * 1",result:String(n*price+k)}),
    make("Il codice usa totale == prezzo * quantita prima di print(totale). Come correggi la riga?", "totale = prezzo * quantita", ["totale = prezzo","totale = quantita","totale = prezzo + quantita"], "== confronta; per creare il totale devi usare un'assegnazione con =.",19)
  ];
}
