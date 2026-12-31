import {revisedPythonQuestions} from "./pythonQuizV4";
import {pythonPuzzle} from "./quizPuzzles";
import { isAdvancedTopic, type AdvancedTopic } from "./advancedModules";
import { advancedQuestions } from "./advancedQuiz";
import type { QuizQuestion } from "./missionLogic";
import type { Topic } from "./conditions";
import { conditionsQuestions } from "./conditions";
import { cyclesQuestions } from "./cycles";
import { questionsForRun, safeRun } from "./missionVariants";
import { isExtraTopic } from "./pythonModules";
import { moduleQuestions } from "./pythonQuiz";

export const QUIZ_BANK_VERSION=4;
type Row=[stem:string,correct:string,a:string,b:string,c:string,explanation:string,code?:string];
// Eight independent item templates per topic. Two templates at each difficulty.
// Code snippets are intentionally short and run in ordinary Python.
const ITEMS:Record<Exclude<Topic,AdvancedTopic>,Row[]> = {
 variables:[
 ["Quale istruzione cambia il valore di scorta?","scorta = 8","scorta == 8","8 = scorta","print(scorta)","L’assegnazione aggiorna un nome.\nIl confronto non cambia il valore."],
 ["Quale valore è una stringa?","'12'","12","12.0","True","Le virgolette delimitano un testo.\nLe cifre senza virgolette sono numeri."],
 ["Quale nome descrive meglio un prezzo unitario?","prezzo_unitario","x1","prezzo unitario","7prezzo","Un nome esplicito rende leggibile il codice.\nL’underscore separa le parole."],
 ["Qual è l'output di questo programma?","4","5","3","Errore","La seconda assegnazione sostituisce il primo valore.","x = 5\nx = 4\nprint(x)"],
 ["Qual è l'output di questo programma?","18","12","9","Errore","Calcola prima i due subtotali.\nSomma 3 × 4 e 2 × 3.","p = 3\na = p * 4\nb = p * 2\nprint(a + b)"],
 ["Correggi una stampa che mostra la parola prezzo anziché il valore.","print(prezzo)","print('prezzo')","prezzo == print","print = prezzo","Elimina le virgolette dal nome della variabile.\nprint legge il valore a cui il nome è associato."],
 ["Qual è l'output di questo programma?","AB","A B","ABAB","Errore","A e B sono stringhe.\nL’operatore + le concatena senza aggiungere spazi.","a = 'A'\nb = 'B'\nprint(a + b)"],
 ["Qual è l'output di questo programma?","7","10","3","Errore","b riceve 7 prima che a venga modificata.\nUna nuova assegnazione ad a non cambia quel numero in b.","a = 7\nb = a\na = 10\nprint(b)"]
 ],
 conditions:[
 ["Quale valore di tipo bool fa eseguire il blocco if?","True","False","None","'False'","True è il valore booleano vero.\nUna stringa non vuota come 'False' è invece di tipo str, anche se la sua conversione in bool restituisce True."],
 ["Devi accettare solo valori di x strettamente superiori al limite, escludendo l’uguaglianza.\n\nQuale confronto è corretto?","x > limite","x >= limite","x == limite","x <= limite","Il simbolo > significa strettamente maggiore.\nIl valore uguale viene escluso."],
 ["Qual è l'output di questo programma?","OK","KO","True","Errore","5 è uguale alla soglia.\nIl confronto >= include l’uguaglianza.","x = 5\nif x >= 5:\n    print('OK')\nelse:\n    print('KO')"],
 ["Per accedere basta almeno una di due autorizzazioni, anche se sono entrambe valide.\n\nQuale operatore logico collega le due condizioni?","or","and","not","=","or è vero quando almeno una condizione è vera.\nand richiede entrambe."],
 ["Qual è l'output di questo programma?","B","A","C","A B","x non raggiunge 10.\nIl primo elif vero intercetta x = 5.","x = 5\nif x >= 10:\n    print('A')\nelif x >= 3:\n    print('B')\nelse:\n    print('C')"],
 ["Un prezzo negativo non è valido: il programma deve restituire ERRORE senza calcolare lo sconto.\n\nDove deve essere collocato il controllo sul prezzo negativo?","Nel primo if","Nel ramo else finale","Fuori dalle condizioni dopo il print","Solo se la tessera è vera","Gestisci prima gli input non validi.\nPoi valuta le regole commerciali."],
 ["Qual è l'output di questo programma?","False","True","None","Errore","Tessera è vera ma totale non raggiunge 20.\nand richiede entrambe le condizioni.","tessera = True\ntotale = 19\nprint(tessera and totale >= 20)"],
 ["Qual è l'output di questo programma?","B","A","C","A B","not inverte False in True.\nIl ramo if iniziale scatta soltanto se x è vero.","x = False\nif x:\n    print('A')\nelif not x:\n    print('B')\nelse:\n    print('C')"]
 ],
 cycles:[
 ["Quale funzione permette di generare una sequenza di interi da percorrere con un ciclo for?","range()","print()","if","else","range definisce i valori da visitare.\nIl limite finale non è incluso."],
 ["Quante iterazioni esegue range(1, 1)?","0","1","2","Infinite","Inizio e fine coincidono.\nL’intervallo è vuoto."],
 ["Qual è l'output di questo programma?","3","4","2","Errore","Il contatore parte da zero.\nrange(3) esegue tre iterazioni.","c = 0\nfor i in range(3):\n    c += 1\nprint(c)"],
 ["Quale espressione range genera esattamente i numeri 2, 4 e 6, nell’ordine?","range(2, 7, 2)","range(2, 6, 2)","range(2, 7)","range(0, 7, 2)","Il terzo argomento è il passo.\nPer includere 6 il limite deve essere superiore."],
 ["Qual è l'output di questo programma?","12","10","6","Errore","Le iterazioni visitano 2, 4 e 6.\nLa somma è 12.","s = 0\nfor i in range(2, 7, 2):\n    s += i\nprint(s)"],
 ["Un programma stampa il totale parziale cinque volte. Come stamparlo una volta sola?","Sposta print fuori dal for","Azzera totale nel for","Aggiungi un secondo for","Togli il print finale","L’indentazione stabilisce se la stampa fa parte del ciclo.\nSpostandola fuori, avviene solo alla fine."],
 ["Qual è l'output di questo programma?","2","3","6","Errore","Solo 3 e 6 hanno resto zero.\nIl contatore aumenta due volte.","c = 0\nfor i in range(1, 7):\n    if i % 3 == 0:\n        c += 1\nprint(c)"],
 ["Qual è l'output di questo programma?","9","6","18","Errore","Gli indici sono 1, 2 e 3.\nIl codice aggiunge i + 1: 2 + 3 + 4 = 9.","s = 0\nfor i in range(1, 4):\n    s += i + 1\nprint(s)"]
 ],
 io:[
 ["Quale tipo restituisce input() senza conversione?","str","int","float","bool","input legge caratteri.\nUsa int o float prima di calcolare."],
 ["Quale istruzione è un commento?","# totale da calcolare","// totale da calcolare","-- totale da calcolare","print('totale')","Il carattere # introduce un commento.\nPython non lo esegue."],
 ["Qual è l'output di questo programma?","12","57","5 7","Errore","int converte entrambi i testi in interi.\nLa somma è numerica.","print(int('5') + int('7'))"],
 ["Come mostri il valore di nome dentro una f-string?","f'Ciao {nome}'","'Ciao {nome}'","f'Ciao nome'","'Ciao' nome","Il prefisso f abilita le espressioni nelle parentesi graffe."],
 ["Qual è l'output di questo programma?","2.50","2.5","2","Errore","Il formato .2f forza due cifre dopo il punto.\nIl valore resta un numero prima della formattazione.","prezzo = 2.5\nprint(f'{prezzo:.2f}')"],
 ["L’utente inserisce il testo '3.5'.\n\nQuale conversione permette di ottenere un numero decimale?","float(testo)","int(testo)","bool(testo)","str(testo)","float accetta il punto decimale.\nint non converte direttamente '3.5'."],
 ["Qual è l'output di questo programma?","True","False","0","Errore","La stringa '0' contiene un carattere.\nUna stringa non vuota ha valore logico True.","print(bool('0'))"],
 ["Qual è l'output di questo programma?","AB:6","AB:33","AB6","Errore","int trasforma '3' in numero.\nLa f-string inserisce il doppio e il separatore.","nome = 'AB'\nq = int('3')\nprint(f'{nome}:{q*2}')"]
 ],
 arithmetic:[
 ["Quale operatore calcola una potenza?","**","^","//","%","In Python ** eleva a potenza.\n^ è un operatore bitwise, non una potenza."],
 ["Quale operatore restituisce il resto di una divisione?","%","/","//","**","Il resto di 17 diviso 5 è 2."],
 ["Qual è l'output di questo programma?","20","14","40","Errore","Le parentesi fanno eseguire prima l’addizione.\n5 × 4 = 20.","print((2 + 3) * 4)"],
 ["Dati:\nPezzi disponibili: 19\nCapienza di ogni scatola: 4 pezzi\n\nQuale espressione calcola il numero di scatole completamente riempite?","19 // 4","19 % 4","19 / 4","19 ** 4","// produce il quoziente intero.\nIl risultato è quattro scatole complete."],
 ["Qual è l'output di questo programma?","3 2","3 0","2 3","3.4 2","Dividendo 17 per 5 ottieni tre gruppi e due restanti.","print(17 // 5, 17 % 5)"],
 ["Come conservi importi monetari esatti in centesimi?","Come interi","Come testo non convertito","Come bool","Come risultati arrotondati a ogni passaggio","Un intero rappresenta esattamente ogni centesimo.\nConverti il formato solo quando visualizzi."],
 ["Qual è l'output di questo programma?","25","49","10","Errore","La somma nelle parentesi viene elevata al quadrato.","print((2 + 3) ** 2)"],
 ["Qual è l'output di questo programma?","11","10","15","Errore","Prima // e %, poi la somma.\n23 // 5 = 4, 23 % 5 = 3. 4 × 2 + 3 = 11.","print(23 // 5 * 2 + 23 % 5)"]
 ],
 "while-loops":[
 ["Quando termina while?","Quando la condizione diventa falsa","Dopo un giro sempre","Quando print termina","Quando la variabile è una stringa","while ricontrolla la condizione prima di ogni giro."],
 ["Quale istruzione esce immediatamente dal ciclo?","break","continue","pass","return True","break termina il ciclo corrente.\ncontinue passa alla prossima iterazione."],
 ["Qual è l'output di questo programma?","0","1","3","Errore","Il contatore diminuisce di uno a ogni giro.\nIl ciclo termina quando n arriva a zero.","n = 3\nwhile n > 0:\n    n -= 1\nprint(n)"],
 ["Un while n > 0 non termina. Cosa controlli per primo?","Che n diminuisca","Che print sia a colori","Che n sia sempre positivo","Che n venga azzerato dopo il ciclo","La condizione deve poter diventare falsa.\nAggiorna il contatore nel corpo."],
 ["Qual è l'output di questo programma?","6","3","9","Errore","Somma 3, 2 e 1 prima che n diventi zero.","n = 3\ns = 0\nwhile n > 0:\n    s += n\n    n -= 1\nprint(s)"],
 ["Come salti un elemento senza uscire dal ciclo?","continue","break","else","print","continue salta le istruzioni rimanenti del giro.\nAggiorna prima eventuali contatori."],
 ["Qual è l'output di questo programma?","2","3","4","Errore","Il ciclo incrementa n fino a 2.\nbreak esce subito.","n = 0\nwhile n < 5:\n    n += 1\n    if n == 2:\n        break\nprint(n)"],
 ["Qual è l'output di questo programma?","4","6","3","Errore","n assume 1, 2 e 3.\ncontinue salta il valore 2, quindi somma 1 + 3.","n = 0\ns = 0\nwhile n < 3:\n    n += 1\n    if n == 2:\n        continue\n    s += n\nprint(s)"]
 ],
 strings:[
 ["Quale indice indica l’ultimo carattere?","-1","0","1","len(testo)","L’indice -1 parte dalla fine.\nlen(testo) è fuori dal limite per l’accesso diretto."],
 ["Quale metodo elimina spazi ai bordi?","strip()","lower()","split()","join()","strip rimuove spazi iniziali e finali.\nNon modifica gli spazi interni."],
 ["Qual è l'output di questo programma?","ABC","abc"," ABC ","Errore","strip elimina gli spazi.\nupper converte in maiuscolo.","print(' abc '.strip().upper())"],
 ["Quale slicing prende i primi tre caratteri?","testo[:3]","testo[3:]","testo[-3:]","testo[3]","Il limite finale dello slicing è escluso.\nIndici 0, 1 e 2 danno tre caratteri."],
 ["Qual è l'output di questo programma?","A/B/C","A B C","ABC","Errore","join inserisce il separatore tra gli elementi della lista.","print('/'.join(['A','B','C']))"],
 ["Per sostituire i trattini con spazi quale metodo?","replace('-', ' ')","split('-')","strip('-')","join('-')","replace sostituisce le occorrenze.\nRestituisce una nuova stringa."],
 ["Qual è l'output di questo programma?","CD","BC","CDE","Errore","La fetta parte dall’indice 2 e termina prima di 4.","print('ABCDE'[2:4])"],
 ["Qual è l'output di questo programma?","3","2","5","Errore","split separa le tre parole.\nlen conta gli elementi della lista.","print(len('uno,due,tre'.split(',')))"]
 ],
 lists:[
 ["Quale struttura è modificabile?","list","tuple","str","int","Una lista permette di aggiungere e sostituire elementi."],
 ["Quale metodo aggiunge un valore in coda?","append()","remove()","len()","count()","append modifica la lista aggiungendo un elemento."],
 ["Qual è l'output di questo programma?","[1, 2, 3]","[3, 2, 1]","[1, 3, 2]","Errore","sorted restituisce una lista ordinata.\nI valori originali rimangono tutti presenti.","print(sorted([3,1,2]))"],
 ["Quale indice seleziona il primo elemento della lista?","0","1","-1","len(lista)","Gli indici Python iniziano da zero."],
 ["Qual è l'output di questo programma?","3","2","4","Errore","append aggiunge un terzo elemento.\nlen conta gli elementi.","a = [1,2]\na.append(2)\nprint(len(a))"],
 ["Hai una lista contenente il peso di ciascun bagaglio.\n\nQuale metodo conta quante volte compare il valore 5?","pesi.count(5)","pesi.index(5)","pesi.append(5)","len(pesi)","count restituisce il numero di occorrenze di un valore."],
 ["Qual è l'output di questo programma?","[2, 3]","[1, 2]","[2, 3, 4]","Errore","Lo slicing usa inizio incluso e fine esclusa.","print([1,2,3,4][1:3])"],
 ["Qual è l'output di questo programma?","8","3","12","Errore","pop rimuove l’ultimo valore (4).\nRestano 2 e 6, la somma è 8.","a = [2,6,4]\na.pop()\nprint(sum(a))"]
 ],
 collections:[
 ["Quale struttura associa chiavi a valori?","dict","tuple","set","str","Un dizionario recupera un valore a partire dalla chiave."],
 ["Quale struttura elimina i duplicati?","set","list","tuple","float","Un insieme conserva gli elementi distinti."],
 ["Qual è l'output di questo programma?","2","3","1","Errore","Il set contiene solo A e B.\nlen conta due valori distinti.","print(len(set(['A','A','B'])))"],
 ["Come leggi una chiave assente senza KeyError?","d.get('x', 0)","d['x']","d.pop('x')","d.append('x')","get torna il valore predefinito se la chiave manca."],
 ["Qual è l'output di questo programma?","5","2","3","Errore","La chiave carta vale 3.\nAggiungendo due si ottiene cinque.","d = {'carta':3}\nd['carta'] += 2\nprint(d['carta'])"],
 ["Quale metodo fornisce coppie chiave-valore?","items()","keys()","values()","append()","items permette di scorrere insieme chiave e valore."],
 ["Qual è l'output di questo programma?","2","1","3","Errore","A compare due volte.\nget restituisce zero quando la chiave manca.","d = {}\nfor x in ['A','B','A']:\n    d[x] = d.get(x,0) + 1\nprint(d['A'])"],
 ["Qual è l'output di questo programma?","True","False","1","Errore","L’intersezione contiene il valore 2.\n2 appartiene all’insieme risultante.","a = {1,2,3}\nb = {2,4}\nprint(2 in (a & b))"]
 ],
 functions:[
 ["Quale parola dichiara una funzione?","def","for","if","import","def introduce una funzione con nome e parametri."],
 ["Quale istruzione restituisce un valore al chiamante?","return","print","break","continue","return consegna il valore alla chiamata.\nprint lo mostra soltanto."],
 ["Qual è l'output di questo programma?","8","4","6","Errore","La funzione raddoppia l’argomento 4.","def doppio(x):\n    return x*2\nprint(doppio(4))"],
 ["Dove puoi usare una variabile definita solo dentro una funzione?","Nel corpo di quella funzione","In qualunque file","In ogni funzione senza passarla","Solo in print","Le variabili locali hanno visibilità limitata alla chiamata."],
 ["Qual è l'output di questo programma?","7","5","2","Errore","Il secondo parametro ha valore predefinito 2.\nLa chiamata passa 5 come primo argomento.","def somma(a,b=2):\n    return a+b\nprint(somma(5))"],
 ["Una funzione calcola un risultato a partire da un prezzo e deve essere riutilizzabile per prezzi diversi.\n\nCome fornisci il prezzo alla funzione?","Il prezzo come parametro","Il valore fisso 10 dentro la funzione","Solo un commento","Il nome della funzione come stringa","Un parametro riceve il dato a ogni chiamata.\nEvita valori fissi che rendono la funzione inutile."],
 ["Qual è l'output di questo programma?","None","1","0","Errore","La funzione non contiene return.\nIl valore restituito implicitamente è None.","def f():\n    x = 1\nprint(f())"],
 ["Qual è l'output di questo programma?","14","8","6","Errore","f(3) vale 6, f(4) vale 8.\nSomma i due risultati.","def f(x):\n    return x*2\nprint(f(3)+f(4))"]
 ],
 exceptions:[
 ["Quale blocco cattura un errore?","except","if","for","def","except gestisce le eccezioni del blocco try."],
 ["Quale eccezione solleva int('abc')?","ValueError","ZeroDivisionError","IndexError","KeyError","Il testo non rappresenta un intero.\nLa conversione fallisce con ValueError."],
 ["Qual è l'output di questo programma?","KO","OK","None","Errore","La conversione fallisce.\nIl ramo except stampa KO.","try:\n    print(int('x'))\nexcept ValueError:\n    print('KO')"],
 ["Quale blocco si esegue anche quando compare un’eccezione?","finally","else","if","return","finally è utile per le operazioni di pulizia.\nSi esegue alla fine del try."],
 ["Qual è l'output di questo programma?","OK","KO","Errore","None","La conversione di '4' riesce.\nIl ramo else si esegue solo senza eccezione.","try:\n    n = int('4')\nexcept ValueError:\n    print('KO')\nelse:\n    print('OK')"],
 ["Stai convertendo un testo inserito dall’utente in un numero. Il testo potrebbe non essere numerico.\n\nQuale eccezione devi intercettare in modo specifico?","except ValueError:","except:","except KeyError:","except ZeroDivisionError:","Cattura solo l’eccezione attesa dalla conversione.\nGli altri errori non vanno nascosti."],
 ["Qual è l'output di questo programma?","7","5","2","Errore","Il valore x non è convertibile e viene saltato.\nGli altri due interi sono sommati.","s = 0\nfor t in ['5','x','2']:\n    try:\n        s += int(t)\n    except ValueError:\n        continue\nprint(s)"],
 ["Qual è l'output di questo programma?","KO\nFINE","FINE","KO","Errore","La divisione per zero attiva except.\nfinally stampa FINE in ogni caso.","try:\n    x = 1/0\nexcept ZeroDivisionError:\n    print('KO')\nfinally:\n    print('FINE')"]
 ],
 files:[
 ["Quale modalità apre un file per leggerlo?","r","w","a","x","r apre in lettura.\nSe il file non esiste segnala FileNotFoundError."],
 ["Quale modalità aggiunge dati alla fine?","a","w","r","b","a accoda senza cancellare il contenuto precedente."],
 ["Quale istruzione chiude automaticamente un file?","with open('log.txt') as f:","f = open('log.txt')","print('log.txt')","import open","Il context manager gestisce la chiusura al termine del blocco."],
 ["Cosa restituiscono le celle di csv.reader?","Stringhe","Sempre interi","Sempre float","Oggetti file","CSV è testuale.\nConverti esplicitamente le colonne numeriche."],
 ["Qual è l'output di questo programma?","AB","A","B","Errore","La modalità a accoda B al contenuto A.\nLa lettura restituisce AB.","with open('q.txt','w') as f:\n    f.write('A')\nwith open('q.txt','a') as f:\n    f.write('B')\nwith open('q.txt','r') as f:\n    print(f.read())"],
 ["Vuoi mantenere i dati già presenti nel registro. Quale modalità eviti?","w","r","a","rt","w tronca il file esistente all’apertura.\nPer aggiungere usa a."],
 ["Qual è l'output di questo programma?","4","2","3","Errore","Il testo ha due righe.\nOgni valore è convertito in intero e sommato.","import io\nf = io.StringIO('1\\n3\\n')\nprint(sum(int(r) for r in f))"],
 ["Qual è l'output di questo programma?","7","34","4","Errore","csv.reader divide la riga in due stringhe.\nint converte prima della somma.","import csv, io\nr = next(csv.reader(io.StringIO('3,4')) )\nprint(int(r[0])+int(r[1]))"]
 ],
 modules:[
 ["Quale istruzione carica math?","import math","def math","print math","use math","import rende disponibile il modulo nel programma."],
 ["Quale funzione restituisce la radice quadrata?","math.sqrt()","math.ceil()","math.floor()","math.round()","sqrt calcola la radice quadrata."],
 ["Qual è l'output di questo programma?","4","3","3.1","Errore","ceil arrotonda verso l’intero superiore.","import math\nprint(math.ceil(3.1))"],
 ["Quale funzione calcola la media aritmetica?","statistics.mean()","statistics.median()","math.sqrt()","len()","mean divide la somma per il numero di valori."],
 ["Qual è l'output di questo programma?","2","3","2.9","Errore","floor arrotonda verso l’intero inferiore.","import math\nprint(math.floor(2.9))"],
 ["Come importi soltanto sqrt?","from math import sqrt","import sqrt from math","def sqrt math","math import sqrt","from modulo import funzione importa direttamente il nome."],
 ["Qual è l'output di questo programma?","5","4","6","Errore","La mediana è il valore centrale dei tre numeri ordinati.","import statistics\nprint(statistics.median([1,5,9]))"],
 ["Qual è l'output di questo programma?","4","3","3.25","Errore","13/4 vale 3.25.\nceil consente di ottenere quattro contenitori.","from math import ceil\nprint(ceil(13/4))"]
 ],
 objects:[
 ["Quale parola dichiara una classe?","class","def","for","import","class definisce un modello di oggetto."],
 ["Quale metodo inizializza una nuova istanza?","__init__","__main__","__str__","print","__init__ riceve self e gli argomenti iniziali."],
 ["Qual è l'output di questo programma?","4","0","None","Errore","L’istanza conserva il valore passato al costruttore.","class A:\n    def __init__(self,x):\n        self.x=x\nprint(A(4).x)"],
 ["Che cosa rappresenta self in un metodo?","L’istanza corrente","Il nome del file","Una variabile globale","Il valore restituito","self permette di leggere e modificare gli attributi di quella istanza."],
 ["Qual è l'output di questo programma?","6","3","9","Errore","Il metodo legge x da self e lo raddoppia.","class A:\n    def __init__(self,x):\n        self.x=x\n    def doppio(self):\n        return self.x*2\nprint(A(3).doppio())"],
 ["Due auto hanno chilometraggi diversi. Dove memorizzi km?","In self.km","In un'unica variabile globale km","In print","Nel nome della classe","Un attributo di istanza appartiene a un oggetto specifico."],
 ["Qual è l'output di questo programma?","2","7","9","Errore","a e b sono istanze indipendenti.\nModificare a non cambia b.","class Auto:\n    def __init__(self,km):\n        self.km=km\na=Auto(1)\nb=Auto(2)\na.km=7\nprint(b.km)"],
 ["Qual è l'output di questo programma?","9","10","1","Errore","Il metodo legge il prezzo dell'oggetto e sottrae lo sconto.","class Auto:\n    def __init__(self,p):\n        self.p=p\n    def netto(self,s):\n        return self.p-s\nprint(Auto(10).netto(1))"]
 ],
 project:[
 ["Qual è la prima fase di un problema reale?","Identificare input, regole e output","Copiare codice a caso","Scrivere solo print","Provare soltanto l’ultimo caso","Chiarisci dati, vincoli e risultato atteso prima di programmare."],
 ["Perché testare una lista vuota?","Per verificare il caso limite","Per nascondere gli errori","Per ottenere sempre uno","Per saltare il test principale","Una lista vuota può rompere calcoli o conteggi.\nDeve avere un comportamento definito."],
 ["Qual è l'output di questo programma?","2","3","1","Errore","La condizione include anche il 5 esatto.\n5 e 6 sono validi.","print(sum(1 for x in [4,5,6] if x>=5))"],
 ["Come separi validazione e calcolo?","Con funzioni dedicate","Con una singola stringa","Ignorando gli errori","Usando solo commenti","Ogni funzione ha una responsabilità.\nPuoi provarla separatamente."],
 ["Qual è l'output di questo programma?","2","1","3","Errore","Due testi sono convertibili con int.\nIl testo errato non aumenta il conteggio.","c=0\nfor t in ['1','x','2']:\n    try:\n        int(t)\n        c+=1\n    except ValueError:\n        pass\nprint(c)"],
 ["Un programma superato su un solo dato è sufficiente?","No, occorrono casi normali e limite","Sì, sempre","Sì se stampa un numero","Solo se non ha funzioni","Prova risultati diversi, soglie, input vuoti e dati invalidi."],
 ["Qual è l'output di questo programma?","1 2","2 1","3 0","Errore","Solo il 2 soddisfa la soglia 2.\n0 e 1 sono sotto soglia.","d={'OK':0,'KO':0}\nfor x in [0,1,2]:\n    d['OK' if x>=2 else 'KO']+=1\nprint(d['OK'],d['KO'])"],
 ["Qual è l'output di questo programma?","8","10","4","Errore","La funzione scarta il negativo restituendo zero.\nPoi calcola il doppio di 4.","def misura(x):\n    return 0 if x<0 else x*2\nprint(misura(-3)+misura(4))"]
 ]
};

