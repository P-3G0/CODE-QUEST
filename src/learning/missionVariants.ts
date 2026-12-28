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
  const make=(question:string,correct:string,wrong:string[],explanation:string,index:number,example?:QuizExample,code?:string):QuizQuestion=>{
    const options=[correct,...wrong], rotate=(seed+index*3)%4;
    const difficulty = (["Base","Intermedio","Applicazione","Avanzato"] as const)[Math.floor(index/5)];
    return {question, code, options:options.slice(rotate).concat(options.slice(0,rotate)),correctIndex:(4-rotate)%4,explanation,example,difficulty};
  };
  return [
    make("A cosa serve una variabile?", "A conservare un valore con un nome", ["A colorare lo schermo","A chiudere Python","A ripetere una istruzione"], "Una variabile associa un nome a un valore.",0),
    make("Come assegni il numero "+n+" alla quantità?", "quantita = "+n, ["quantita == "+n,n+" = quantita","quantita : "+n], "Il simbolo `=` assegna un valore.\nIl nome della variabile va a sinistra.",1),
    make("Assegnazione: `quantita = "+n+"`\n\nQual è il tipo di dato della variabile quantita?", "int", ["str","float","bool"], "`int` indica un numero intero.\nNon contiene un punto decimale.",2,{expression:"type("+n+")",result:"<class 'int'>"}),
    make("Assegnazione: `prezzo = "+price+".50`\n\nQual è il tipo di dato della variabile prezzo?", "float", ["int","str","bool"], "`float` indica un numero decimale.\nIn Python si usa il punto come separatore decimale.",3,{expression:"type("+price+".50)",result:"<class 'float'>"}),
    make("Come assegni il nome "+name+" come testo?", 'articolo = "'+name+'"', ['articolo == "'+name+'"','"'+name+'" = articolo','articolo = '+name], "Il testo va tra virgolette (`str`).\nUsa `=` per assegnarlo alla variabile.",4),
    make("Quale nome di variabile è valido?", "prezzo_prodotto", ["2prezzo","prezzo prodotto","prezzo-prodotto"], "Sono ammessi lettere, underscore e cifre.\nUna cifra non può essere il primo carattere.\nSpazi e trattini non sono ammessi.",5),
    make("Assegnazione: `disponibile = True`\n\nQual è il tipo di dato della variabile disponibile?", "bool", ["int","str","float"], "`bool` indica un valore logico.\nPuò valere `True` o `False`.",6),
    make("Dato iniziale: `prezzo = "+price+"`\n\nChe cosa viene stampato eseguendo `print(prezzo)`?", String(price), ["prezzo","print(prezzo)","Niente"], "`print(prezzo)` mostra il valore contenuto nella variabile.",7,{expression:"print("+price+")",result:String(price)}),
    make('Che tipo ha codice = "'+n+'"?', "str", ["int","float","bool"], "`str` indica un testo.\nLe cifre tra virgolette sono testo, non numeri.",8),
    make("Qual è il valore finale di scorta?", String(n+k), [String(n),String(n+k+1),String(n+k+2)], "Prima si calcola la somma a destra di `=`.\nIl nuovo valore sostituisce quello precedente.",9,{expression:n+" + "+k,result:String(n+k)},"scorta = "+n+"\nscorta = scorta + "+k),
    make("Dati della vendita:\nQuantità: "+n+" prodotti\nPrezzo unitario: "+price+" €\n\nQual è il costo totale in euro?", String(n*price), [String(n*price+1),String(n*price-1),String(n*price+2)], "Moltiplica il prezzo unitario per la quantità.",10,{expression:price+" * "+n,result:String(price*n)}),
    make("Quale istruzione calcola e salva il costo complessivo?", "totale = prezzo * quantita", ["totale = prezzo + quantita","totale == prezzo * quantita","prezzo * quantita = totale"], "`*` moltiplica prezzo e quantità.\n`=` salva il risultato nella variabile.",11),
    make("Dati di magazzino:\nScorta iniziale: "+(n+k)+" prodotti\nProdotti venduti: "+k+"\n\nQuale istruzione aggiorna la variabile scorta sottraendo i prodotti venduti?", "scorta = scorta - "+k, ["scorta == scorta - "+k,"scorta = scorta + "+k,"scorta = "+k], "Sottrai i prodotti venduti dalla scorta precedente.",12,{expression:(n+k)+" - "+k,result:String(n)}),
    make("Dato iniziale: `articolo = "+JSON.stringify(name)+"`\n\nChe cosa viene stampato eseguendo `print(\"articolo\")`?", "articolo", [name,"Niente","Errore"], "`print()` mostra il testo tra virgolette.\nNon legge il valore della variabile con quel nome.",13),
    make("Dati delle spese:\n`spesa1 = "+n+"`\n`spesa2 = "+k+"`\n\nQuale istruzione somma le due spese e salva il risultato nella variabile totale?", "totale = spesa1 + spesa2", ["totale == spesa1 + spesa2","totale = spesa1 * spesa2","totale = spesa1 - spesa2"], "Somma i due importi e assegna il risultato a totale.",14,{expression:n+" + "+k,result:String(n+k)}),
    make("Quanto vale b dopo queste istruzioni?", String(n), [String(n+1),String(n+2),"a"], "`b` riceve il valore di `a`.\nRiassegnare `a` non modifica `b`.",15,undefined,"a = "+n+"\nb = a\na = "+(n+1)),
    make('Cosa stampa print("'+n+'" + "'+k+'")?', String(n)+String(k), [String(n+k),String(n*k),"Errore"], "Con due valori `str`, il simbolo `+` unisce i testi.\nNon somma i numeri.",16,{expression:JSON.stringify(String(n))+" + "+JSON.stringify(String(k)),result:JSON.stringify(String(n)+String(k))}),
    make("Quanto vale totale dopo queste istruzioni?", String(price*n), [String(price*(n+1)),String(price*n+1),String(price*n-1)], "`totale` conserva il risultato del calcolo precedente.\nCambiare la quantità non lo ricalcola.\nServe una nuova assegnazione.",17,undefined,"prezzo = "+price+"\nquantita = "+n+"\ntotale = prezzo * quantita\nquantita = "+(n+1)),
    make("La cassa registra due gruppi di articoli:\n- "+n+" articoli da "+price+" € ciascuno\n- "+k+" articoli da 1 € ciascuno\n\nQual è l’importo complessivo della vendita in euro?", String(n*price+k), [String(n*price+k+1),String(n*price+k-1),String(n*price+k+2)], "Calcola separatamente il costo di ciascun gruppo.\nSomma i due subtotali.",18,{expression:n+" * "+price+" + "+k+" * 1",result:String(n*price+k)}),
    make("Obiettivo: calcolare il costo complessivo e salvarlo in totale.\nIstruzione errata: `totale == prezzo * quantita`\n\nQuale istruzione la sostituisce correttamente?", "totale = prezzo * quantita", ["totale = prezzo","totale = quantita","totale = prezzo + quantita"], "`==` confronta due valori.\nPer creare il totale usa un'assegnazione con `=`.",19)
  ];
}

