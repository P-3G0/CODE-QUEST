import type {Topic} from "./conditions";
import type {QuizQuestion} from "./missionLogic";
import {pythonPuzzle} from "./quizPuzzles";

// Every scenario has two distinct objectives on the same small program.
// Each answer is an instruction/expression, not a guessed output.
type Scenario=[goalA:string,a:string,outA:string,goalB:string,b:string,outB:string,c:string,d:string,code:string,why:string];
const scenarios:Record<Topic,Scenario[]>={
variables:[
["Calcola il costo complessivo dei due articoli.","a + b","11","Calcola la differenza tra il primo e il secondo costo.","a - b","3","a * b","b - a","a = 7\nb = 4\ntotale = ___\nprint(totale)","Usa + per sommare e - per sottrarre, rispettando l'ordine degli operandi."],
["Conserva nella variabile il prezzo raddoppiato.","prezzo * 2","12","Conserva il prezzo con un supplemento di 2.","prezzo + 2","8","prezzo - 2","2 / prezzo","prezzo = 6\nrisultato = ___\nprint(risultato)","Moltiplicare per 2 non equivale ad aggiungere 2."],
["Stampa il testo contenuto nella variabile nome.","nome","Ada","Stampa il nome della variabile come parola letterale.","'nome'","nome","'Ada!'","None","nome = 'Ada'\nprint(___)","Senza virgolette Python legge la variabile; con le virgolette stampa il testo letterale."],
["Aggiorna i punti aggiungendone tre.","punti += 3","8","Sostituisci i punti con tre.","punti = 3","3","punti -= 3","punti *= 3","punti = 5\n___\nprint(punti)","+= aggiorna il valore esistente; = lo sostituisce completamente."]
],
conditions:[
["Accetta anche una quantità esattamente pari alla soglia.","q >= 5","OK","Accetta solo quantità strettamente superiori alla soglia.","q > 5","NO","q == 4","q < 5","q = 5\nif ___:\n    print('OK')\nelse:\n    print('NO')","Il confine 5 viene incluso da >= ed escluso da >."],
["Autorizza se almeno un requisito è rispettato.","a or b","True","Autorizza solo se entrambi sono rispettati.","a and b","False","a == b","not a","a = True\nb = False\nprint(___)","or richiede almeno un valore vero; and li richiede entrambi."],
["Mostra APERTO se il negozio non è chiuso.","not chiuso","APERTO","Inverti la regola: mostra APERTO soltanto quando chiuso è vero.","chiuso","STOP","chiuso and not chiuso","chiuso or not chiuso","chiuso = False\nif ___:\n    print('APERTO')\nelse:\n    print('STOP')","not inverte il valore booleano; la variabile da sola mantiene il suo valore."],
["Accetta i valori da 3 a 7 inclusi.","3 <= x <= 7","True","Accetta solo valori fuori dall'intervallo inclusivo.","x < 3 or x > 7","False","x > 7 and x < 3","x == 7","x = 4\nprint(___)","Il confronto concatenato verifica entrambi i limiti; or individua uno dei due lati esterni."]
],
cycles:[
["Visita i numeri 0, 1, 2.","range(3)","0 1 2","Visita i numeri 1, 2, 3.","range(1, 4)","1 2 3","range(1, 3)","range(4)","for n in ___:\n    print(n, end=' ')","range esclude il limite finale; senza inizio esplicito parte da zero."],
["Somma tutti i valori della lista.","totale += n","9","Conta quanti elementi visiti.","totale += 1","3","totale = n","totale *= n","totale = 0\nfor n in [2, 3, 4]:\n    ___\nprint(totale)","Il contatore aggiunge 1; l'accumulatore aggiunge il valore corrente."],
["Conserva solo i numeri pari.","n % 2 == 0","2 4","Conserva solo i numeri dispari.","n % 2 != 0","1 3","n > 2","n == 1","for n in range(1, 5):\n    if ___:\n        print(n, end=' ')","Un numero pari ha resto zero nella divisione per 2."],
["Esegui il corpo tre volte.","range(3)","3","Esegui il corpo zero volte.","range(0)","0","range(2)","range(4)","c = 0\nfor i in ___:\n    c += 1\nprint(c)","Il numero di iterazioni determina quante volte il contatore cresce."]
],
io:[
["Converti il testo in numero intero e aggiungi 2.","int(testo) + 2","9","Concatena al testo la cifra 2.","testo + '2'","72","testo * 2","int(testo) - 2","testo = '7'\nprint(___)","int converte prima del calcolo; + tra stringhe concatena."],
["Stampa il prezzo con due cifre decimali.","f'{p:.2f}'","2.50","Stampa il prezzo con una cifra decimale.","f'{p:.1f}'","2.5","f'{p:.0f}'","'p'","p = 2.5\nprint(___)","Il formato .2f o .1f imposta il numero di cifre dopo il punto."],
["Ottieni un decimale dal testo.","float(testo)","3.5","Calcola la lunghezza del testo.","len(testo)","3","int(testo)","bool(testo)","testo = '3.5'\nprint(___)","float interpreta il valore decimale; len conta i caratteri, anche il punto."],
["Stampa un saluto contenente il nome.","f'Ciao {nome}'","Ciao Ada","Stampa il saluto con le parentesi graffe letterali.","'Ciao {nome}'","Ciao {nome}","'Ciao nome'","nome","nome = 'Ada'\nprint(___)","La f-string sostituisce l'espressione fra graffe; una normale stringa la conserva."]
],
arithmetic:[
["Calcola il quoziente intero.","n // 4","3","Calcola il resto della divisione.","n % 4","2","n / 4","n * 4","n = 14\nprint(___)","// restituisce il quoziente arrotondato per difetto; % restituisce il resto."],
["Eleva 3 alla seconda potenza.","3 ** 2","9","Moltiplica 3 per 2.","3 * 2","6","3 + 2","3 ^ 2","print(___)","** è la potenza; * è la moltiplicazione, ^ non è una potenza."],
["Somma i due valori prima di moltiplicare.","(a + b) * 2","14","Moltiplica soltanto b prima della somma.","a + b * 2","11","a * b","a - b","a = 3\nb = 4\nprint(___)","Le parentesi cambiano l'ordine: normalmente * ha precedenza su +."],
["Arrotonda a due cifre decimali.","round(x, 2)","3.14","Arrotonda all'intero più vicino come int.","round(x)","3","int(x * 10)","x","x = 3.14159\nprint(___)","round con due argomenti arrotonda ai decimali richiesti; senza il secondo restituisce un intero."]
],
"while-loops":[
["Ferma il ciclo quando i raggiunge 3.","i < 3","3","Ferma il ciclo quando i supera 3.","i <= 3","4","i < 2","i <= 1","i = 0\nwhile ___:\n    i += 1\nprint(i)","La condizione viene verificata prima di ogni iterazione."],
["Aumenta il contatore di un passo.","i += 1","6","Aumenta il contatore di due passi.","i += 2","7","i += 3","i = 10","i = 5\nwhile i < 6:\n    ___\nprint(i)","L'aggiornamento deve far avanzare il contatore verso l'uscita."],
["Somma i numeri da 1 a 3.","s += i","6","Conta le tre iterazioni.","s += 1","3","s = i * 3","s += 2","s = 0\ni = 1\nwhile i <= 3:\n    ___\n    i += 1\nprint(s)","Aggiungi i per sommare i dati; aggiungi 1 per contare."],
["Interrompi subito il ciclo.","break","0","Esci dopo la prima iterazione impostando i a 4.","i = 4","4","i = 5","i += 10","i = 0\nwhile i < 4:\n    ___\nprint(i)","break interrompe il ciclo; modificare i rende falsa la condizione al controllo successivo."]
],
strings:[
["Rimuovi gli spazi ai bordi.","s.strip()","Abc","Converti tutte le lettere in maiuscolo senza togliere spazi.","s.upper()","  ABC  ","s.lower()","s.replace('b', 'X')","s = '  Abc  '\nprint(___)","strip elimina gli spazi iniziali e finali; upper cambia le lettere."],
["Ricava i primi due caratteri.","s[:2]","AB","Ricava gli ultimi due caratteri.","s[-2:]","34","s[2:]","s[1:3]","s = 'AB1234'\nprint(___)","Gli slice selezionano una porzione; gli indici negativi partono dalla fine."],
["Sostituisci A con Z.","s.replace('A', 'Z')","ZBZ","Conta quante A sono presenti.","s.count('A')","2","s.find('B')","s.lower()","s = 'ABA'\nprint(___)","replace restituisce un nuovo testo; count misura le occorrenze."],
["Separa i tre campi sulla virgola.","s.split(',')","['A', 'B', 'C']","Conta i caratteri, comprese le virgole.","len(s)","5","s.split('-')","s.count(',')","s = 'A,B,C'\nprint(___)","split costruisce una lista di campi; len sulla stringa conta anche i separatori."]
],
lists:[
["Aggiungi 9 in fondo alla lista.","v.append(9)","[3, 1, 9]","Inserisci 9 in prima posizione.","v.insert(0, 9)","[9, 3, 1]","v.append(0)","v.reverse()","v = [3, 1]\n___\nprint(v)","append accoda; insert accetta la posizione in cui inserire."],
["Ordina la lista in ordine crescente.","sorted(v)","[1, 2, 3]","Ordina la lista in ordine decrescente.","sorted(v, reverse=True)","[3, 2, 1]","v","v[1:]","v = [2, 3, 1]\nprint(___)","sorted crea una nuova lista; reverse=True inverte l'ordine di ordinamento."],
["Leggi il primo elemento.","v[0]","4","Leggi l'ultimo elemento.","v[-1]","9","v[1]","len(v)","v = [4, 7, 9]\nprint(___)","Gli indici partono da 0; -1 indica l'ultimo elemento."],
["Rimuovi il valore 7 dalla lista.","v.remove(7)","[4, 9]","Rimuovi l'elemento di indice 0.","v.pop(0)","[7, 9]","v.pop()","v.clear()","v = [4, 7, 9]\n___\nprint(v)","remove cerca un valore; pop rimuove un elemento per indice."]
],
collections:[
["Leggi la quantità di A.","d['A']","3","Leggi la quantità di B.","d['B']","7","len(d)","d.get('C')","d = {'A': 3, 'B': 7}\nprint(___)","Una chiave identifica il valore associato nel dizionario."],
["Trova i valori presenti in entrambi gli insiemi.","a & b","[2]","Trova tutti i valori distinti presenti in almeno uno.","a | b","[1, 2, 3]","a - b","b - a","a = {1, 2}\nb = {2, 3}\nprint(sorted(___))","& calcola l'intersezione; | calcola l'unione. sorted rende stabile l'ordine della stampa."],
["Leggi la chiave mancante con valore predefinito zero.","d.get('B', 0)","0","Leggi la chiave mancante usando -1 come predefinito.","d.get('B', -1)","-1","d['B']","d.get('A', 0)","d = {'A': 5}\nprint(___)","get accetta un valore predefinito per le chiavi assenti; [] solleva KeyError."],
["Conta tutti gli elementi, duplicati compresi.","len(v)","4","Conta soltanto i valori distinti.","len(set(v))","3","sum(v)","v.count(2)","v = [1, 2, 2, 3]\nprint(___)","Un set elimina i duplicati, la lista li conserva."]
],
functions:[
["Fai restituire il doppio dell'argomento.","return x * 2","8","Fai restituire l'argomento più 2.","return x + 2","6","return x","print(x)","def f(x):\n    ___\nprint(f(4))","return consegna il valore alla chiamata; print lo mostra senza restituirlo."],
["Usa il valore predefinito del parametro b.","somma(4)","5","Passa esplicitamente b uguale a 3.","somma(4, 3)","7","somma(3)","somma(4, 4)","def somma(a, b=1):\n    return a + b\nprint(___)","Se b è omesso vale 1; un argomento esplicito sostituisce il default."],
["Passa prima 5 poi 2 alla sottrazione.","diff(5, 2)","3","Passa prima 2 poi 5.","diff(2, 5)","-3","diff(5, 5)","diff(2, 2)","def diff(a, b):\n    return a - b\nprint(___)","Gli argomenti posizionali vengono assegnati ai parametri nell'ordine indicato."],
["Restituisci il maggiore dei due parametri.","max(a, b)","8","Restituisci il minore dei due parametri.","min(a, b)","3","a + b","a - b","def scegli(a, b):\n    return ___\nprint(scegli(3, 8))","max trova il massimo; min trova il minimo."]
],
exceptions:[
["Intercetta l'errore di conversione del testo.","ValueError","KO","Intercetta tutte le normali eccezioni con la classe base Exception.","Exception","KO","TypeError","ZeroDivisionError","try:\n    print(int('x'))\nexcept ___:\n    print('KO')","ValueError è specifica per una conversione non valida; Exception è più generale."],
["Intercetta la divisione per zero con il tipo specifico.","ZeroDivisionError","KO","Intercetta la divisione per zero con ArithmeticError.","ArithmeticError","KO","ValueError","TypeError","try:\n    print(5 / 0)\nexcept ___:\n    print('KO')","ZeroDivisionError deriva da ArithmeticError; un tipo non corrispondente non intercetta l'errore."],
["Imposta il valore di riserva a zero quando la conversione fallisce.","n = 0","0","Imposta il valore di riserva a -1.","n = -1","-1","n = 1","pass","try:\n    n = int('x')\nexcept ValueError:\n    ___\nprint(n)","Il ramo except può assegnare un valore di riserva; pass non inizializza la variabile."],
["Mostra la parola OK dopo una conversione riuscita ma non dopo un errore.","else:","OK","Mostra la parola OK indipendentemente da eventuali errori.","finally:","OK","except TypeError:","except ValueError:","try:\n    n = int('3')\nexcept ValueError:\n    print('KO')\n___\n    print('OK')","else viene eseguito se try termina senza eccezione; finally viene eseguito in entrambi i casi."]
],
files:[
["Leggi tutto il contenuto in un'unica stringa.","f.read()","ABC\nDEF","Leggi una singola riga dal file.","f.readline()","ABC","f.read(1)","f.readlines()","from io import StringIO\nf = StringIO('ABC\\nDEF')\nprint(___)","read legge il contenuto restante; readline legge fino alla fine della riga. StringIO simula un file di testo."],
["Sposta il cursore all'inizio.","f.seek(0)","AB","Sposta il cursore al secondo carattere.","f.seek(1)","B","f.seek(2)","f.tell()","from io import StringIO\nf = StringIO('AB')\nf.read()\n___\nprint(f.read())","seek modifica la posizione; tell si limita a restituirla."],
["Sovrascrivi il file precedente con B.","'w'","B","Aggiungi B al contenuto precedente.","'a'","AB","'r'","'x'","with open('cq.txt', 'w') as f:\n    f.write('A')\nwith open('cq.txt', ___) as f:\n    f.write('B')\nwith open('cq.txt') as f:\n    print(f.read())","w tronca il file, a scrive in coda, r è sola lettura."],
["Verifica che il file sia chiuso dopo il blocco with.","f.closed","True","Verifica che il file NON sia chiuso dopo il blocco with.","not f.closed","False","f.read()","f.mode","with open('cq.txt', 'w') as f:\n    f.write('A')\nprint(___)","Il gestore with chiude automaticamente il file quando termina il blocco."]
],
modules:[
["Calcola la radice quadrata di 16.","math.sqrt(16)","4.0","Calcola 16 elevato al quadrato.","math.pow(16, 2)","256.0","math.floor(16)","math.ceil(16)","import math\nprint(___)","sqrt calcola la radice; pow eleva il primo argomento al secondo."],
["Arrotonda 2,4 verso l'alto.","math.ceil(2.4)","3","Arrotonda 2,4 verso il basso.","math.floor(2.4)","2","math.sqrt(2.4)","math.trunc(2.4) + 2","import math\nprint(___)","ceil arrotonda verso +infinito, floor verso -infinito."],
["Calcola la media aritmetica.","statistics.mean(v)","5","Calcola la mediana.","statistics.median(v)","4","min(v)","max(v)","import statistics\nv = [1, 4, 10]\nprint(___)","La media usa somma e numerosità; la mediana usa il valore centrale dei dati ordinati."],
["Importa ceil con alias f.","from math import ceil as f","3","Importa floor con alias f.","from math import floor as f","2","import math","from math import sqrt as f","___\nprint(f(2.4))","from ... import porta la funzione nello spazio corrente; as assegna il nome f."]
],
objects:[
["Inizializza il valore dell'istanza con il parametro.","self.valore = x","5","Inizializza il valore dell'istanza con il doppio del parametro.","self.valore = x * 2","10","x = self.valore","self.x = x","class A:\n    def __init__(self, x):\n        ___\nprint(A(5).valore)","self.valore è l'attributo dell'istanza, mentre x è un parametro locale."],
["Leggi il valore dell'oggetto a.","a.x","2","Leggi il valore dell'oggetto b.","b.x","6","A.x","a","class A:\n    def __init__(self, x):\n        self.x = x\na = A(2)\nb = A(6)\nprint(___)","Ogni istanza conserva i propri attributi, anche se deriva dalla stessa classe."],
["Richiama il metodo doppio.","a.doppio()","8","Leggi direttamente il valore originale.","a.x","4","a.doppio","A.x","class A:\n    def __init__(self): self.x = 4\n    def doppio(self):\n        return self.x * 2\na = A()\nprint(___)","Le parentesi invocano il metodo; l'accesso a x legge l'attributo."],
["Aumenta il valore dell'istanza di 2.","self.x += 2","7","Azzera il valore dell'istanza.","self.x = 0","0","x = 0","self.x -= 2","class A:\n    def __init__(self):\n        self.x = 5\n    def cambia(self):\n        ___\na = A()\na.cambia()\nprint(a.x)","Per aggiornare lo stato di un oggetto bisogna agire sull'attributo self.x."]
],
project:[
["Conserva solo le quantità strettamente positive.","x > 0","[3, 5]","Conserva anche la quantità zero.","x >= 0","[0, 3, 5]","x < 0","x == 0","v = [-2, 0, 3, 5]\nprint([x for x in v if ___])","Definisci prima il vincolo: includere zero o no cambia le righe valide."],
["Calcola la somma delle quantità valide.","sum(v)","12","Calcola il numero delle quantità valide.","len(v)","3","max(v)","min(v)","v = [2, 4, 6]\nprint(___)","Il totale somma i valori; il conteggio misura quanti dati sono presenti."],
["Assegna zero quando la quantità è negativa.","max(0, x)","0","Mantieni la quantità negativa senza validarla.","x","-3","abs(x)","x * 2","def verifica(x):\n    return ___\nprint(verifica(-3))","Un controllo di validazione determina cosa restituire per i dati fuori dominio."],
["Gestisci una lista vuota restituendo zero.","sum(v) if v else 0","0","Gestisci una lista vuota restituendo -1.","sum(v) if v else -1","-1","max(v)","v[0]","v = []\nprint(___)","Un caso limite deve avere un comportamento esplicito; leggere un elemento assente genera errore."]
],
comprehensions:[
["Crea una lista con il quadrato di ogni numero.","[x*x for x in v]","[1, 4, 9]","Crea una lista con il doppio di ogni numero.","[x*2 for x in v]","[2, 4, 6]","[x+1 for x in v]","[x for x in v]","v = [1, 2, 3]\nprint(___)","Una comprehension valuta l'espressione iniziale per ciascun elemento del ciclo."],
["Conserva i numeri positivi.","[x for x in v if x > 0]","[2, 3]","Conserva i numeri non negativi.","[x for x in v if x >= 0]","[0, 2, 3]","[x for x in v if x < 0]","[x for x in v]","v = [-1, 0, 2, 3]\nprint(___)","La parte if decide se l'elemento viene inserito nella nuova lista."],
["Costruisci un dizionario numero: quadrato.","{x: x*x for x in v}","{2: 4, 3: 9}","Costruisci un dizionario numero: doppio.","{x: x*2 for x in v}","{2: 4, 3: 6}","{x: x for x in v}","[x*x for x in v]","v = [2, 3]\nprint(___)","Nella dict comprehension i due punti separano chiave e valore calcolato."],
["Conta gli elementi distinti usando una set comprehension.","len({x for x in v})","2","Conta tutti gli elementi usando una list comprehension.","len([x for x in v])","3","sum(x for x in v)","len({x > 0 for x in v})","v = [1, 1, 2]\nprint(___)","Le graffe senza due punti costruiscono un set; le parentesi quadre conservano tutti gli elementi."]
],
functional:[
["Raddoppia i numeri tramite map.","map(lambda x: x*2, v)","[2, 4, 6]","Eleva i numeri al quadrato tramite map.","map(lambda x: x*x, v)","[1, 4, 9]","map(lambda x: x+1, v)","filter(lambda x: x>1, v)","v = [1, 2, 3]\nprint(list(___))","map applica la funzione a ogni elemento; list materializza l'iteratore."],
["Filtra i positivi.","filter(lambda x: x > 0, v)","[2, 3]","Filtra i non positivi.","filter(lambda x: x <= 0, v)","[-1, 0]","map(lambda x: x>0, v)","filter(lambda x: x==0, v)","v = [-1, 0, 2, 3]\nprint(list(___))","filter restituisce gli elementi originali il cui predicato è vero."],
["Somma i numeri con reduce.","lambda a, b: a + b","9","Moltiplica i numeri con reduce.","lambda a, b: a * b","24","lambda a, b: b","lambda a, b: a - b","from functools import reduce\nprint(reduce(___, [2, 3, 4]))","reduce combina progressivamente l'accumulatore e il prossimo elemento."],
["Ordina le coppie per quantità.","lambda x: x[1]","[('B', 1), ('A', 3)]","Ordina le coppie per nome.","lambda x: x[0]","[('A', 3), ('B', 1)]","lambda x: -x[1]","lambda x: len(x)","v = [('A', 3), ('B', 1)]\nprint(sorted(v, key=___))","key determina il valore usato per il confronto, non trasforma gli elementi restituiti."]
],
json:[
["Decodifica il testo JSON e leggi la quantità.","json.loads(t)['q']","3","Decodifica il testo JSON e conta le chiavi.","len(json.loads(t))","2","json.dumps(t)","t['q']","import json\nt = '{\"q\": 3, \"id\": 1}'\nprint(___)","loads trasforma il testo JSON in un oggetto Python; poi si leggono le chiavi."],
["Serializza il dizionario in testo JSON.","json.dumps(d)","{\"q\": 2}","Leggi il valore Python della chiave q senza serializzare.","d['q']","2","json.loads(d)","list(d)","import json\nd = {'q': 2}\nprint(___)","dumps restituisce una stringa JSON; l'accesso a una chiave restituisce il valore Python."],
["Leggi il valore null del JSON come oggetto Python.","json.loads('null')","None","Leggi il valore true del JSON come oggetto Python.","json.loads('true')","True","json.loads('false')","json.dumps(None)","import json\nprint(___)","JSON null corrisponde a None; true e false corrispondono ai booleani Python."],
["Serializza con chiavi ordinate alfabeticamente.","json.dumps(d, sort_keys=True)","{\"a\": 1, \"b\": 2}","Serializza mantenendo l'ordine di inserimento.","json.dumps(d)","{\"b\": 2, \"a\": 1}","json.dumps(list(d))","json.dumps(d, indent=2)","import json\nd = {'b': 2, 'a': 1}\nprint(___)","sort_keys=True ordina le chiavi nella rappresentazione JSON, non modifica il dizionario."]
],
regex:[
["Trova tutti i gruppi di cifre.","re.findall(r'\\d+', s)","['12', '3']","Trova tutte le lettere maiuscole.","re.findall(r'[A-Z]', s)","['A', 'B']","re.findall(r'\\d', s)","re.findall(r'[a-z]', s)","import re\ns = 'A12 B3'\nprint(___)","\\d+ cattura gruppi consecutivi di cifre; [A-Z] trova una lettera maiuscola."],
["Verifica una corrispondenza nell'intera stringa.","re.fullmatch(r'\\d+', s)","False","Cerca una sequenza numerica in qualsiasi posizione.","re.search(r'\\d+', s)","True","re.match(r'\\d+', s)","re.fullmatch(r'[A-Z]+', s)","import re\ns = 'A12'\nprint(bool(___))","fullmatch deve coprire tutto il testo; search può trovare una sottostringa."],
["Sostituisci ciascuna cifra con X.","re.sub(r'\\d', 'X', s)","AXX","Sostituisci il gruppo consecutivo di cifre con un solo X.","re.sub(r'\\d+', 'X', s)","AX","re.sub(r'[A-Z]', 'X', s)","re.sub(r'\\d+', '', s)","import re\ns = 'A12'\nprint(___)","+ fa corrispondere una o più cifre come un'unica occorrenza."],
["Separa sui trattini e sulle virgole.","re.split(r'[-,]', s)","['A', 'B', 'C']","Separa soltanto sulle virgole.","re.split(r',', s)","['A-B', 'C']","re.split(r'-', s)","re.findall(r'[-,]', s)","import re\ns = 'A-B,C'\nprint(___)","Una classe di caratteri indica i separatori alternativi; split restituisce i campi."]
],
datetime:[
["Aggiungi due giorni alla data.","d + timedelta(days=2)","2027-01-02","Sottrai due giorni dalla data.","d - timedelta(days=2)","2026-12-29","d + timedelta(days=1)","d","from datetime import date, timedelta\nd = date(2026, 12, 31)\nprint(___)","timedelta rappresenta una durata; l'aritmetica sulle date gestisce il cambio dell'anno."],
["Estrai il giorno del mese.","d.day","15","Estrai il numero del mese.","d.month","3","d.year","d.weekday()","from datetime import date\nd = date(2027, 3, 15)\nprint(___)","day, month e year sono attributi distinti di date."],
["Formatta giorno/mese/anno con quattro cifre per l'anno.","d.strftime('%d/%m/%Y')","15/03/2027","Formatta anno-mese-giorno.","d.strftime('%Y-%m-%d')","2027-03-15","d.strftime('%m/%d/%Y')","d.strftime('%d/%m/%y')","from datetime import date\nd = date(2027, 3, 15)\nprint(___)","strftime costruisce una stringa secondo la sequenza di direttive indicata."],
["Calcola il numero di giorni di differenza.","(fine - inizio).days","3","Calcola i secondi della durata.","(fine - inizio).total_seconds()","259200.0","(fine - inizio).seconds","fine.day","from datetime import date\ninizio = date(2027, 1, 1)\nfine = date(2027, 1, 4)\nprint(___)","La differenza è un timedelta; total_seconds include tutti i giorni, seconds solo la parte residua."]
],
"oop-advanced":[
["Dichiara il valore come attributo calcolato accessibile senza parentesi.","@property","6","Dichiara il valore come metodo statico che non riceve self.","@staticmethod","6","@dataclass","@wraps","class A:\n    ___\n    def valore(x=None):\n        return 6\nprint(A().valore if not callable(A().valore) else A().valore())","property trasforma un metodo in attributo leggibile; staticmethod non passa automaticamente l'istanza."],
["Genera automaticamente il costruttore della classe tramite dataclass.","@dataclass","3","Usa dataclass in modalità frozen per impedire nuove assegnazioni.","@dataclass(frozen=True)","3","@property","@staticmethod","from dataclasses import dataclass\n___\nclass A:\n    x: int\nprint(A(3).x)","dataclass genera il costruttore; frozen=True limita la modifica successiva degli attributi."],
["Crea una lista distinta per ogni istanza.","field(default_factory=list)","0","Crea una lista iniziale contenente 1 per ogni istanza.","field(default_factory=lambda: [1])","1","[]","field(default_factory=dict)","from dataclasses import dataclass, field\n@dataclass\nclass A:\n    v: list = ___\nprint(len(A().v))","default_factory chiama una funzione ogni volta che crea un'istanza, evitando liste condivise."],
["Leggi il nome della classe dalla classmethod.","cls.__name__","A","Leggi il valore di classe x.","cls.x","7","self.x","cls","class A:\n    x = 7\n    @classmethod\n    def leggi(cls):\n        return ___\nprint(A.leggi())","Una classmethod riceve la classe in cls; può leggere sia attributi sia metadati della classe."]
],
inheritance:[
["Dichiara Figlio come sottoclasse di Base.","class Figlio(Base):","7","Dichiara Figlio come classe indipendente, con valore 2.","class Figlio:","2","class Figlio(Altro):","class Base(Figlio):","class Base:\n    x = 7\nclass Altro:\n    x = 5\n___\n    pass\nprint(getattr(Figlio(), 'x', 2))","Le parentesi nella dichiarazione indicano la classe base; senza base esplicita, Figlio non eredita x."],
["Richiama valore della classe base.","super().valore()","3","Restituisci il valore base incrementato di 2.","super().valore() + 2","5","self.valore()","Base.valore()","class Base:\n    def valore(self): return 3\nclass F(Base):\n    def valore(self):\n        return ___\nprint(F().valore())","super accede all'implementazione successiva nella gerarchia e permette di estenderla."],
["Verifica se l'oggetto F è anche istanza di B.","isinstance(F(), B)","True","Verifica se il tipo esatto di F è B.","type(F()) is B","False","isinstance(B(), F)","type(F()) is F","class B: pass\nclass F(B): pass\nprint(___)","isinstance comprende le sottoclassi; type confronta il tipo esatto."],
["Sovrascrivi il metodo valore restituendo 9.","return 9","9","Mantieni esplicitamente il comportamento della classe base.","return super().valore()","2","return 0","pass","class B:\n    def valore(self): return 2\nclass F(B):\n    def valore(self):\n        ___\nprint(F().valore())","Il metodo della sottoclasse prevale; super richiama il metodo ereditato."]
],
logging:[
["Registra un messaggio di livello WARNING.","logger.warning('Evento')","WARNING:Evento","Registra un messaggio di livello ERROR.","logger.error('Evento')","ERROR:Evento","logger.info('Evento')","logger.debug('Evento')","import logging, io\nf = io.StringIO()\nlogger = logging.getLogger('cq')\nh = logging.StreamHandler(f)\nh.setFormatter(logging.Formatter('%(levelname)s:%(message)s'))\nlogger.addHandler(h)\nlogger.setLevel(logging.WARNING)\n___\nprint(f.getvalue().strip())","warning ed error assegnano livelli diversi alla registrazione. Il formatter li rende visibili."],
["Ammetti anche i messaggi INFO.","logging.INFO","True","Ammetti soltanto WARNING e livelli superiori.","logging.WARNING","False","logging.ERROR","logging.CRITICAL","import logging\nl = logging.getLogger('cq')\nl.setLevel(___)\nprint(l.isEnabledFor(logging.INFO))","Il livello configurato è la soglia minima accettata."],
["Formatta il numero di livello e il messaggio.","'%(levelno)s:%(message)s'","30:Evento","Formatta il nome del livello e il messaggio.","'%(levelname)s:%(message)s'","WARNING:Evento","'%(message)s'","'%(levelname)s'","import logging\nr = logging.LogRecord('cq', logging.WARNING, '', 0, 'Evento', (), None)\nprint(logging.Formatter(___).format(r))","levelno indica il numero del livello; levelname il nome; message il testo."],
["Configura il logger al livello DEBUG.","logging.DEBUG","True","Configura il logger al livello ERROR.","logging.ERROR","False","logging.CRITICAL","logging.WARNING","import logging\nl = logging.getLogger('cq')\nl.setLevel(___)\nprint(l.isEnabledFor(logging.DEBUG))","DEBUG ha severità bassa; ERROR esclude i livelli meno gravi."]
],
testing:[
["Verifica che il doppio di 3 sia esattamente 6.","t.assertEqual(doppio(3), 6)","OK","Verifica che il doppio di 3 non sia 5.","t.assertNotEqual(doppio(3), 5)","OK","t.assertEqual(doppio(3), 5)","t.assertFalse(doppio(3))","import unittest\nt = unittest.TestCase()\ndef doppio(x): return x*2\n___\nprint('OK')","assertEqual verifica l'uguaglianza; assertNotEqual verifica la disuguaglianza."],
["Verifica con assertTrue che la lista sia vuota.","t.assertTrue(not v)","OK","Verifica con assertEqual che la lista abbia lunghezza zero.","t.assertEqual(len(v), 0)","OK","t.assertEqual(len(v), 1)","t.assertTrue(v)","import unittest\nt = unittest.TestCase()\nv = []\n___\nprint('OK')","Un test sul caso limite può esprimere il requisito tramite una condizione o un valore atteso."],
["Verifica che int su testo non numerico sollevi ValueError.","ValueError","OK","Verifica che l'errore appartenga alla famiglia Exception.","Exception","OK","TypeError","ZeroDivisionError","import unittest\nt = unittest.TestCase()\nwith t.assertRaises(___):\n    int('abc')\nprint('OK')","assertRaises controlla il tipo di eccezione sollevata nel blocco."],
["Verifica che il risultato sia vicino a 0,3.","t.assertAlmostEqual(x, 0.3)","OK","Verifica che il risultato sia maggiore di 0,2.","t.assertGreater(x, 0.2)","OK","t.assertEqual(x, 0.3)","t.assertLess(x, 0.2)","import unittest\nt = unittest.TestCase()\nx = 0.1 + 0.2\n___\nprint('OK')","assertAlmostEqual tollera piccoli errori di rappresentazione; assertGreater confronta la soglia."]
],
"http-api":[
["Codifica il parametro pagina con valore 3.","urlencode({'pagina': 3})","pagina=3","Codifica il parametro limite con valore 3.","urlencode({'limite': 3})","limite=3","urlencode({'pagina': 1})","str({'pagina': 3})","from urllib.parse import urlencode\nprint(___)","urlencode crea una query string corretta senza dover concatenare manualmente i valori."],
["Controlla se lo stato è esattamente 200.","stato == 200","False","Controlla se lo stato appartiene alla categoria 2xx.","200 <= stato < 300","True","stato >= 400","stato == 201","stato = 201\nprint(___)","I codici 2xx indicano successo; 200 è soltanto uno dei codici della categoria."],
["Leggi il campo items dalla risposta JSON.","json.loads(t)['items']","[1, 2]","Conta gli elementi del campo items.","len(json.loads(t)['items'])","2","len(json.loads(t))","json.dumps(t)","import json\nt = '{\"items\": [1, 2]}'\nprint(___)","La risposta testuale va decodificata prima di accedere ai dati; len conta gli elementi della lista."],
["Leggi soltanto lo schema dell'URL.","u.scheme","https","Leggi soltanto il percorso dell'URL.","u.path","/api","u.netloc","u.query","from urllib.parse import urlparse\nu = urlparse('https://example.invalid/api?page=2')\nprint(___)","urlparse separa le componenti dell'URL; non esegue richieste di rete."]
],
sqlite:[
["Passa i due addendi come parametri.","(3, 4)","7","Passa due valori uguali a 5 come parametri.","(5, 5)","10","(3,)","(4, 4)","import sqlite3\nc = sqlite3.connect(':memory:')\nprint(c.execute('SELECT ? + ?', ___).fetchone()[0])","I due placeholder richiedono due valori, forniti in una tupla separata dalla query."],
["Leggi la prima riga del risultato.","cur.fetchone()","(1,)","Leggi tutte le righe del risultato.","cur.fetchall()","[(1,), (2,)]","cur.description","cur.rowcount","import sqlite3\nc = sqlite3.connect(':memory:')\ncur = c.execute('SELECT 1 UNION ALL SELECT 2')\nprint(___)","fetchone restituisce una riga; fetchall restituisce una lista delle righe restanti."],
["Rendi definitiva la modifica della transazione.","c.commit()","False 1","Annulla l'inserimento della transazione.","c.rollback()","False 0","c.close()","pass","import sqlite3\nc = sqlite3.connect(':memory:')\nc.execute('CREATE TABLE t(x)')\nc.commit()\nc.execute('INSERT INTO t VALUES (1)')\n___\nprint(c.in_transaction, c.execute('SELECT COUNT(*) FROM t').fetchone()[0])","commit conferma la transazione; rollback annulla le modifiche non confermate."],
["Conta il numero di righe della tabella.","COUNT(*)","2","Somma i valori della colonna x.","SUM(x)","5","MAX(x)","MIN(x)","import sqlite3\nc = sqlite3.connect(':memory:')\nc.execute('CREATE TABLE t(x)')\nc.executemany('INSERT INTO t VALUES (?)', [(2,), (3,)])\nprint(c.execute('SELECT ___ FROM t').fetchone()[0])","COUNT misura le righe; SUM calcola il totale della colonna."]
],
environments:[
["Estrai il nome del pacchetto da un requisito con versione fissata.","r.split('==')[0]","alpha","Estrai la versione dal requisito.","r.split('==')[1]","2.1","r.split('=')[1]","r","r = 'alpha==2.1'\nprint(___)","Il separatore == divide il nome del pacchetto dalla versione esatta."],
["Verifica che il requisito abbia una versione fissata.","'==' in r","True","Verifica che il requisito usi il vincolo >=.","'>=' in r","False","r.startswith('==')","r == 'alpha'","r = 'alpha==2.1'\nprint(___)","== indica una versione esatta; >= indica una soglia minima."],
["Leggi il valore configurato con valore predefinito per chiave assente.","cfg.get('MODE', 'dev')","dev","Leggi il valore predefinito production quando MODE manca.","cfg.get('MODE', 'production')","production","cfg['MODE']","str(cfg)","cfg = {}\nprint(___)","Una configurazione assente può essere gestita con un default esplicito, senza sollevare KeyError."],
["Verifica se i prefissi simulati sono diversi, come in un ambiente virtuale.","prefix != base_prefix","True","Verifica se i prefissi simulati coincidono.","prefix == base_prefix","False","prefix.startswith('/usr')","base_prefix.endswith('venv')","prefix = '/app/venv'\nbase_prefix = '/usr'\nprint(___)","In un venv sys.prefix può differire da sys.base_prefix; qui il confronto usa valori simulati."]
],
iterators:[
["Leggi il primo elemento dell'iteratore.","next(it)","3","Consuma tutti gli elementi dell'iteratore in una lista.","list(it)","[3, 5]","iter(it)","next(it, 0) + 1","it = iter([3, 5])\nprint(___)","next avanza di un elemento; list consuma tutti gli elementi rimanenti."],
["Dopo un next, leggi il prossimo elemento.","next(it)","7","Dopo un next, materializza tutti i valori rimasti.","list(it)","[7, 9]","next(iter([2, 7, 9]))","len(it)","it = iter([2, 7, 9])\nnext(it)\nprint(___)","L'iteratore conserva la posizione: il primo elemento è già stato consumato."],
["Restituisci zero se l'iteratore è esaurito.","next(it, 0)","0","Restituisci -1 se l'iteratore è esaurito.","next(it, -1)","-1","next(it)","list(it)","it = iter([])\nprint(___)","Il secondo argomento di next viene restituito al posto di StopIteration."],
["Crea un generatore che produce il doppio di x.","yield x * 2","[2, 4]","Crea un generatore che produce il quadrato di x.","yield x*x","[1, 4]","return x","yield x+3","def gen():\n    for x in [1, 2]:\n        ___\nprint(list(gen()))","yield sospende il generatore e permette di riprendere alla prossima iterazione."]
],
decorators:[
["Aggiungi uno al risultato della funzione decorata.","f() + 1","4","Raddoppia il risultato della funzione decorata.","f() * 2","6","f() - 1","f","def dec(f):\n    def wrapper():\n        return ___\n    return wrapper\n@dec\ndef numero(): return 3\nprint(numero())","Il wrapper richiama la funzione originale e modifica il valore restituito."],
["Restituisci la funzione wrapper senza eseguirla.","return wrapper","5","Restituisci la funzione originale senza modificarla.","return f","3","return wrapper()","return 0","def dec(f):\n    def wrapper(): return f()+2\n    ___\n@dec\ndef numero(): return 3\nprint(numero())","Un decoratore normalmente restituisce una funzione chiamabile, non il suo risultato."],
["Preserva il nome della funzione originale tramite wraps.","@wraps(f)","numero","Non applicare wraps: il nome deve restare wrapper.","# senza wraps","wrapper","@property","@wraps","from functools import wraps\ndef dec(f):\n    ___\n    def wrapper(): return f()\n    return wrapper\n@dec\ndef numero(): return 3\nprint(numero.__name__)","wraps copia metadati come __name__; senza wraps si osservano quelli del wrapper."],
["Inoltra tutti gli argomenti posizionali al callable originale.","f(*args)","7","Inoltra solo il primo argomento e passa 0 come secondo.","f(args[0], 0)","3","f(args)","f()","def dec(f):\n    def w(*args): return ___\n    return w\n@dec\ndef somma(a,b): return a+b\nprint(somma(3,4))","*args raccoglie gli argomenti e l'asterisco li espande al momento della chiamata."]
],
typing:[
["Annota il parametro x come int.","int","int","Annota il parametro x come float.","float","float","str","bool","def f(x: ___): return x\nprint(f.__annotations__['x'].__name__)","L'annotazione descrive il tipo previsto e può essere letta dai metadati."],
["Annota il tipo di ritorno come stringa.","str","str","Annota il tipo di ritorno come intero.","int","int","bool","float","def f() -> ___: return '3'\nprint(f.__annotations__['return'].__name__)","L'annotazione dopo -> descrive il ritorno previsto, ma non converte il valore a runtime."],
["Dichiara una lista con elementi int.","list[int]","list[int]","Dichiara una lista con elementi str.","list[str]","list[str]","dict[str, int]","tuple[int]","tipo = ___\nprint(tipo)","list[T] specifica il tipo previsto degli elementi della lista."],
["Annota che il valore può essere int oppure None.","int | None","int | None","Annota che il valore può essere str oppure None.","str | None","str | None","int | str","list[int]","tipo = ___\nprint(tipo)","L'unione con None documenta la possibilità di un valore assente."]
],
async:[
["Attendi la coroutine e ottieni il suo risultato.","await f()","3","Attendi la coroutine e raddoppia il suo risultato.","(await f()) * 2","6","f()","await f","import asyncio\nasync def f(): return 3\nasync def main():\n    return ___\nprint(asyncio.run(main()))","await risolve la coroutine; senza await non si ottiene direttamente il valore."],
["Raccogli i risultati di f(2) e f(3) in quest'ordine.","asyncio.gather(f(2), f(3))","[2, 3]","Raccogli i risultati di f(3) e f(2) in quest'ordine.","asyncio.gather(f(3), f(2))","[3, 2]","asyncio.gather(f(2))","f(3)","import asyncio\nasync def f(x): return x\nasync def main():\n    return await ___\nprint(asyncio.run(main()))","gather attende più awaitable e restituisce i risultati nell'ordine degli argomenti."],
["Esegui la coroutine main tramite asyncio.run.","asyncio.run(main())","OK","Mostra se la funzione main è dichiarata coroutine function.","asyncio.iscoroutinefunction(main)","True","main","main()","import asyncio\nasync def main(): return 'OK'\nprint(___)","asyncio.run avvia e attende la coroutine; iscoroutinefunction verifica la funzione senza eseguirla."],
["Sospendi cooperativamente la coroutine con sleep.","await asyncio.sleep(0)","Fine","Restituisci subito il testo Stop dalla coroutine.","return 'Stop'","Stop","return None","return 'Altro'","import asyncio\nasync def main():\n    ___\n    return 'Fine'\nprint(asyncio.run(main()))","await sleep consente al loop di eseguire altri task; return conclude immediatamente la coroutine."]
]
};

