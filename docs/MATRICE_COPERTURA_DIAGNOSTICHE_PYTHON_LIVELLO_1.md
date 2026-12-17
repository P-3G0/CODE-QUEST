# CODE QUEST 2.0 — Matrice di copertura delle diagnostiche Python Livello 1

**Stato:** revisione progettuale — proposta da validare  
**Branch:** `reboot/clean-foundation`  
**Riferimenti:** Project Bible, Syllabus Python Livello 1, TAPPA-01…TAPPA-10, DIAGNOSTICHE-INGRESSO-TAPPE.md  
**Perimetro:** 100 quesiti diagnostici (10 per tappa) e 10 prove pratiche.  
**Nota:** questa matrice non approva il syllabus e non autorizza ancora l'implementazione nel gioco.

## 1. Criterio di revisione

Ogni quesito è associato a un obiettivo didattico specifico della relativa tappa. La prova pratica deve fornire un'evidenza operativa indipendente, con dati non anticipati e più casi quando necessario.

La matrice distingue:
- **copertura diretta:** il quesito misura in modo esplicito l'obiettivo;
- **copertura pratica:** l'obiettivo è dimostrato soprattutto nella prova eseguibile;
- **ridondanza:** due o più quesiti misurano quasi la stessa abilità;
- **integrazione:** un quesito combina più abilità già introdotte.

La soglia rimane quella approvata: 10 domande, almeno 9 risposte corrette, più superamento della prova pratica. Il mini-Boss resta obbligatorio dopo la diagnostica superata.

## 2. Matrice dei quesiti

### Tappa 1 — Il terminale delle etichette

**Obiettivi:** T1.1 eseguire un programma semplice; T1.2 usare `print()`; T1.3 distinguere testo e istruzione e delimitare stringhe; T1.4 usare commenti; T1.5 riconoscere/correggere errori elementari di parentesi e virgolette.

| ID | Focus del quesito | Obiettivo | Valutazione |
|---|---|---|---|
| P01-Q01 | Istruzione che mostra testo | T1.2 | Diretta |
| P01-Q02 | Parte stringa in `print("Latte")` | T1.3 | Diretta |
| P01-Q03 | Richiamo corretto della funzione incorporata | T1.2, T1.3 | Diretta |
| P01-Q04 | Output di due istruzioni consecutive | T1.1, T1.2 | Diretta |
| P01-Q05 | Simbolo di inizio commento | T1.4 | Diretta |
| P01-Q06 | Commento senza output | T1.4 | Diretta |
| P01-Q07 | Delimitatori di una stringa | T1.3 | Diretta |
| P01-Q08 | Stringa con virgoletta mancante | T1.5 | Diretta |
| P01-Q09 | Sensibilità alle maiuscole in `print` | T1.2, T1.5 | Diretta |
| P01-Q10 | Stampare una parola come testo | T1.2, T1.3 | Diretta |

**Prova pratica:** stampare esattamente tre righe, inserire un commento e correggere un eventuale errore di delimitazione. Verifica T1.1–T1.5 in un unico programma.

**Esito:** copertura complessiva buona. Ridondanza moderata tra Q01/Q03/Q10 (uso di print) e Q02/Q07 (stringhe). Non emerge una lacuna bloccante perché la prova pratica verifica l'esecuzione e la correzione. Nella futura banca varianti evitare di creare molte domande che cambiano soltanto la parola stampata.

### Tappa 2 — Il magazzino dei cartellini

**Obiettivi:** T2.1 comprendere la variabile; T2.2 assegnare con `=`; T2.3 scegliere nomi validi e leggibili; T2.4 usare variabili in output; T2.5 distinguere nome e valore; T2.6 aggiornare una variabile; T2.7 prevedere il valore dopo più assegnazioni; T2.8 riconoscere variabili non definite e nomi incoerenti.

