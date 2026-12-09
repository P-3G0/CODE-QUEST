import type { CourseConfig } from "./types";
const q = (id:string,levelId:string,prompt:string,options:[string,string,string],correct:string,explanation:string) => ({id,levelId,prompt,options:options.map((label,i)=>({id:["a","b","c"][i],label})),correct,explanation});
export const pythonAssessment: CourseConfig = {
 courseId:"python", title:"Python",
 levels:[
  {id:"fondamenta",label:"Fondamenta",description:"Istruzioni, variabili, tipi e primi calcoli."},
  {id:"intermedio",label:"Intermedio",description:"Condizioni, cicli, liste e conversioni."},
  {id:"avanzato",label:"Avanzato",description:"Funzioni, dizionari e gestione degli errori."}
 ],
 questions:[
  q("f1","fondamenta",'Che cosa visualizza print("Lotto A")?',['Il testo Lotto A nell’output','Crea una variabile Lotto','Salva un file'],"a","print() mostra nell’output il valore ricevuto."),
  q("f2","fondamenta",'Dopo codice = "QC-18", che tipo di dato contiene codice?',['int','str','float'],"b","Un testo tra virgolette è una stringa (str)."),
  q("f3","fondamenta","Dopo campioni = 12 e poi campioni = 15, cosa contiene la variabile?",["27","12","15"],"c","La seconda assegnazione sostituisce il valore precedente."),
  q("f4","fondamenta","Quale valore è un numero decimale?",['"98.6"','98.6','98'],"b","98.6 senza virgolette è un float."),
  q("f5","fondamenta","Quale istruzione mostra il contenuto della variabile esito?",["print(esito)","show esito","output = esito()"],"a","print(esito) visualizza il valore della variabile."),
  q("f6","fondamenta","Qual è il risultato di 7 + 3 * 2?",["20","13","17"],"b","La moltiplicazione viene prima: 7 + 6 = 13."),
  q("i1","intermedio","Quale condizione verifica che scarto sia maggiore di 5?",["scarto = 5","scarto > 5","scarto < 5"],"b","> verifica che il valore sia strettamente maggiore."),
  q("i2","intermedio","Quante volte viene eseguito il corpo di for n in range(3)?",["2","3","4"],"b","range(3) produce 0, 1 e 2: tre iterazioni."),
  q("i3","intermedio",'Come si converte il testo "24" in un intero?',['int("24")',"str(24)",'float("ventiquattro")'],"a","int() converte una stringa numerica in un intero."),
  q("i4","intermedio","Quale struttura conserva più valori in sequenza?",["Una lista, ad esempio [4, 8, 12]","Un singolo int","Una funzione print()"],"a","Una lista raccoglie più elementi ordinati."),
  q("i5","intermedio","Quale ramo viene eseguito se la condizione if è falsa?",["else, se presente","Sempre if","Nessun ramo anche se c’è else"],"a","else gestisce il caso in cui la condizione if è falsa."),
  q("i6","intermedio","Quale espressione calcola la percentuale di scarto?",["scarti / totale * 100","totale - scarti * 100","scarti + totale / 100"],"a","La quota scarti/totale moltiplicata per 100 è la percentuale."),
  q("a1","avanzato","Quale parola chiave definisce una funzione?",["function","def","fun"],"b","Le funzioni si definiscono con def."),
  q("a2","avanzato","Cosa restituisce una funzione senza return esplicito?",["0","False","None"],"c","Python restituisce implicitamente None."),
  q("a3","avanzato","Quale struttura associa una chiave a un valore?",["dict","tuple","set"],"a","Un dizionario (dict) memorizza coppie chiave-valore."),
  q("a4","avanzato","Quale blocco intercetta un errore durante l’esecuzione?",["if / else","try / except","for / while"],"b","try contiene il codice da tentare; except gestisce l’eccezione."),
  q("a5","avanzato","Cosa produce [x * 2 for x in [1, 2, 3]]?",["[2, 4, 6]","[1, 2, 3, 2]","6"],"a","La list comprehension crea una lista raddoppiando ogni elemento."),
  q("a6","avanzato","Quale istruzione importa il modulo matematico standard?",["include math","using math","import math"],"c","import math rende disponibili le funzioni del modulo math.")
 ]
};
