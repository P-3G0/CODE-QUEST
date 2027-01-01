import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {readFileSync,writeFileSync} from "node:fs";
import {createServer} from "vite";
const vite=await createServer({server:{middlewareMode:true},appType:"custom"});
const sample=(title,code,expected,points)=>({title,code,expected,points});
const demos={
 variables:[
 sample("Una variabile conserva un valore","prezzo = 2.5\nprint(prezzo)\nprint('prezzo')","2.5\nprezzo",["Il nome prezzo è collegato a un numero decimale.","print(prezzo) legge il valore; le virgolette stampano il testo letterale."]),
 sample("Aggiornare la scorta","scorta = 10\nscorta = scorta - 2\nprint(scorta)","8",["Il valore precedente di scorta è 10. Python calcola 10 - 2 prima di assegnare 8 allo stesso nome."]),
 sample("Copiare un numero","a = 3\nb = a\na = 4\nprint(b)","3",["b riceve il numero 3 quando viene eseguita l'assegnazione.","Cambiare a non modifica il numero già assegnato a b."])
 ],
 conditions:[
 sample("Decisione con if ed else","temperatura = 8\nif temperatura > 5:\n    print('Controlla il deposito')\nelse:\n    print('Temperatura OK')","Controlla il deposito",["8 è maggiore di 5: la condizione è vera. Viene eseguito soltanto il ramo if."]),
 sample("Tre alternative","voto = 7\nif voto < 0:\n    print('Non valido')\nelif voto >= 6:\n    print('Superato')\nelse:\n    print('Riprova')","Superato",["Il primo controllo è falso. Il secondo è vero: Python salta i rami successivi."]),
 sample("Soglia e tessera","tessera = True\ntotale = 5\nsconto = tessera and totale >= 5\nprint(sconto)","True",["and richiede entrambe le condizioni.","Il confronto >= include il valore 5."])
 ],
 cycles:[
 sample("Il limite di range è escluso","for i in range(4):\n    print(i)","0\n1\n2\n3",["range(4) genera 0, 1, 2 e 3. La variabile i cambia a ogni iterazione."]),
 sample("Accumulare il totale","totale = 0\nfor i in range(1, 4):\n    totale = totale + i\nprint(totale)","6",["La variabile totale parte da 0, poi accumula i valori 1, 2 e 3.","La stampa è fuori dal ciclo: avviene una volta sola."]),
 sample("Contare con una condizione","difetti = 0\nfor i in range(1, 7):\n    if i % 3 == 0:\n        difetti += 1\nprint(difetti)","2",["Il resto zero individua i multipli di 3.","Il contatore aumenta soltanto per 3 e 6."])
 ]
};
try {
 const {ALL_EXTRA_TOPICS,ALL_TOPIC_ORDER}=await vite.ssrLoadModule("/src/learning/pythonModules.ts");
 for(const m of ALL_EXTRA_TOPICS)demos[m.id]=m.lessons.map(l=>({
   title:l.title,code:l.example,expected:l.example.includes("input()")?"Pratiche: 4":l.result,points:l.points,
   ...(l.example.includes("input()")?{input:"4\n"}:{})
 }));
 const expansion=JSON.parse(readFileSync("src/learning/pythonLessonExpansion.json","utf8"));
 assert.deepEqual(Object.keys(expansion).sort(),[...ALL_TOPIC_ORDER].sort());
 for(const topic of ALL_TOPIC_ORDER)demos[topic].push(...expansion[topic]);
 assert.deepEqual(Object.keys(demos),[...ALL_TOPIC_ORDER]);
 const r=spawnSync("python3",["scripts/python-lesson-trace.py"],{input:JSON.stringify(demos),encoding:"utf8",timeout:20000,maxBuffer:8*1024*1024});
 assert.equal(r.status,0,r.stderr);
 const json=JSON.stringify(JSON.parse(r.stdout))+"\n";
 const path="src/learning/pythonLessonTraces.json";
 if(process.argv.includes("--check"))assert.equal(readFileSync(path,"utf8"),json,"Lesson traces must match actual Python execution");
 else writeFileSync(path,json);
 const data=JSON.parse(json),total=Object.values(data).flat();
 console.log("PASS",total.length,"Python lesson examples,",total.reduce((n,d)=>n+d.steps.length,0),"real execution snapshots,",Object.keys(data).length,"missions");
}finally{await vite.close();}