| ID | Focus del quesito | Obiettivo | Valutazione |
|---|---|---|---|
| P02-Q01 | Significato di variabile | T2.1 | Diretta |
| P02-Q02 | Effetto di un'assegnazione | T2.2 | Diretta |
| P02-Q03 | Stampa del valore contenuto | T2.4 | Diretta |
| P02-Q04 | Differenza tra nome variabile e stringa letterale | T2.4, T2.5 | Diretta |
| P02-Q05 | Valore dopo una nuova assegnazione | T2.6, T2.7 | Diretta |
| P02-Q06 | Nome di variabile valido e leggibile | T2.3 | Diretta |
| P02-Q07 | Uso prima dell'assegnazione | T2.8 | Diretta |
| P02-Q08 | Valore dopo due assegnazioni | T2.6, T2.7 | Diretta |
| P02-Q09 | Identificazione del nome nella coppia nome-valore | T2.5 | Diretta |
| P02-Q10 | Sequenza di aggiornamento e stampa | T2.4, T2.6, T2.7 | Integrata |

**Prova pratica:** creare e stampare variabili, aggiornare il prezzo e ristampare il riepilogo con dati sostituiti dal runner. Verifica T2.2, T2.4, T2.6 e T2.7; il caso nascosto deve anche rilevare nomi incoerenti e uso prima dell'assegnazione.

**Esito:** copertura complessiva buona, ma Q03/Q04/Q08/Q10 insistono sull'uso e sulla stampa delle variabili. La scelta del nome è misurata soltanto da Q06; la prova pratica dovrebbe controllare che il nome sia valido e coerente, senza imporre un identificatore arbitrario. Non introdurre il confronto tra `=` e `==` come obiettivo pieno: il confronto è trattato nella Tappa 6.

### Tappa 3 — Il reparto dei prodotti misteriosi

**Obiettivi:** T3.1 riconoscere `str`, `int`, `float`, `bool`; T3.2 distinguere testo numerico e numero; T3.3 riconoscere i valori dei tipi; T3.4 usare `type()`; T3.5 convertire con `int()`, `float()`, `str()`; T3.6 scegliere la conversione corretta; T3.7 riconoscere conversioni incompatibili; T3.8 spiegare la differenza di tipo.

| ID | Focus del quesito | Obiettivo | Valutazione |
|---|---|---|---|
| P03-Q01 | Tipo di un numero tra virgolette | T3.1, T3.2 |
| P03-Q02 | Tipo di un intero | T3.1 |
| P03-Q03 | Tipo di un decimale | T3.1 |
| P03-Q04 | Valori booleani Python | T3.1, T3.3 |
| P03-Q05 | Funzione di `type()` | T3.4 |
| P03-Q06 | Conversione di testo numerico con `int()` | T3.5 |
| P03-Q07 | Conversione adatta a un prezzo decimale | T3.5, T3.6 |
| P03-Q08 | Conversione di un numero in testo | T3.5 |
| P03-Q09 | Testo non convertibile direttamente in intero | T3.7 |
| P03-Q10 | Differenza tra `"25"` e `25` | T3.2, T3.8 |

**Prova pratica:** dichiarare valori dei quattro tipi, usare `type()`, convertire quantità e prezzo, convertire un numero in testo e verificare sia `True` sia `False`. Il caso non numerico serve a riconoscere l'incompatibilità, non a richiedere eccezioni.

**Esito:** buona copertura teorica. La pratica è essenziale per T3.4–T3.6 e per verificare entrambi i booleani. Q01 e Q10 sono parzialmente sovrapposte, ma la prima misura il riconoscimento del tipo e la seconda la distinzione concettuale. Non richiedere `try/except`, ancora fuori ambito.

### Tappa 4 — Il banco informazioni

**Obiettivi:** T4.1 acquisire dati con `input()`; T4.2 riconoscere il risultato `str`; T4.3 assegnare e riutilizzare il dato; T4.4 convertire in `int()`; T4.5 convertire in `float()`; T4.6 distinguere testo originale e valore convertito; T4.7 produrre un riepilogo con i dati acquisiti; T4.8 prevedere errori di conversione incompatibile.