export const EXTRA_BANK_SIZE=Object.values(ITEMS).reduce((n,items)=>n+items.length,0);
const levels=["Base","Intermedio","Applicazione","Avanzato"] as const;
function random(seed:number){let x=(seed>>>0)||1;return ()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return (x>>>0)/4294967296;};}
function shuffled<T>(a:readonly T[],seed:number):T[]{const r=random(seed),v=[...a];for(let i=v.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[v[i],v[j]]=[v[j],v[i]];}return v;}
export function legacyQuestions(topic:Topic,run:number,attempt:number):QuizQuestion[]{
 if(isAdvancedTopic(topic))return advancedQuestions(topic,run,attempt);
 return isExtraTopic(topic)?moduleQuestions(topic,run,attempt):topic==="conditions"?conditionsQuestions(run,attempt):topic==="cycles"?cyclesQuestions(run,attempt):questionsForRun(run,attempt);
}
export function addedQuestions(topic:Topic):QuizQuestion[]{
 if(isAdvancedTopic(topic))return advancedQuestions(topic,0,0);
 return ITEMS[topic].map(([question,correct,a,b,c,explanation,code],i)=>({question,code,options:[correct,a,b,c],correctIndex:0,explanation,difficulty:levels[Math.floor(i/2)]}));
}
export function questionsForTopic(topic:Topic,run:number,attempt:number,version=QUIZ_BANK_VERSION):QuizQuestion[]{
 if(version>=4)return revisedPythonQuestions(topic,run,attempt,a=>questionsForTopic(topic,run,a,2));
 if(version===3){const prior=questionsForTopic(topic,run,attempt,2);return prior.map((q,i)=>i%5===4?pythonPuzzle(topic,run,attempt,Math.floor(i/5),q.difficulty):q);}
 if(isAdvancedTopic(topic))return advancedQuestions(topic,run,attempt);
 const old=legacyQuestions(topic,run,attempt);
 if(version===1)return old;
 const index=Object.keys(ITEMS).indexOf(topic)+1;
 const seed=(safeRun(run)%100003)*1031+(safeRun(attempt)%100003)*7919+index*151;
 const added=addedQuestions(topic);
 return levels.flatMap((level,i)=>{
  // Exactly five questions per stage. Include both new concepts and existing
  // varied traces. Seeded selection and answer order keep drafts reproducible.
  const count=1+(safeRun(run)+safeRun(attempt)+i)%2;
  const prior=shuffled(old.filter(q=>q.difficulty===level),seed+i*17).slice(0,5-count);
  const fresh=shuffled(added.filter(q=>q.difficulty===level),seed+i*31).slice(0,count);
  return shuffled([...prior,...fresh],seed+i*137).map((q,j)=>{
   const correct=q.options[q.correctIndex];
   const options=shuffled([...new Set(q.options)],seed+i*313+j*59);
   // Old distractors can occasionally collide when a numeric parameter changes.
   for(const fallback of ["Nessun output","Errore","Non determinabile","0"])if(options.length<4&&!options.includes(fallback))options.push(fallback);
   return {...q,options:options.slice(0,4),correctIndex:options.indexOf(correct)};
  });
 });
}

