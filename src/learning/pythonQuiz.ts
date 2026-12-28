import type { QuizQuestion } from "./missionLogic";
import type { ExtraTopic } from "./pythonModules";
type Row = [string,string,string,string,string,string];
type Trace = [string,string,string,string,string,string];
const bank:Record<ExtraTopic,Row[]> = {
 io:[
 ["Quale funzione acquisisce testo?","input()","print()","int()","len()","input() legge un valore e restituisce str."],
 ["Qual è il tipo restituito da input()?","str","int","float","bool","Anche inserendo cifre, input() restituisce testo."],
 ["La variabile testo contiene un numero intero scritto come stringa.\n\nQuale espressione lo converte in un numero intero?","int(testo)","str(testo)","print(testo)","bool(testo)","int() converte una stringa intera in un numero."],
 ["Quale simbolo introduce un commento?","#","//","@","$","Python ignora il testo dopo # sulla riga."],
 ["Hai la stringa `'2.5'`.\n\nQuale espressione la converte in un numero decimale?","float('2.5')","int('2.5')","bool('2.5')","print('2.5')","float() converte il testo decimale."],
 ["Come inserisci n in una f-string?",'f"{n}"','"{n}"','f"n"','"{int}"',"La f-string valuta le espressioni nelle graffe."],
 ["Quale valore è falso quando convertito con bool()?","''","'False'","'0'","'no'","Una stringa vuota è falsa. Le stringhe non vuote sono vere."],
 ["Cosa accade con int('abc')?","ValueError","0","None","abc","Il testo non è convertibile in intero."],
 ["Quale funzione mostra un risultato?","print()","input()","float()","type()","print() scrive l'output."],
 ["Quale stringa contiene un numero decimale convertibile?","'3.5'","'3,5'","'tre'","'3 5'","Python richiede il punto decimale."],
 ["Qual è il tipo di dato del valore `2.0`?","float","str","int","bool","Un valore con punto decimale è float."],
 ["Perché convertire un input prima di sommare?","Per eseguire un calcolo numerico","Per cambiare il nome","Per eliminare print","Per usare un commento","Due stringhe concatenate non producono una somma numerica."]
 ],
 arithmetic:[
 ["Quale operatore calcola il resto?","%","//","/","**","% restituisce il resto."],
 ["Quale operatore calcola la potenza?","**","^","*","//","** eleva a potenza."],
 ["Quale operatore divide con quoziente intero?","//","%","*","+","// produce il quoziente arrotondato verso il basso."],
 ["Quale operazione ha precedenza su +?","*","=","print","input","La moltiplicazione precede la somma."],
 ["Come alteri la precedenza?","Con parentesi","Con commenti","Con virgolette","Con backslash","Le parentesi fanno valutare prima l'espressione interna."],
 ["Che tipo produce 6 / 3?","float","str","int","bool","/ restituisce float anche se il risultato è intero."],
 ["Come puoi rappresentare un importo in centesimi evitando approssimazioni dei numeri decimali?","Come interi","Come testo non convertito","Come bool","Come lista vuota","Usare centesimi interi evita approssimazioni binarie."],
 ["Dati disponibili:\nprezzo: costo unitario\nquantita: numero di prodotti venduti\n\nQuale espressione calcola l’importo complessivo della vendita?","prezzo * quantita","prezzo + quantita","prezzo / quantita","prezzo - quantita","Moltiplica prezzo unitario e quantità."],
 ["Quale istruzione aggiorna saldo aggiungendo 5?","saldo += 5","saldo == 5","saldo -= 5","5 = saldo","+= somma e riassegna."],
 ["Cosa accade con 4 / 0?","ZeroDivisionError","0","4","None","Non si divide per zero."],
 ["Quale espressione è un quoziente intero?","17 // 5","17 % 5","17 / 5","17 ** 5","// restituisce il quoziente."],
 ["Quale calcolo restituisce solo il resto?","totale % capienza","totale // capienza","totale * capienza","totale + capienza","% individua la parte residua."]
 ],
 "while-loops":[
 ["Quando viene eseguito il corpo di un ciclo `while`?","Finché la condizione è vera","Una sola volta","Sempre 10 volte","Finché è falsa","while verifica la condizione prima di ogni giro."],
 ["Quale istruzione interrompe immediatamente il ciclo in corso?","break","continue","else","print","break termina il ciclo."],
 ["Cosa fa continue?","Salta al giro successivo","Termina il programma","Aggiunge una iterazione","Stampa il contatore","continue salta il resto del blocco."],
 ["Quale istruzione aumenta i?","i += 1","i == 1","i = i - 1","i < 1","Aggiorna il contatore."],
 ["Quando while può fare zero giri?","La condizione iniziale è falsa","La condizione iniziale è vera","Sempre","Mai","La verifica precede la prima iterazione."],
 ["Come eviti un ciclo infinito di conteggio?","Aggiorna il contatore","Rimuovi la condizione","Usa solo print","Usa continue senza aggiornare","Il contatore deve raggiungere l'uscita."],
 ["Dove inizializzi un accumulatore?","Prima del ciclo","Dentro a ogni giro","Dopo la stampa","Non serve","Il totale deve conservare i valori precedenti."],
 ["Dove stampi solo la somma finale?","Dopo il ciclo","Ad ogni giro","Prima di inizializzare","Nella condizione","Stampa fuori dal blocco."],
 ["Il ciclo deve continuare finché i non supera la soglia, uguaglianza inclusa.\n\nQuale condizione rappresenta questa regola?","i <= soglia","i < soglia","i != soglia","i > soglia","<= include l'uguaglianza."],
 ["Quale ciclo è naturale con un numero di giri noto?","for","try","class","import","for e range facilitano una sequenza nota."],
 ["Quale scelta rischia ciclo infinito?","while True senza break","while False","while i < 0 con i=0","for range(0)","Serve una condizione di arresto."],
 ["Cosa fare prima di continue se serve avanzare?","Aggiornare i","Azzerare tutto","Eliminare while","Stampare un commento","continue salta le istruzioni successive."]
 ],
 strings:[
 ["Qual è l'indice del primo carattere?","0","1","-1","2","Python usa indici da zero."],
 ["Qual è l'indice dell'ultimo carattere?","-1","0","len(s)","1","-1 accede all'ultimo carattere."],
 ["Quale metodo elimina spazi ai bordi?","strip()","upper()","split()","join()","strip() rimuove i caratteri di spazio alle estremità."],
 ["Quale metodo rende maiuscolo?","upper()","lower()","strip()","len()","upper() restituisce testo maiuscolo."],
 ["Cosa restituisce split()?","Una lista","Un intero","Un bool","Una funzione","split() separa componenti in una lista."],
 ["Quale metodo unisce più stringhe?","join()","split()","replace()","int()","join() usa il separatore su cui è chiamato."],
 ["Quale slicing prende tre caratteri iniziali?","s[:3]","s[3:]","s[-1]","s[3]","Lo stop 3 è escluso."],
 ["Le stringhe sono modificabili per indice?","No","Sì, sempre","Solo se numeriche","Solo con print","Le stringhe sono immutabili."],
 ["La variabile s contiene una stringa.\n\nQuale espressione sostituisce tutte le occorrenze di 'a' con 'b'?","s.replace('a','b')","s.split('a','b')","s.strip('a','b')","s.join('a','b')","replace crea una nuova stringa."],
 ["Quale espressione restituisce il numero di caratteri della stringa s?","len(s)","s.count()","int(s)","s.size()","len() restituisce la lunghezza."],
 ["Quale metodo rende minuscolo?","lower()","upper()","strip()","split()","lower() crea testo minuscolo."],
 ["Come cerchi un frammento in una stringa?","'a' in s","'a' = s","s % 'a'","s // 'a'","in verifica l'appartenenza."]
 ],
 lists:[
 ["Quale notazione crea una lista?","[1, 2]","(1, 2)","{1, 2}","'1,2'","Le parentesi quadre delimitano una lista."],
 ["Quale metodo aggiunge in coda?","append()","get()","upper()","split()","append aggiunge un elemento."],
 ["Quale funzione conta gli elementi?","len()","print()","int()","input()","len() restituisce la lunghezza."],
 ["Qual è l’indice del primo elemento di una lista Python?","0","1","-1","2","Gli indici partono da zero."],
 ["Quale funzione ordina restituendo una nuova lista?","sorted()","len()","append()","sum()","sorted restituisce una lista ordinata."],
 ["Quale istruzione assegna il valore 9 al primo elemento di lista?","lista[0] = 9","lista[1] = 9","lista = 9","lista[0] == 9","L'indice zero identifica il primo."],
 ["Quale notazione è una tupla?","(2, 5)","[2, 5]","{2, 5}","'2,5'","La virgola costruisce la tupla."],
 ["Cosa accade modificando una tupla per indice?","TypeError","Funziona sempre","Crea una lista","La svuota","Le tuple sono immutabili."],
 ["Quale funzione totalizza una lista numerica?","sum()","len()","sorted()","str()","sum() somma gli elementi."],
 ["Quale istruzione permette di scorrere tutti gli elementi di lista, uno alla volta?","for x in lista:","if x in lista:","def lista:","print for lista","for scorre gli elementi."],
 ["Quale lista è vuota?","[]","[0]","['']","[False]","[] non contiene elementi."],
 ["Quale espressione restituisce l’ultimo elemento di lista?","lista[-1]","lista[0]","lista[len(lista)]","lista[-0]","-1 identifica l'ultimo."]
 ],
 collections:[
 ["Quale struttura associa chiavi a valori?","dict","str","int","float","Il dizionario mappa chiavi a valori."],
 ["Quale metodo legge un valore con default?","get()","append()","strip()","join()","get evita KeyError in caso di chiave assente."],
 ["Quale metodo restituisce coppie chiave-valore?","items()","len()","split()","upper()","items() permette di iterare sulle coppie."],
 ["Quale struttura elimina duplicati?","set","list","str","float","Il set conserva elementi unici."],
 ["Il dizionario si chiama d.\n\nQuale espressione verifica se chiave è presente in d?","chiave in d","chiave = d","d % chiave","d / chiave","in controlla le chiavi del dizionario."],
 ["Il dizionario si chiama d.\n\nQuale istruzione assegna il valore 3 alla chiave 'A'?","d['A'] = 3","d('A') = 3","d = 'A'","d == 3","L'accesso per chiave consente l'assegnazione."],
 ["Quale crea un set vuoto?","set()","{}","[]","()","{} crea un dict vuoto."],
 ["Un set conserva l'ordine di inserimento?","Non è garantito","Sì, sempre","Solo interi","Solo stringhe","Ordina se l'output richiede un ordine."],
 ["La variabile s contiene un set.\n\nQuale espressione restituisce una lista ordinata dei suoi elementi?","sorted(s)","s[0]","s.append(1)","s.lower()","sorted produce una lista ordinata."],
 ["Due chiavi uguali in un dict possono coesistere?","No","Sì","Solo numeri","Solo testo","Il valore della chiave viene aggiornato."],
 ["Devi leggere un conteggio da un dizionario. Se la chiave manca, vuoi ottenere 0 prima di incrementarlo.\n\nQuale metodo permette di specificare un valore predefinito?","get(chiave,0)","append(chiave)","strip(chiave)","int(chiave)","Parti da zero se la chiave manca."],
 ["Quale funzione conta elementi distinti di lista x?","len(set(x))","len(x)","sum(x)","str(x)","Con set elimini i duplicati."]
 ],
 functions:[
 ["Quale parola definisce una funzione?","def","class","for","import","def introduce una funzione."],
 ["Quale parola chiave restituisce un valore al chiamante di una funzione?","return","print","input","break","return consegna il valore al chiamante."],
 ["Cosa restituisce una funzione senza return?","None","0","False","Una stringa vuota","Il risultato implicito è None."],
 ["Quale istruzione chiama la funzione doppio passando 3 come argomento?","doppio(3)","doppio[3]","def doppio(3)","doppio = 3","Le parentesi contengono gli argomenti."],
 ["Devi definire la funzione f con un parametro x che vale 2 se non viene passato alcun argomento.\n\nQuale dichiarazione è corretta?","def f(x=2):","def f(x==2):","def f(2=x):","f(x=2)","= nel parametro assegna un default."],
 ["Cosa identifica un parametro?","Nome definito nella funzione","Valore stampato","Tipo di file","Indice della lista","Gli argomenti riempiono i parametri."],
 ["Quale istruzione interrompe una funzione e restituisce?","return risultato","print(risultato)","continue","input()","return termina la funzione."],
 ["Una variabile creata dentro una funzione è normalmente?","Locale","Globale sempre","Un modulo","Un commento","Lo scope locale separa le variabili."],
 ["Perché usare funzioni?","Riutilizzare istruzioni","Eliminare tutte le variabili","Impedire i test","Sostituire Python","Permettono riuso e test."],
 ["Dove scrivi il blocco di funzione?","Indentato sotto def","Sulla riga senza due punti","Fuori dal file","In virgolette","Il blocco segue def e due punti."],
 ["Se assegni il risultato di una chiamata a print() a una variabile, quale valore riceve la variabile?","None","Il testo stampato","Sempre True","Il numero stampato","print mostra ma non restituisce il testo."],
 ["Quale istruzione chiama la funzione f passando i numeri 2 e 3 come argomenti?","f(2, 3)","f[2, 3]","f(2:3)","f = 2,3","La virgola separa gli argomenti."]
 ],
 exceptions:[
 ["Quale blocco contiene le istruzioni rischiose?","try","except","finally","return","try esegue il codice che può fallire."],
 ["Quale eccezione solleva l’espressione `int('abc')`?","ValueError","ZeroDivisionError","IndexError","TypeError","Il contenuto non è numerico."],
 ["Quale eccezione solleva la divisione `7 / 0`?","ZeroDivisionError","ValueError","KeyError","None","Divisione per zero non permessa."],
 ["Quando viene eseguito il blocco `except ValueError`?","Quando si verifica ValueError","Sempre","Solo senza errori","Prima di try","except gestisce l'eccezione indicata."],
 ["Quale blocco viene eseguito comunque?","finally","else","except ValueError","return","finally è eseguito anche in caso di errore."],
 ["Quando viene eseguito il blocco else associato a try/except?","Se non ci sono eccezioni","Se c'è un errore","Sempre prima di try","Mai","else è il ramo di successo."],
 ["Quale errore indica sintassi non valida?","SyntaxError","ValueError","IndexError","ZeroDivisionError","Python non interpreta il programma."],
 ["È utile catturare errori specifici?","Sì","No, solo except generico","Solo in classi","Solo nei commenti","Tratta separatamente le cause."],
 ["Quale funzione può generare ValueError con 'x'?","int()","str()","print()","len()","int non interpreta x come intero."],
 ["Cosa accade dopo except gestito?","Il programma può continuare","Python si chiude sempre","Il codice viene cancellato","Il file è obbligatorio","L'eccezione viene gestita."],
 ["Quale stringa converte int()?","'12'","'12x'","'3.2'","'abc'","int accetta cifre intere."],
 ["Perché non nascondere tutti gli errori?","Potresti ignorare difetti reali","Per rendere impossibile il debugging","Perché Python vieta except","Per evitare ogni output","Gestire cause specifiche aiuta a correggere problemi."]
 ],
 files:[
 ["Quale funzione apre un file?","open()","print()","input()","int()","open crea un oggetto file."],
 ["Quale modalità di apertura di un file permette di leggerlo?","r","w","a","x","r apre in lettura."],
 ["Quale modalità di apertura in scrittura cancella il contenuto precedente del file?","w","r","a","rb","w crea o tronca il file."],
 ["Quale modalità di apertura aggiunge dati alla fine di un file senza cancellarne il contenuto?","a","w","r","x","a scrive in coda."],
 ["Perché usare with open?","Chiude automaticamente il file","Elimina il file","Converte sempre in numeri","Apre un sito","with gestisce la risorsa."],
 ["Quale metodo legge l’intero contenuto di un file aperto in lettura?","read()","write()","append()","lower()","read restituisce il contenuto."],
 ["Quale metodo scrive una stringa in un file aperto in scrittura?","write()","read()","items()","get()","write salva una stringa."],
 ["Cosa restituisce csv.reader per ciascuna riga?","Una lista di stringhe","Sempre un int","Una classe","Un bool","Le colonne vanno convertite."],
 ["Come salti la prima riga del reader?","next(reader)","reader[0] = 0","print(reader)","int(reader)","next consuma la prossima riga."],
 ["Quale modulo legge CSV?","csv","math","statistics","random","csv gestisce valori separati e virgolette."],
 ["Quale sequenza di escape rappresenta un ritorno a capo in una stringa Python?","\\n","\\t","/n","//","\\n rappresenta una nuova riga."],
 ["In quale spazio lavorano i file del gioco?","File virtuali temporanei","Il disco personale senza autorizzazione","Database remoto","Nessun file","I test usano un ambiente isolato."]
 ],
 modules:[
 ["Quale parola chiave carica un modulo?","import","def","class","return","import rende disponibile il modulo."],
 ["Quale modulo ha sqrt()?","math","csv","statistics","io","math contiene funzioni matematiche."],
 ["Hai eseguito `import math`.\n\nCome richiami la funzione radice quadrata del modulo math?","math.sqrt(9)","sqrt.math(9)","math(9)","import.sqrt(9)","Il punto accede al nome nel modulo."],
 ["Quale istruzione importa il modulo statistics utilizzando st come nome alternativo (alias)?","import statistics as st","import st = statistics","from st to statistics","statistics as import","as crea un nome alternativo."],
 ["Quale funzione arrotonda verso l'alto?","math.ceil()","math.floor()","math.sqrt()","math.sin()","ceil restituisce il minimo intero non minore del valore."],
 ["Quale funzione del modulo math arrotonda un numero verso il basso?","math.floor()","math.ceil()","math.sqrt()","statistics.mean()","floor restituisce il massimo intero non maggiore."],
 ["Quale modulo offre la media aritmetica?","statistics","csv","io","pathlib","statistics contiene mean."],
 ["Quale funzione del modulo statistics calcola la mediana?","statistics.median()","statistics.mean()","math.sqrt()","math.floor()","La mediana è il valore centrale."],
 ["Come importi direttamente sqrt?","from math import sqrt","import sqrt from math","math import sqrt","def sqrt math","from importa un nome dal modulo."],
 ["Perché usare librerie standard?","Riutilizzare funzioni testate","Evitare tutti i controlli","Perdere le lezioni","Impedire import","Non serve riscrivere ogni formula."],
 ["mean([]) produce un valore valido?","No","Sempre 0","Sempre None","Sempre 1","La media di una lista vuota non è definita."],
 ["Quale nome è disponibile dopo import math as m?","m.sqrt","math.sqrt senza altro import","sqrt senza prefisso","m senza funzioni","L'alias sostituisce il nome nel programma."]
 ],
 objects:[
 ["Quale parola dichiara una classe?","class","def","for","import","class definisce un tipo."],
 ["Quale metodo inizializza un'istanza?","__init__","__start__","__class__","main","__init__ configura gli attributi."],
 ["Cosa indica self?","L'istanza corrente","Tutte le classi","Il modulo","La console","self permette di accedere agli attributi."],
 ["La classe si chiama Auto.\n\nQuale istruzione crea un’istanza e la assegna alla variabile a?","a = Auto()","a = class Auto","a = Auto[]","a = def Auto","Chiama la classe."],
 ["Quale espressione legge l’attributo nome dell’oggetto a?","a.nome","nome.a","a[nome]","a::nome","Il punto accede agli attributi."],
 ["Quale dichiarazione definisce il metodo di istanza metodo all’interno di una classe?","def metodo(self):","class metodo(self):","metodo = self:","import metodo","Un metodo è una funzione nella classe."],
 ["Quale istruzione chiama il metodo metodo dell’oggetto a?","a.metodo()","metodo.a()","a[metodo]","a = metodo","Il metodo viene chiamato sull'oggetto."],
 ["Due istanze hanno attributi propri?","Sì","No, tutti uguali","Solo se print","Solo se senza __init__","self distingue le istanze."],
 ["Quale restituisce un risultato da un metodo?","return valore","print(valore)","input(valore)","continue","return consegna il valore."],
 ["Cosa fa self.km = km?","Salva km come attributo","Crea un modulo","Cancella self","Stampa km","Il parametro alimenta l'attributo."],
 ["Perché organizzare oggetti in lista?","Gestire più istanze","Cambiare il tipo class","Impedire metodi","Eliminare tutti i record","Una lista conserva riferimenti agli oggetti."],
 ["Quale pratica rende le classi più comprensibili?","Nomi e metodi coerenti","Tutte variabili globali","Nessun costruttore sempre","Una sola stringa","Organizza stato e comportamento in modo leggibile."]
 ],
 project:[
 ["Quale componente isola una procedura riutilizzabile?","Funzione","Commento","Numero","Virgola","Le funzioni isolano responsabilità."],
 ["Hai letto un numero come stringa e vuoi confrontarlo numericamente con una soglia.\n\nQuale operazione devi eseguire prima del confronto?","Convertirlo","Concatenarlo","Cancellarlo","Stamparlo soltanto","Converti usando int o float."],
 ["Quale struttura conta esiti per categoria?","Dizionario","Bool singolo","Stringa vuota","Modulo math","Una chiave per categoria e un conteggio."],
 ["Quando è valido il valore alla soglia inclusiva?","Quando è uguale o superiore","Solo superiore","Solo minore","Mai",">= include l'uguaglianza."],
 ["Come elabori tutti i record?","for","Un solo print","Un import","Una sola assegnazione","for visita ogni elemento."],
 ["Quale eccezione gestisce conversione non numerica?","ValueError","ZeroDivisionError","KeyError","SyntaxError","int su testo non numerico solleva ValueError."],
 ["Come verifichi un dataset vuoto?","Caso di test esplicito","Non serve","Aggiungi valore casuale","Dividi per zero","Verifica caso limite."],
 ["Cosa deve restituire la funzione di classificazione?","Categoria","Il programma intero","Sempre None","Sempre True","Un'etichetta coerente con le regole."],
 ["La variabile conteggio deve aumentare di 1 per ogni record valido.\n\nQuale istruzione aggiorna il conteggio senza azzerarlo?","conteggio += 1","conteggio == 1","conteggio = 0 a ogni record","print(conteggio)","Incrementa senza azzerare."],
 ["Quale criterio è affidabile per validare codice?","Output e casi di test","Lunghezza delle variabili","Colore del font","Numero di commenti","Confronta comportamento con atteso."],
 ["Cosa fare con dati negativi dichiarati non validi?","Classificarli come errori","Ignorarli sempre","Sommarli agli OK","Cambiare la soglia","Rispetta la regola del problema."],
 ["In quale fase conviene stampare il riepilogo?","Dopo il ciclo","Prima di leggere i dati","Dentro ogni except","Prima di inizializzare","Riepiloga i conteggi finali."]
 ]
};
const T=(code:string,answer:unknown,wrong1:unknown,wrong2:unknown,wrong3:unknown,why:string):Trace=>[code,String(answer),String(wrong1),String(wrong2),String(wrong3),why];
const trace=(id:ExtraTopic,n:number):Trace[]=>{
 switch(id){
 case "io":return [T('print(int("'+n+'") + 2)',n+2,n,n+3,String(n)+"2","int converte prima della somma."),T('print("'+n+'" + "3")',String(n)+"3",n+3,n*3,n-1,"Due str si concatenano."),T('print(float("'+n+'.5")*2)',(n*2+1).toFixed(1),n*2,n*2+2,"Errore","float converte il decimale."),T('print(bool(""))',"False","True","None","0","Il testo vuoto è falso."),T('print(bool("0"))',"True","False","None","0","Una stringa non vuota è vera."),T('n='+n+'\nprint(f"ID-{n}")',"ID-"+n,"ID-n",n,"ID-{n}","La f-string valuta n.")];
 case "arithmetic":return [T('print('+n+'+2*3)',n+6,(n+2)*3,n+5,n+7,"Prima la moltiplicazione."),T('print(('+n+'+2)*3)',(n+2)*3,n+6,n+5,n+7,"Le parentesi vengono valutate prima."),T('print('+ (n*5+2)+' // 5)',n,n+1,n-1,2,"// calcola il quoziente."),T('print('+ (n*5+2)+' % 5)',2,n+5,3,5,"Il resto è due."),T('print('+n+' ** 2)',n*n,n*2,n*n+1,n*n-1,"La potenza eleva al quadrato."),T('print('+n+' * 10 / 5)',(n*2).toFixed(1),n*10,n*5,n*2+1,"La divisione / restituisce float.")];
 case "while-loops":return [T('i=0\nwhile i<'+n+':\n    i+=1\nprint(i)',n,n+1,n-1,0,"Si ferma quando i raggiunge n."),T('i='+n+'\nwhile i>0:\n    i-=1\nprint(i)',0,n,1,-1,"Il decremento raggiunge zero."),T('i=0\nwhile i<'+n+':\n    i+=1\n    if i==2: break\nprint(i)',2,0,n+2,3,"break esce quando i raggiunge due."),T('i=0\nc=0\nwhile i<'+n+':\n    i+=1\n    if i%2: continue\n    c+=1\nprint(c)',Math.floor(n/2),n,n+1,Math.floor(n/2)+1,"Conta soltanto i pari."),T('i=1\ns=0\nwhile i<='+n+':\n    s+=i\n    i+=1\nprint(s)',n*(n+1)/2,n*(n+1)/2+1,n*(n+1)/2-1,0,"Somma da uno alla soglia."),T('i='+n+'\nwhile i<0:\n    i+=1\nprint(i)',n,0,n+1,n-1,"Il blocco non viene eseguito.")];
 case "strings":return [T('print("COD'+n+'"[:3])',"COD","COD"+n,"CO",n,"Lo stop 3 è escluso."),T('print("  Rosso'+n+' ".strip().lower())',"rosso"+n," Rosso"+n+" ","ROSSO"+n,"Rosso"+n,"strip rimuove spazi, lower minuscolo."),T('print("A-B-'+n+'".replace("-","/"))',"A/B/"+n,"A-B-"+n,"AB"+n,"Errore","replace sostituisce i separatori."),T('print(len("AB'+n+'"))',2+String(n).length,3+String(n).length,1+String(n).length,0,"len conta i caratteri."),T('print("-".join(["A","'+n+'","B"]))',"A-"+n+"-B","A"+n+"B","A B "+n,"B-"+n+"-A","join inserisce il separatore."),T('print("ABC'+n+'"[-1])',String(n).slice(-1),"A","C","B","-1 è l'ultimo carattere.")];
 case "lists":return [T('x=['+n+',3]\nx.append(7)\nprint(len(x))',3,2,4,0,"append aggiunge un elemento."),T('x=['+n+',9]\nprint(x[0])',n,9,n+1,0,"L'indice zero è il primo."),T('x=['+n+',1]\nx[1]=7\nprint(x[1])',7,1,0,8,"L'assegnazione modifica l'elemento."),T('print(sum(['+n+',2,3]))',n+5,n+6,n+4,3,"sum accumula tutti i valori."),T('print(sorted(['+n+',1,0]))','[0, 1, '+n+']','['+n+', 1, 0]','[1, 0, '+n+']','[]',"sorted ordina in modo crescente."),T('a,b=('+n+',9)\nprint(a)',n,9,n+1,0,"L'unpacking assegna il primo ad a.")];
 case "collections":return [T('d={"A":'+n+'}\nprint(d.get("B",0))',0,n,1,"Errore","get usa il valore predefinito."),T('d={"A":'+n+'}\nd["A"]+=1\nprint(d["A"])',n+1,n,n-1,0,"L'assegnazione aggiorna il conteggio."),T('print(len(set(['+n+','+n+',1])))',2,3,1,0,"I duplicati sono rimossi."),T('print("A" in {"A":'+n+'})',"True","False","None",n,"in verifica le chiavi."),T('print(len({"A":'+n+',"B":5}))',2,1,3,n+5,"len conta chiavi."),T('print(sorted(set(['+n+',0,1,0])))','[0, 1, '+n+']','['+n+', 0, 1, 0]','[1, 0, '+n+']','[]',"set rimuove duplicati e sorted ordina.")];
 case "functions":return [T('def f(x):\n    return x*2\nprint(f('+n+'))',n*2,n+1,n*2+1,n*2-1,"return restituisce il doppio."),T('def f(x=3):\n    return x+1\nprint(f())',4,3,1,"Errore","Il parametro predefinito vale 3."),T('def f(x):\n    return x+2\nprint(f('+n+'))',n+2,n+3,n+1,0,"La funzione aggiunge 2."),T('def f(a,b):\n    return a-b\nprint(f('+n+',1))',n-1,n+1,n,0,"Gli argomenti sono assegnati ai parametri in ordine."),T('def f(x):\n    x+=1\nprint(f('+n+'))',"None",n+1,n,0,"Senza return il risultato è None."),T('x='+n+'\ndef f(x):\n    return x+9\nprint(f(2), x)',"11 "+n,"11 11","2 "+n,"9 "+n,"Il parametro locale non modifica x globale.")];
 case "exceptions":return [T('try:\n    print(int("'+n+'"))\nexcept ValueError:\n    print("ERR")',n,"ERR",n+1,"None","La conversione riesce."),T('try:\n    print(int("X"))\nexcept ValueError:\n    print("ERR")',"ERR","X",0,"None","L'eccezione è gestita."),T('try:\n    print('+n+'/0)\nexcept ZeroDivisionError:\n    print("ZERO")',"ZERO",0,n,"ValueError","La divisione per zero viene intercettata."),T('try:\n    x=int("'+n+'")\nexcept ValueError:\n    x=0\nelse:\n    x+=1\nprint(x)',n+1,n,0,n-1,"else viene eseguito senza eccezione."),T('try:\n    x=int("no")\nexcept ValueError:\n    x=2\nfinally:\n    x+=1\nprint(x)',3,2,1,0,"finally si esegue dopo except."),T('try:\n    print(int("'+n+'.5"))\nexcept ValueError:\n    print("NO")',"NO",n,n+".5","None","int non accetta un testo decimale.")];
 case "files":return [T('with open("cq.txt","w") as f:\n    f.write("'+n+'")\nwith open("cq.txt") as f:\n    print(f.read())',n,n+1,0,"None","read legge il contenuto scritto."),T('with open("cq.txt","w") as f:\n    f.write("A")\nwith open("cq.txt","a") as f:\n    f.write("B")\nwith open("cq.txt") as f:\n    print(f.read())',"AB","A","B","BA","a accoda il testo."),T('import csv\nr=csv.reader(["A,'+n+'"])\nprint(next(r)[1])',n,"A",n+1,"None","La seconda colonna ha indice 1."),T('import csv\nr=csv.reader(["nome,n","A,'+n+'"])\nnext(r)\nprint(next(r)[0])',"A","nome","n",n,"next consuma l'intestazione."),T('with open("cq.txt","w") as f:\n    f.write("A")\nwith open("cq.txt","w") as f:\n    f.write("B")\nwith open("cq.txt") as f:\n    print(f.read())',"B","A","AB","BA","w sovrascrive."),T('import csv\nr=csv.reader(["A,'+n+'"])\nprint(int(next(r)[1])+2)',n+2,n,n+1,String(n)+"2","Converti la seconda colonna prima della somma.")];
 case "modules":return [T('import math\nprint(math.sqrt('+n*n+'))',n.toFixed(1),n+1,n-1,"Errore","sqrt calcola la radice."),T('import math\nprint(math.ceil('+n+'.2))',n+1,n,n+2,n-1,"ceil arrotonda verso l'alto."),T('import math\nprint(math.floor('+n+'.8))',n,n+1,n+2,n-1,"floor arrotonda verso il basso."),T('import statistics\nprint(statistics.mean(['+n+','+(n+2)+']))',n+1,n,n+2,n+3,"La media è la somma divisa per due."),T('from math import sqrt\nprint(sqrt(49))',"7.0",49,6,8,"La radice di 49 è sette."),T('import statistics as s\nprint(s.median(['+n+',0,'+(n+3)+']))',n,0,n+3,n+1,"La mediana è il valore centrale.")];
 case "objects":return [T('class A:\n    def __init__(self,x):\n        self.x=x\nprint(A('+n+').x)',n,n+1,n-1,0,"__init__ assegna l'attributo."),T('class A:\n    def __init__(self,x):\n        self.x=x\n    def doppio(self):\n        return self.x*2\nprint(A('+n+').doppio())',n*2,n,n*2+1,0,"Il metodo usa lo stato dell'istanza."),T('class A:\n    def __init__(self,x):\n        self.x=x\na=A('+n+')\nb=A(99)\na.x=1\nprint(b.x)',99,1,n,0,"Gli oggetti sono indipendenti."),T('class A:\n    def __init__(self,x):\n        self.x=x\na=A('+n+')\na.x+=1\nprint(a.x)',n+1,n,n-1,0,"L'attributo è aggiornato."),T('class A:\n    def __init__(self,x):\n        self.x=x\n    def valore(self):\n        return self.x\nprint(A('+n+').valore()+A(3).valore())',n+3,n,n+4,n+2,"Due istanze restituiscono i loro valori."),T('class A:\n    def __init__(self,x):\n        self.x=x\nprint(len([A('+n+'), A(2)]))',2,1,3,n+5,"La lista contiene due oggetti.")];
 case "project":return [T('s=0\nfor x in ['+n+',2,3]:\n    if x>=2: s+=x\nprint(s)',n+5,n+3,n+4,0,"Tutti i valori raggiungono la soglia."),T('def valido(x):\n    return x>='+n+'\nprint(valido('+n+'))',"True","False","None",n,"La soglia è inclusiva."),T('d={"OK":0}\nfor x in [1,2,3]:\n    if x>=2: d["OK"]+=1\nprint(d["OK"])',2,3,1,0,"Solo 2 e 3 sono validi."),T('s=0\nfor x in ["'+n+'","no","2"]:\n    try: s+=int(x)\n    except ValueError: continue\nprint(s)',n+2,n,n+1,0,"Il dato non numerico viene saltato."),T('d={}\nfor x in ["A","B","A"]:\n    d[x]=d.get(x,0)+1\nprint(d["A"])',2,1,3,0,"La frequenza di A è due."),T('def calcola(x):\n    if x<0: return 0\n    return x*2\nprint(calcola(-1)+calcola('+n+'))',n*2,n*2-2,n*2+1,0,"Il negativo viene trattato come zero.")];
 }
};
const rotate=<T,>(a:T[],n:number)=>a.slice(n%a.length).concat(a.slice(0,n%a.length));
const hash=(n:number)=>((n*1664525+1013904223)>>>0);
export function moduleQuestions(id:ExtraTopic,run:number,attempt:number):QuizQuestion[]{
 const seed=Math.floor(Math.abs(run||0))*97+Math.floor(Math.abs(attempt||0))*31;
 // Twelve authored concepts and twelve executable traces. Select ten of each
 // with reproducible variants, then rotate answer positions. Runs and drafts remain stable.
 const n=4+seed%19;
 const concepts=rotate(bank[id],seed%12).slice(0,10);
 const first=trace(id,n),second=trace(id,n+11);
 const traces=rotate([...first,...second],(seed+3)%12).slice(0,10);
 const questions:QuizQuestion[]=[];
 const add=(question:string,correct:string,wrong:string[],explanation:string,code?:string)=>{
  const choices=[correct,...new Set(wrong.filter(x=>x!==correct))];
  for(const candidate of ["Errore","Nessun output","None","Non determinabile","0"])if(choices.length<4&&!choices.includes(candidate))choices.push(candidate);
  const shift=hash(seed+questions.length*41)%4;
  questions.push({question,code,options:rotate(choices.slice(0,4),shift),correctIndex:(4-shift)%4,explanation,difficulty:(["Base","Intermedio","Applicazione","Avanzato"] as const)[Math.floor(questions.length/5)]});
 };
 for(const [stem,correct,a,b,c,why] of concepts)add(stem,correct,[a,b,c],why);
 for(const [code,correct,a,b,c,why] of traces)add("Qual è l'output di questo programma?",correct,[a,b,c],why,code);
 return questions;
}