| ID | Focus del quesito | Obiettivo | Valutazione |
|---|---|---|---|
| P04-Q01 | Scopo di `input()` | T4.1 | Diretta |
| P04-Q02 | Tipo restituito da `input()` | T4.2 | Diretta |
| P04-Q03 | Conversione di una quantità | T4.4 | Diretta |
| P04-Q04 | Conversione di un prezzo decimale | T4.5 | Diretta |
| P04-Q05 | Dato assegnato alla variabile | T4.1, T4.3 | Diretta |
| P04-Q06 | Funzione del testo-prompt | T4.1 | Diretta |
| P04-Q07 | Conversione e calcolo dopo input | T4.4 | Integrata |
| P04-Q08 | Conversione incompatibile di testo | T4.8 | Diretta |
| P04-Q09 | Acquisizione e successiva visualizzazione | T4.3, T4.7 | Diretta |
| P04-Q10 | Tipo prodotto da `float(input(...))` | T4.2, T4.5, T4.6 | Integrata |

**Prova pratica:** acquisire nome, quantità e prezzo tramite input simulato, convertire i valori numerici e stampare un riepilogo. Due set di input devono produrre riepiloghi coerenti e differenti.

**Esito:** copertura migliorata e sostanzialmente equilibrata. Q01/Q06 misurano due aspetti diversi della stessa funzione (acquisizione e prompt); Q03/Q07/Q10 sono collegate alle conversioni ma con applicazioni differenti. La prova deve realmente fornire input simulati al programma, non sostituire `input()` con valori già assegnati.

### Tappa 5 — La cassa calcolatrice

**Obiettivi:** T5.1 usare `+`, `-`, `*`, `/`, `//`, `%`; T5.2 calcolare totale e resto del budget; T5.3 usare parentesi; T5.4 applicare la precedenza; T5.5 distinguere divisione normale, intera e resto.

| ID | Focus del quesito | Obiettivo | Valutazione |
|---|---|---|---|
| P05-Q01 | Operatore di moltiplicazione | T5.1, T5.2 |
| P05-Q02 | Precedenza in un'espressione mista | T5.4 |
| P05-Q03 | Effetto delle parentesi | T5.3, T5.4 |
| P05-Q04 | Operatore di divisione normale | T5.1, T5.5 |
| P05-Q05 | Divisione intera | T5.1, T5.5 |
| P05-Q06 | Resto della divisione | T5.1, T5.5 |
| P05-Q07 | Calcolo del costo di più unità | T5.2 |
| P05-Q08 | Precedenza con sottrazione e moltiplicazione | T5.4 |
| P05-Q09 | Operatore che restituisce il resto | T5.1, T5.5 |
| P05-Q10 | Budget residuo dopo una spesa | T5.2 |

**Prova pratica:** calcolare totale, budget residuo, unità intere acquistabili e resto monetario con dati variabili. I casi devono distinguere `/`, `//` e `%`, includere parentesi e non usare prezzo zero.

**Esito:** copertura da migliorare. Q06 e Q09 misurano quasi la stessa conoscenza dell'operatore modulo; l'operatore `+` non è misurato direttamente da alcun quesito. **Modifica raccomandata:** sostituire P05-Q09 con una domanda sull'addizione e il relativo risultato. La prova pratica non include una somma, quindi non colma questa lacuna. Q02 e Q08 sono entrambe sulla precedenza, ma con espressioni differenti: mantenerle solo se la banca successiva introduce varianti di struttura e non semplici numeri sostituiti.

### Tappa 6 — Il controllo qualità dei prezzi

**Obiettivi:** T6.1 usare `==`, `!=`, `>`, `<`, `>=`, `<=`; T6.2 interpretare `True` e `False`; T6.3 distinguere assegnazione e confronto; T6.4 confrontare valori e soglie.