type Theory=[question:string,correct:string,a:string,b:string,c:string,explanation:string];
const extraTheory:Partial<Record<Topic,Theory[]>>={
 comprehensions:[
 ["Come eviti di includere i numeri negativi in una comprehension?","Aggiungi if x >= 0","Usa sempre set","Ordina dopo il ciclo","Aggiungi un secondo for","La condizione finale della comprehension filtra gli elementi prima dell'inserimento."],
 ["Quale struttura conserva l'ordine della sorgente e i duplicati?","Una list comprehension","Un set","Un dizionario con chiavi duplicate","Un valore booleano","Una lista mantiene l'ordine di inserimento e può contenere elementi ripetuti."]],
 functional:[
 ["Quando list(map(...)) valuta tutti gli elementi?","Durante la costruzione della lista","Quando definisci la lambda","Prima di creare map","Soltanto dopo print","map è pigro; list consuma l'iteratore e produce i risultati."],
 ["Quale funzione produce un singolo accumulatore?","reduce","map","filter","iter","reduce combina progressivamente i valori in un unico risultato."]],
 json:[
 ["Che tipo Python ottieni da un array JSON?","list","tuple","set","str","loads traduce gli array JSON in liste Python."],
 ["Come segnali un documento JSON sintatticamente non valido?","Intercettando JSONDecodeError","Intercettando sempre KeyError","Convertendo con int","Ignorando le parentesi","json.loads solleva JSONDecodeError per testo JSON non valido."]],
 regex:[
 ["Quale simbolo rappresenta zero o più ripetizioni?","*","+","^","$","L'asterisco permette anche zero occorrenze; + ne richiede almeno una."],
 ["Che cosa restituisce findall se non trova corrispondenze?","Una lista vuota","None","False","Un'eccezione sempre","findall raccoglie tutte le corrispondenze in una lista, anche se vuota."]],
 datetime:[
 ["Quale operazione restituisce una durata tra due date?","data_fine - data_inizio","data_fine + data_inizio","str(data_fine)","date(data_inizio)","Sottrarre due date produce un timedelta."],
 ["Quale metodo produce testo formattato da una data?","strftime","strptime","timedelta","fromisoformat","strftime parte da una data e produce una stringa; strptime fa il percorso inverso."]],
 "oop-advanced":[
 ["Quale decoratore rende accessibile un metodo come attributo?","@property","@staticmethod","@classmethod","@dataclass","property consente di leggere un valore calcolato senza parentesi."],
 ["Quale parametro impedisce l'assegnazione ordinaria agli attributi di una dataclass?","frozen=True","init=True","repr=True","order=True","frozen genera metodi che impediscono la modifica ordinaria degli attributi."]],
 inheritance:[
 ["Quando una sottoclasse ridefinisce un metodo con lo stesso nome, quale viene chiamato sull'istanza figlia?","Quello della sottoclasse","Sempre quello della base","Entrambi automaticamente","Nessuno","La risoluzione dei metodi parte dal tipo concreto dell'oggetto."],
 ["Come verifichi anche le sottoclassi di un tipo?","isinstance(oggetto, Tipo)","type(oggetto) is Tipo","len(oggetto)","oggetto == Tipo","isinstance considera la relazione di ereditarietà, non soltanto il tipo esatto."]],
 logging:[
 ["Perché configurare i livelli del logger?","Per filtrare i messaggi per severità","Per cambiare il tipo di ogni variabile","Per cancellare le eccezioni","Per eseguire il codice più volte","Il livello limita i messaggi emessi; WARNING esclude DEBUG e INFO."],
 ["Che vantaggio offre logging rispetto a print per una diagnostica?","Supporta livelli e destinazioni configurabili","Blocca sempre gli errori","Scrive sempre su file","Non richiede mai configurazione","Logging separa il messaggio dai filtri, dal formato e dalle destinazioni."]],
 testing:[
 ["Quale asserzione controlla un'eccezione prevista in unittest?","assertRaises","assertGreater","assertEqual","assertTrue","assertRaises controlla che il blocco sollevi il tipo di eccezione indicato."],
 ["Perché evitare uguaglianza esatta con molti calcoli float?","La rappresentazione binaria può introdurre arrotondamenti","I float sono sempre stringhe","I float non sono confrontabili","Il risultato è sempre None","assertAlmostEqual permette di confrontare risultati numerici con tolleranza."]],
 "http-api":[
 ["Un codice HTTP 404 indica normalmente che cosa?","Risorsa non trovata","Successo","Errore di sintassi Python","Reindirizzamento permanente","404 riguarda una risorsa non trovata; non è un codice di successo."],
 ["Prima di convertire una risposta in JSON, cosa conviene controllare?","Stato HTTP e formato della risposta","Soltanto il nome del server","Il colore dell'interfaccia","Il numero di variabili locali","Un errore HTTP può restituire HTML o altro testo invece del JSON previsto."]],
 sqlite:[
 ["Quale metodo restituisce la prossima singola riga?","fetchone","fetchall","commit","rollback","fetchone legge una riga dall'insieme dei risultati."],
 ["Perché usare parametri separati dalla query SQL?","Per trattare i valori come dati e non istruzioni","Per eliminare tutte le tabelle","Per creare sempre un indice","Per evitare di leggere righe","I placeholder evitano di concatenare dati non affidabili nelle istruzioni SQL."]],
 environments:[
 ["Cosa significa una dipendenza specificata come pacchetto==2.1?","Richiede esattamente la versione 2.1","Richiede qualsiasi versione","Disinstalla il pacchetto","Richiede Python 2.1","== è un vincolo di versione esatta nel requisito."],
 ["Perché non bisogna salvare token e password in requirements.txt?","Il file serve a elencare dipendenze, non segreti","pip cifra sempre il contenuto","Le password sono nomi di pacchetto","È necessario per creare venv","Le credenziali richiedono un meccanismo separato; il file dei requisiti può essere condiviso."]],
 iterators:[
 ["Dopo aver consumato un iteratore, cosa accade chiamando next senza default?","StopIteration","Riparte dal primo valore","Restituisce 0","Crea una lista","La fine della sequenza viene segnalata tramite StopIteration."],
 ["Quale vantaggio offre un generatore su una sequenza molto lunga?","Può produrre valori uno alla volta","Memorizza sempre tutta la sequenza","Ordina automaticamente","Non può essere iterato","Il generatore può ridurre la memoria evitando di costruire tutti i dati in anticipo."]],
 decorators:[
 ["Dove si applica normalmente @decoratore?","Subito prima della definizione decorata","Dopo ogni chiamata print","Dentro una stringa","Nel nome del file","La sintassi @ applica il decoratore quando viene definita la funzione."],
 ["Perché un wrapper usa *args e **kwargs?","Per inoltrare argomenti variabili alla funzione originale","Per rendere i parametri sempre interi","Per impedire ogni chiamata","Per sostituire return","args raccoglie gli argomenti posizionali, kwargs quelli per nome."]],
 typing:[
 ["Come annoti un valore che può essere intero oppure None?","int | None","list[int]","dict[int, str]","int & None","Il simbolo | unisce i tipi ammessi dall'annotazione."],
 ["Quale strumento usa le annotazioni per trovare errori prima dell'esecuzione?","Un analizzatore statico di tipi","print","len","Un database SQLite","Le annotazioni aiutano analizzatori e IDE, ma non validano automaticamente l'esecuzione."]],
 async:[
 ["Cosa ottieni chiamando una funzione async def senza await?","Una coroutine","Sempre il valore finale","Una stringa","Un thread","La chiamata crea una coroutine che deve essere eseguita o attesa."],
 ["Perché usare await asyncio.sleep invece di time.sleep in una coroutine?","Per non bloccare il loop durante l'attesa","Per creare sempre un processo","Per eliminare tutte le attese","Per rendere sincrono il codice","asyncio.sleep permette al loop di eseguire altre coroutine mentre aspetta."]]
};
const levels=["Base","Intermedio","Applicazione","Avanzato"] as const;
type Kind="concept"|"read"|"complete"|"debug"|"puzzle";
const key=(q:QuizQuestion)=>[q.question,q.code??"",q.puzzle?.solution??""].join("|").replace(/\s+/g," ").trim();
const rotate=<T>(a:readonly T[],n:number):T[]=>{const i=((n%a.length)+a.length)%a.length;return [...a.slice(i),...a.slice(0,i)];};
function make(question:string,choices:string[],explanation:string,difficulty:QuizQuestion["difficulty"],kind:Kind,seed:number,code?:string):QuizQuestion{
 const options=rotate(choices,seed);
 return {question,code,options,correctIndex:options.indexOf(choices[0]),explanation,difficulty,kind};
}
export function pythonScenarioCases(topic:Topic){
 return scenarios[topic].flatMap(([ga,a,oa,gb,b,ob,c,d,code,why])=>[
   {goal:ga,correct:a,expected:oa,other:b,c,d,code,why},
   {goal:gb,correct:b,expected:ob,other:a,c,d,code,why}
 ]);
}
export function revisedPythonQuestions(topic:Topic,run:number,attempt:number,prior:(attempt:number)=>QuizQuestion[]):QuizQuestion[]{
 const seed=Math.max(0,Math.floor(run||0))+Math.max(0,Math.floor(attempt||0))*7;
 // Collect deterministic candidates from several nearby legacy seeds.
 const pool=Array.from({length:6},(_,i)=>prior(attempt+i)).flat();
 const unique=[...new Map(pool.map(q=>[key(q),q])).values()];
 const used=new Set<string>();
 const concepts=unique.filter(q=>!q.code);
 const traces=unique.filter(q=>q.code);
 const extras=(extraTheory[topic]??[]).map(([q,a,b,c,d,e],i)=>make(q,[a,b,c,d],e,levels[i+2],"concept",seed+i));
 const pick=(list:QuizQuestion[],level:QuizQuestion["difficulty"],offset:number,kind:Kind)=>{
   const ordered=rotate(list.filter(q=>q.difficulty===level),offset).concat(rotate(list,offset));
   const q=ordered.find(q=>!used.has(key(q)));
   if(!q)throw new Error("Not enough unique "+kind+" questions for "+topic);
   used.add(key(q));return {...q,difficulty:level,kind};
 };
 const cases=pythonScenarioCases(topic);
 const out:QuizQuestion[]=[];
 for(let i=0;i<4;i++){
   const level=levels[i];
   const concept=extras.length&&i>=2?extras[i-2]:pick(concepts,level,seed+i,"concept");
   used.add(key(concept));
   const trace=pick(traces,level,seed+i*3,"read");
   const a=cases[i*2+(seed%2)],b=cases[((i+2)%4)*2+1-(seed%2)];
   const fill=(c:typeof a,debug:boolean)=>{
     const opts=[c.correct,c.other,c.c,c.d];
     const faulty=seed%2?c.c:c.d;
     const goal=c.goal+"\n"+(debug?"Parte da correggere: "+faulty+"\nQuale sostituzione rispetta la richiesta?":"Quale istruzione o espressione completa il punto ___?");
     return {...make(goal,opts,c.why+"\nRisultato atteso: "+c.expected,level,debug?"debug":"complete",seed+i+(debug?2:0),debug?c.code.replace("___",faulty):c.code),solutionCode:c.code.replace("___",c.correct)};
   };
   const batch=[concept,trace,fill(a,false),fill(b,true)];
   out.push(...rotate(batch,seed+i),{...pythonPuzzle(topic,run,attempt,i,level),kind:"puzzle" as const});
 }
 return out;
}