| ID | Focus del quesito | Obiettivo | Valutazione |
|---|---|---|---|
| P06-Q01 | Operatore di uguaglianza | T6.1, T6.3 |
| P06-Q02 | Significato di maggiore | T6.1, T6.4 |
| P06-Q03 | Risultato booleano di un'uguaglianza | T6.1, T6.2 |
| P06-Q04 | Risultato booleano di diverso | T6.1, T6.2 |
| P06-Q05 | Operatore maggiore o uguale | T6.1, T6.4 |
| P06-Q06 | Risultato booleano di minore | T6.1, T6.2 |
| P06-Q07 | Funzione di `=` nell'assegnazione | T6.3 |
| P06-Q08 | Funzione di `==` nel confronto | T6.1, T6.3 |
| P06-Q09 | Confronto minore o uguale sul limite | T6.1, T6.2, T6.4 |
| P06-Q10 | Verifica che una quantità non sia zero | T6.1, T6.4 |

**Prova pratica:** produrre i risultati booleani dei sei operatori su coppie di dati sotto, uguali e sopra soglia.

**Esito:** copertura complessiva buona. Q01/Q08 sono parzialmente ridondanti, ma la prima identifica l'operatore e la seconda ne verifica la funzione. La prova pratica deve verificare tutti e sei gli operatori, non soltanto stampare risultati per una sola coppia: altrimenti alcuni operatori potrebbero essere implementati in modo errato senza essere rilevati.

### Tappa 7 — Le porte automatiche

**Obiettivi:** T7.1 scrivere `if`; T7.2 usare `elif` e `else`; T7.3 prevedere il ramo eseguito; T7.4 rispettare blocchi e indentazione; T7.5 gestire soglie e casi limite.

| ID | Focus del quesito | Obiettivo | Valutazione |
|---|---|---|---|
| P07-Q01 | Parola che avvia una condizione | T7.1 |
| P07-Q02 | Funzione di `else` | T7.2 |
| P07-Q03 | Funzione di `elif` | T7.2 |
| P07-Q04 | Due punti nell'intestazione | T7.1, T7.4 |
| P07-Q05 | Delimitazione del blocco tramite indentazione | T7.4 |
| P07-Q06 | Ramo scelto con quantità uguale alla soglia | T7.3, T7.5 |
| P07-Q07 | Ordine di condizioni per classificare scorte | T7.2, T7.5 |
| P07-Q08 | Esecuzione del blocco quando la condizione è vera | T7.1, T7.3 |
| P07-Q09 | Inclusione del limite in una fascia | T7.3, T7.5 |
| P07-Q10 | Errore sintattico di indentazione | T7.4 |

**Prova pratica:** classificare quantità 0, 1, 4, 5 e 6 in esaurito, scorta bassa e scorta sufficiente. Deve essere eseguito il programma, controllando output per tutti i casi.

**Esito:** copertura buona, con ridondanza tra Q05 e Q10 (indentazione) e tra Q06 e Q08 (esecuzione del ramo). **Modifica raccomandata:** sostituire P07-Q08 con una domanda che richieda di prevedere l'esito di una catena `if/elif/else` con almeno tre rami, così da misurare meglio T7.2–T7.3. La prova pratica già verifica il comportamento dei tre rami e le soglie.

### Tappa 8 — Il nastro trasportatore

**Obiettivi:** T8.1 riconoscere ripetizioni automatizzabili; T8.2 usare `for` e `range()`; T8.3 leggere gli estremi di `range()`; T8.4 usare `while` con condizione di uscita; T8.5 aggiornare il controllo ed evitare cicli infiniti.

| ID | Focus del quesito | Obiettivo | Valutazione |
|---|---|---|---|
| P08-Q01 | Quando usare un ciclo | T8.1 |
| P08-Q02 | Numero di iterazioni di `range(4)` | T8.2, T8.3 |
| P08-Q03 | Valori prodotti da `range(2, 5)` | T8.2, T8.3 |
| P08-Q04 | Esclusione del limite finale | T8.3 |
| P08-Q05 | `for` su una sequenza nota | T8.2 |
| P08-Q06 | Condizione di prosecuzione di `while` | T8.4 |
| P08-Q07 | Necessità di aggiornare il contatore | T8.5 |
| P08-Q08 | Rischio di condizione sempre vera | T8.5 |
| P08-Q09 | Codice che stampa 0, 1, 2 | T8.2, T8.3 |
| P08-Q10 | Aggiornamento del contatore in `while` | T8.4, T8.5 |

**Prova pratica:** implementare un `for` con identificativi da 1 a N inclusi e un `while` con lo stesso conteggio, per N differenti. Timeout obbligatorio.

**Esito:** copertura buona, ma Q07 e Q10 sono vicine: entrambe misurano l'aggiornamento del contatore. Q02/Q04 misurano entrambe il limite escluso di `range()`. **Modifica raccomandata:** trasformare P08-Q07 in un quesito di diagnosi di un ciclo che non termina, chiedendo quale condizione o aggiornamento impedisce l'uscita. Mantenere Q10 sul corretto aggiornamento del contatore. Il timeout della prova pratica è requisito tecnico, non sostituisce la verifica didattica.

### Tappa 9 — Gli scaffali organizzati

**Obiettivi:** T9.1 creare una lista; T9.2 leggere elementi tramite indice; T9.3 riconoscere gli indici da zero; T9.4 modificare e aggiungere elementi con `append()`; T9.5 usare `len()` e attraversare la lista con `for`.

| ID | Focus del quesito | Obiettivo | Valutazione |
|---|---|---|---|
| P09-Q01 | Parentesi che delimitano una lista | T9.1 |
| P09-Q02 | Indice del primo elemento | T9.2, T9.3 |
| P09-Q03 | Lettura dell'elemento all'indice 1 | T9.2 |
| P09-Q04 | Sostituzione del secondo elemento | T9.2, T9.4 |
| P09-Q05 | Metodo per aggiungere in fondo | T9.4 |
| P09-Q06 | Risultato di `len()` | T9.5 |
| P09-Q07 | Ultimo indice di una lista | T9.2, T9.3 |
| P09-Q08 | Ciclo che visita gli elementi | T9.5 |
| P09-Q09 | Indice fuori dai limiti | T9.2, T9.3 |
| P09-Q10 | Lunghezza di una lista | T9.5 |

**Prova pratica:** sostituire un elemento tramite indice, aggiungerne uno con `append()`, stampare la lunghezza e attraversare tutti gli elementi con `for`, su liste di lunghezze differenti.

**Esito:** copertura buona. Q06/Q10 sono ridondanti (entrambe misurano `len()`); Q02/Q07 sono parzialmente sovrapposte (indice iniziale e ultimo indice). **Modifica raccomandata:** sostituire P09-Q10 con una domanda sulla differenza tra assegnare a un indice esistente e aggiungere un elemento in fondo, oppure sul risultato di un ciclo che attraversa una lista. La prova pratica deve comunque verificare `len()` con liste di lunghezze differenti.

### Tappa 10 — La macchina confezionatrice

**Obiettivi:** T10.1 definire una funzione; T10.2 chiamarla; T10.3 passare argomenti ai parametri; T10.4 restituire con `return`; T10.5 distinguere `return` e `print`; T10.6 riutilizzare la funzione con dati diversi.

| ID | Focus del quesito | Obiettivo | Valutazione |
|---|---|---|---|
| P10-Q01 | Parola che definisce una funzione | T10.1 |
| P10-Q02 | Chiamata di funzione senza parametri | T10.2 |
| P10-Q03 | Identificazione dei parametri | T10.3 |
| P10-Q04 | Identificazione degli argomenti | T10.3 |
| P10-Q05 | Funzione di `return` | T10.4 |
| P10-Q06 | Differenza tra `print` e `return` | T10.4, T10.5 |
| P10-Q07 | Momento di esecuzione del corpo | T10.1, T10.2 |
| P10-Q08 | Valore implicito senza `return` | T10.4, T10.5 |
| P10-Q09 | Numero di argomenti richiesti | T10.3 |
| P10-Q10 | Vantaggio del riutilizzo | T10.6 |

**Prova pratica:** definire `calcola_totale(prezzo, quantita)`, restituire il prodotto e invocare la funzione con almeno tre coppie di dati differenti. Verificare i valori restituiti e il riepilogo.

**Esito:** copertura buona. Q02/Q07 sono parzialmente sovrapposte sul momento della chiamata/esecuzione; Q05/Q06/Q08 convergono sul tema return. Sono comunque distinguibili: scopo di return, differenza con print e comportamento implicito senza return. La prova deve invocare la funzione con dati diversi e controllare il valore restituito, non cercare soltanto la parola `return`.

## 3. Quadro sintetico della copertura

| Tappa | Copertura degli obiettivi | Ridondanze principali | Intervento consigliato |
|---|---|---|---|
| 1 | Buona, pratica completa | print; delimitatori stringhe | Contenere le varianti quasi identiche |
| 2 | Buona, pratica da rafforzare sui nomi | stampa/uso variabili | Verificare nomi validi e coerenti |
| 3 | Buona, pratica indispensabile | testo numerico vs numero | Mantenere casi booleani True e False |
| 4 | Buona | prompt e acquisizione; conversioni | Garantire input simulato reale |
| 5 | Incompleta per l'addizione | modulo Q06/Q09 | Sostituire Q09 con addizione |
| 6 | Buona | uguaglianza Q01/Q08 | Testare tutti e sei gli operatori nella pratica |
| 7 | Buona | indentazione; ramo True | Sostituire Q08 con catena a tre rami |
| 8 | Buona | contatore; estremi range | Sostituire Q07 con diagnosi di ciclo non terminante |
| 9 | Buona | len; indici | Sostituire Q10 con un quesito non duplicato |
| 10 | Buona | chiamata/esecuzione | Varianti che distinguano definizione, chiamata e risultato |

## 4. Modifiche raccomandate prima di creare la banca varianti

Le seguenti modifiche sono proposte alla diagnostica esistente, non ancora applicate:

1. **Tappa 5, P05-Q09:** sostituire il secondo quesito sul modulo con un quesito sull'addizione. L'addizione è tra gli operatori esplicitamente previsti dal programma della tappa, ma non è verificata da nessuna domanda attuale né dalla prova pratica.
2. **Tappa 7, P07-Q08:** sostituire la domanda generica sull'esecuzione di un blocco vero con la previsione del ramo eseguito in una catena `if/elif/else`.
3. **Tappa 8, P08-Q07:** sostituire la domanda generica sull'aggiornamento del contatore con una diagnosi di ciclo che non termina, lasciando P08-Q10 sul corretto aggiornamento.
4. **Tappa 9, P09-Q10:** sostituire la seconda domanda su `len()` con un quesito sul comportamento di una lista quando si modifica un indice esistente rispetto all'aggiunta in coda, oppure su un ciclo che ne attraversa gli elementi.

Le altre ridondanze sono per ora tollerabili nel nucleo iniziale, ma dovranno essere ridotte nella banca ampliata. Non cambiare gli obiettivi didattici per adattarli a domande già scritte.

## 5. Contratto minimo per la futura banca varianti

Per ogni obiettivo misurato, la banca deve contenere varianti equivalenti che:
- mantengano identico l'obiettivo cognitivo;
- cambino contesto, valori e formulazione, non soltanto il nome del prodotto;
- abbiano una sola risposta corretta verificata;
- non introducano sintassi o prerequisiti futuri;
- registrino risposta corretta, spiegazione, errore concettuale associato e livello di difficoltà;
- non ripropongano immediatamente una domanda già vista quando esistono alternative equivalenti.

Per ogni tappa, la selezione di 10 domande deve coprire tutti gli obiettivi essenziali senza sovrappesare un singolo concetto. La soglia resta 9/10: la banca non può rendere superabile la diagnostica evitando sistematicamente un obiettivo obbligatorio.

**Proposta iniziale di dimensionamento:** prima di parlare di produzione, costruire almeno 3 varianti equivalenti per ciascun quesito del nucleo (30 item per tappa, 300 complessivi), quindi verificare se il numero basta a evitare ripetizioni ravvicinate nei tentativi previsti. È un minimo di progettazione da valutare, non una decisione approvata né una garanzia matematica di assenza di ripetizioni per sempre.

## 6. Gate ancora obbligatori

Questa matrice non risolve e non autorizza a saltare i seguenti controlli:

1. Revisione indipendente di ogni domanda e di tutte le risposte/distrattori.
2. Verifica automatica che ogni domanda abbia esattamente una risposta corretta.
3. Esecuzione delle prove pratiche nel runner Python effettivo, con casi nascosti.
4. Definizione del contratto runner: input simulati, output, timeout, limiti CPU/memoria, tolleranza float.
5. Progettazione e verifica della sandbox: nessun accesso a rete, file personali o sistema host.
6. Verifica anti-falsi-negativi: accettare soluzioni equivalenti senza imporre nomi o ordine del codice non richiesti.
7. Verifica anti-falsi-positivi: controllare il comportamento su dati differenti, non la presenza di parole chiave.
8. Equivalenza didattica della versione inglese.
9. Approvazione del syllabus, delle tappe, delle diagnostiche e delle prove pratiche prima dell'implementazione nel gioco.

## 7. Stato conclusivo

**Esito della matrice:** la copertura è nel complesso buona, ma sono emerse quattro correzioni consigliate e alcune ridondanze localizzate. La Tappa 5 presenta una lacuna esplicita sull'addizione e va corretta prima di procedere alla banca varianti.

**Non dichiarato completato:** validazione nel runner, sicurezza della sandbox, banca ampliata, localizzazione inglese, approvazione complessiva del livello e implementazione nel gioco.

**Prossimo passaggio proposto:** applicare le quattro correzioni alla diagnostica, riesaminare i 100 quesiti e poi progettare le varianti. Nessuna modifica al codice di gioco in questa fase.


## 8. Esito delle quattro correzioni

Le quattro modifiche raccomandate sono state applicate al documento delle diagnostiche:

| Tappa | ID | Modifica applicata | Verifica logica |
|---|---|---|---|
| 5 | P05-Q09 | Sostituito il quesito duplicato sul modulo con un calcolo di addizione (6 + 4). | Risultato 10; alternative errate distinte. |
| 7 | P07-Q08 | Inserita la previsione del ramo selezionato in una catena if/elif/else a tre rami. | Con q=3 viene selezionato elif q < 5; snippet multilinea sintatticamente valido. |
| 8 | P08-Q07 | Inserita la diagnosi di un ciclo while non terminante perché il contatore non viene aggiornato. | La condizione resta vera e il corpo non modifica il contatore. |
| 9 | P09-Q10 | Inserita la distinzione tra assegnazione a indice inesistente e append() su una lista di due elementi. | append() aggiunge il terzo elemento; assegnazione a indice 2 non inizializzato genera IndexError. |

La diagnostica mantiene 10 quesiti per ciascuna delle 10 tappe. La verifica è documentale e logica, non un test nel runner Python.

## 9. Specifica della banca varianti

È stata aggiunta `docs/lezioni/python-livello-1/SPECIFICA-BANCA-VARIANTI-DIAGNOSTICHE.md`. Definisce ID stabili, metadati, equivalenza, composizione dei tentativi, scoring, validazione, prove pratiche, versionamento e gate di accettazione.

Il dimensionamento iniziale proposto è di 3 varianti per ciascuno dei 100 slot (300 item). I 300 item non sono ancora stati scritti e il selettore non è implementato.

**Stato:** correzioni applicate e specifica banca definita; produzione/validazione della banca, runner, sandbox e approvazione del livello restano aperti.
