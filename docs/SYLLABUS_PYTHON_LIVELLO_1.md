# CODE QUEST 2.0 — Syllabus didattico Python, Livello 1

**Stato:** bozza di progettazione da validare  
**Branch:** `reboot/clean-foundation`  
**Prima vertical slice:** Nerd — supermercato — Python  
**Scopo:** definire obiettivi didattici, prerequisiti, attività pratiche e verifiche del primo livello prima di estendere i contenuti o sviluppare nuove missioni.

> Questo documento è una proposta operativa ancora da validare. La regola di progressione adattiva descritta qui è stata approvata e consolidata nella Project Bible; ciò non equivale all'approvazione dell'intero syllabus o dei singoli contenuti.

---

## 1. Risultato atteso del livello

Al termine del livello il giocatore, partendo da zero, deve essere in grado di scrivere, eseguire, correggere e spiegare un piccolo programma Python che gestisce una situazione semplice del supermercato.

Deve saper:
- mostrare informazioni;
- memorizzare e aggiornare dati;
- riconoscere e convertire i principali tipi di dato;
- acquisire valori inseriti dall'utente;
- eseguire calcoli;
- confrontare valori;
- prendere decisioni con condizioni;
- ripetere operazioni;
- organizzare più valori in una lista;
- riutilizzare istruzioni tramite funzioni;
- combinare questi strumenti in un programma coerente.

Il completamento non si basa sulla sola memorizzazione della sintassi: il giocatore deve applicare i concetti a problemi pratici e ottenere risultati verificabili.

## 2. Struttura del percorso

Il livello è articolato in dieci argomenti obbligatori, affrontati nell'ordine didattico progressivo. Sono obbligatori gli obiettivi e le competenze, non la ripetizione della lezione: prima di ogni tappa il gioco verifica i prerequisiti e propone una diagnostica oggettiva. Se il giocatore dimostra già la padronanza richiesta, può evitare la lezione ordinaria e passare alla verifica pratica/mini-Boss; se emergono lacune, segue la lezione e il laboratorio guidati. Ogni argomento costituisce una tappa autonoma e segue il ciclo previsto dalla Project Bible:

1. verifica dei prerequisiti già dimostrati;
2. diagnostica oggettiva della competenza, con 10 domande e prova pratica quando pertinente;
3. se la diagnostica non è superata, incontro narrativo, esplorazione guidata, spiegazione del Mentore Nerd, esempio eseguibile e laboratorio;
4. feedback e aiuti progressivi;
5. verifica conclusiva: almeno 9/10 nel mini-test e superamento dei criteri pratici essenziali;
6. acquisizione dell'oggetto-conoscenza;
7. mini-Boss tematico, accessibile soltanto dopo la dimostrazione della competenza;
8. ricompensa e sblocco della tappa successiva.

La diagnostica può sostituire la lezione ordinaria soltanto se copre gli stessi obiettivi e rispetta la stessa soglia del mini-test (almeno 9/10), oltre ai criteri pratici essenziali. Il solo quiz non basta per dichiarare acquisita un'abilità operativa. Se la diagnostica non viene superata, il giocatore svolge un ripasso mirato e riceve una nuova verifica con domande/esercizi differenti. In ogni caso il mini-Boss resta obbligatorio per completare la tappa. Non perde XP, oggetti o progressi già acquisiti.

## 3. Syllabus degli argomenti

### Tappa 1 — Il terminale delle etichette

**Concetto:** prime istruzioni, `print()`, testo e commenti.

- **Prerequisiti:** nessuno.
- **Obiettivi misurabili:** eseguire uno script; usare `print()` per mostrare testo; riconoscere una stringa delimitata da virgolette; usare `#` per aggiungere un commento.
- **Problema narrativo:** le etichette degli scaffali sono vuote e il Nerd deve ristampare nome e messaggio del prodotto.
- **Laboratorio:** scrivere un programma che visualizza nome prodotto, reparto e messaggio promozionale su righe distinte.
- **Prova pratica:** il programma viene eseguito senza errori e mostra esattamente le informazioni richieste.
- **Oggetto-conoscenza:** Tessera di stampa.
- **Mini-Boss:** La Stampante Sputacodici, che sputa etichette illeggibili finché il giocatore non ricostruisce le istruzioni corrette.

### Tappa 2 — Il magazzino dei cartellini

**Concetto:** variabili, assegnazione e aggiornamento dei valori.

- **Prerequisiti:** tappa 1.
- **Obiettivi misurabili:** creare una variabile; assegnarle un valore; leggere il valore; aggiornarlo; distinguere il nome della variabile dal suo contenuto.
- **Problema narrativo:** i prezzi dei prodotti cambiano continuamente e i cartellini devono aggiornarsi senza riscrivere tutto il programma.
- **Laboratorio:** memorizzare nome e prezzo di un prodotto, aggiornare il prezzo e visualizzare il nuovo valore.
- **Prova pratica:** cambiando il valore assegnato alla variabile, il risultato visualizzato cambia coerentemente.
- **Oggetto-conoscenza:** Etichetta Variabile.
- **Mini-Boss:** Il Cambiaprezzi Impazzito, che scambia nomi e valori e va fermato con assegnazioni corrette.

### Tappa 3 — Il reparto dei prodotti misteriosi

**Concetto:** tipi di dato fondamentali: `str`, `int`, `float`, `bool`; conversioni essenziali.

- **Prerequisiti:** tappe 1–2.
- **Obiettivi misurabili:** distinguere testo, interi, numeri decimali e booleani; riconoscere il tipo di un valore; convertire un testo numerico in numero quando necessario; capire perché testo e numero non sono sempre intercambiabili.
- **Problema narrativo:** il sistema di inventario confonde quantità, prezzi e descrizioni.
- **Laboratorio:** gestire nome prodotto come testo, quantità come intero, prezzo come decimale e disponibilità come booleano; correggere un dato importato come testo.
- **Prova pratica:** il programma esegue correttamente un calcolo dopo la conversione del dato necessario.
- **Oggetto-conoscenza:** Scanner dei Tipi.
- **Mini-Boss:** Il Frullatore di Dati, che mescola numeri e stringhe e può essere sconfitto classificando e convertendo i valori.

### Tappa 4 — Il banco informazioni

**Concetto:** acquisizione di dati con `input()` e conversione dell'input.

- **Prerequisiti:** tappe 1–3.
- **Obiettivi misurabili:** acquisire un dato dall'utente; sapere che `input()` restituisce testo; convertire l'input in `int` o `float` quando serve; riutilizzare il valore acquisito.
- **Problema narrativo:** il cliente deve indicare quante confezioni desidera e il sistema deve registrare la richiesta.
- **Laboratorio:** chiedere quantità e nome prodotto, convertire la quantità e visualizzare un riepilogo.
- **Prova pratica:** il programma usa il valore realmente inserito, non un valore scritto in anticipo nel codice.
- **Oggetto-conoscenza:** Microfono Interattivo.
- **Mini-Boss:** Il Cliente Impaziente, che inserisce dati numerici come testo: il giocatore deve acquisirli e convertirli correttamente prima di usarli.

### Tappa 5 — La cassa calcolatrice

**Concetto:** operatori aritmetici e precedenza delle operazioni.

- **Prerequisiti:** tappe 1–4.
- **Obiettivi misurabili:** usare addizione, sottrazione, moltiplicazione, divisione e parentesi; calcolare un totale; distinguere divisione e divisione intera quando introdotta; verificare il risultato di un'espressione.
- **Problema narrativo:** la cassa calcola totali e quantità, ma applica formule sbagliate.
- **Laboratorio:** calcolare il costo di più unità, il totale di due prodotti e il resto di un budget.
- **Prova pratica:** il risultato coincide con quello atteso per i dati di prova forniti.
- **Oggetto-conoscenza:** Calcolatrice di Cassa.
- **Mini-Boss:** Il Totale Fantasma, che altera gli scontrini con formule errate da correggere.

### Tappa 6 — Il controllo qualità dei prezzi

**Concetto:** operatori di confronto e valori booleani.

- **Prerequisiti:** tappe 1–5.
- **Obiettivi misurabili:** usare `==`, `!=`, `>`, `<`, `>=`, `<=`; interpretare `True` e `False`; formulare confronti tra prezzo, quantità e soglie.
- **Problema narrativo:** il controllo qualità deve individuare prezzi fuori soglia e quantità non valide.
- **Laboratorio:** confrontare il prezzo con una soglia e verificare se la quantità disponibile è sufficiente.
- **Prova pratica:** il programma produce il valore booleano corretto per una serie di casi di prova.
- **Oggetto-conoscenza:** Calibro Logico.
- **Mini-Boss:** L'Ispettore dei Prezzi, che segnala falsi allarmi quando i confronti sono impostati male.

### Tappa 7 — Le porte automatiche del reparto

**Concetto:** condizioni `if`, `elif`, `else` e blocchi indentati.

- **Prerequisiti:** tappe 1–6.
- **Obiettivi misurabili:** costruire una condizione; prevedere quale ramo verrà eseguito; usare più alternative; rispettare l'indentazione; gestire casi limite semplici.
- **Problema narrativo:** le porte del magazzino si aprono solo se la quantità e lo stato del prodotto rispettano le regole.
- **Laboratorio:** realizzare una regola di disponibilità e una promozione applicata soltanto quando il prezzo soddisfa la condizione.
- **Prova pratica:** tutti i casi di test (condizione vera, falsa e alternativa) producono il messaggio previsto.
- **Oggetto-conoscenza:** Chiave Condizionale.
- **Mini-Boss:** Il Direttore dei Reparti, che chiude o apre passaggi in base a regole da ricostruire.

### Tappa 8 — Il nastro trasportatore infinito

**Concetto:** cicli `for` e `while`; ripetizione controllata.

- **Prerequisiti:** tappe 1–7.
- **Obiettivi misurabili:** riconoscere quando serve una ripetizione; usare `for` su una sequenza o un intervallo; costruire un `while` con condizione di uscita; evitare cicli che non terminano.
- **Problema narrativo:** il nastro trasportatore ripete le operazioni e non si ferma al momento giusto.
- **Laboratorio:** stampare una sequenza di etichette con `for`; simulare il conteggio dei prodotti con `while` e una condizione di arresto.
- **Prova pratica:** il ciclo esegue il numero previsto di iterazioni e termina correttamente.
- **Oggetto-conoscenza:** Interruttore del Ciclo.
- **Mini-Boss:** Il Nastro Senza Fine, da fermare correggendo iterazioni e condizione di uscita.

### Tappa 9 — Gli scaffali organizzati

**Concetto:** liste, indici, accesso e modifica degli elementi, operazioni essenziali.

- **Prerequisiti:** tappe 1–8.
- **Obiettivi misurabili:** creare una lista; leggere un elemento tramite indice; modificare un elemento; aggiungere un elemento con `append()`; conoscere la lunghezza con `len()`; iterare su una lista.
- **Problema narrativo:** i prodotti sono sparsi e il magazzino non riesce a gestire l'inventario come insieme.
- **Laboratorio:** creare una lista di prodotti o quantità, aggiungere un elemento, leggere e aggiornare un valore e scorrere gli elementi.
- **Prova pratica:** la lista finale contiene gli elementi attesi nell'ordine corretto.
- **Oggetto-conoscenza:** Inventario Tascabile.
- **Mini-Boss:** Il Riordinatore di Scaffali, che rimette i prodotti al posto giusto usando indici e operazioni sulle liste.

### Tappa 10 — La macchina confezionatrice

**Concetto:** funzioni, parametri, argomenti e `return`.

- **Prerequisiti:** tappe 1–9.
- **Obiettivi misurabili:** definire una funzione con `def`; chiamarla; passare un parametro; restituire un risultato con `return`; distinguere il valore restituito da quello semplicemente stampato.
- **Problema narrativo:** la macchina confezionatrice ripete calcoli e procedure in più reparti: il codice va organizzato in operazioni riutilizzabili.
- **Laboratorio:** creare una funzione che calcola il totale di un prodotto a partire da prezzo e quantità; richiamarla con dati differenti.
- **Prova pratica:** la funzione restituisce il risultato corretto per più coppie di valori di prova.
- **Oggetto-conoscenza:** Modulo Riutilizzabile.
- **Mini-Boss:** Il Confezionatore Difettoso, che ripete procedure diverse in modo incoerente finché il giocatore non le organizza in funzioni.

---

## 4. Boss finale del livello — Il Direttore del Supermercato

**Accesso:** soltanto dopo aver completato tutte le dieci tappe e i relativi mini-Boss.

Il Direttore ha mandato in tilt il supermercato: prezzi, inventario, casse e reparti non comunicano più correttamente. Per risolvere il problema il giocatore deve costruire e correggere un piccolo programma integrato.

### Compito finale

Il programma deve:
1. mostrare un messaggio iniziale;
2. memorizzare almeno nome, prezzo e quantità di un prodotto;
3. acquisire una quantità richiesta dall'utente;
4. convertire correttamente il dato acquisito;
5. calcolare il totale;
6. verificare con una condizione se la quantità richiesta è disponibile;
7. gestire più prodotti attraverso una lista;
8. ripetere un'operazione su più elementi;
9. usare almeno una funzione che restituisca un risultato;
10. mostrare un riepilogo finale coerente.

Il compito deve essere diviso in passaggi guidati progressivamente meno assistiti. Il giocatore deve poter eseguire il codice, leggere gli errori, ricevere indizi e correggerlo.

### Valutazione oggettiva

- Test automatici su input e output attesi.
- Verifica dei casi normali e di almeno un caso limite concordato.
- Controllo dei requisiti obbligatori del programma.
- Spiegazione finale di alcune scelte del codice.

La vittoria non deve dipendere da una valutazione libera dell'IA. I criteri di superamento devono essere deterministici e visibili nella progettazione della prova.

**Ricompensa:** completamento del livello, XP, evoluzione del Nerd e sblocco del livello successivo.

---

## 5. Standard comune per lezioni e laboratori

Ogni tappa deve contenere:

1. **Situazione:** problema concreto presentato da un personaggio.
2. **Obiettivo:** una frase chiara che dica cosa saprà fare il giocatore.
3. **Spiegazione:** concetto spiegato con linguaggio semplice e corretto.
4. **Esempio svolto:** codice breve, eseguibile e commentato quando utile.
5. **Domanda di comprensione:** verifica immediata prima del laboratorio.
6. **Laboratorio guidato:** il giocatore scrive o completa codice reale.
7. **Laboratorio semi-guidato:** meno suggerimenti, stesso obiettivo.
8. **Prova autonoma:** problema analogo ma non identico agli esempi.
9. **Feedback:** spiegazione dell'errore con aiuti progressivi.
10. **Mini-test:** 10 domande e soglia 9/10.

Il codice deve essere eseguibile nell'ambiente Python del gioco. Ogni esempio e ogni esercizio deve essere verificato automaticamente prima della pubblicazione.

## 6. Standard dei mini-test

Ogni mini-test contiene esattamente 10 domande, con almeno queste caratteristiche:

- copertura di tutti gli obiettivi misurabili della tappa;
- mix di lettura del codice, previsione dell'output, individuazione di errori e applicazione;
- una sola risposta corretta per le domande a scelta multipla, salvo indicazione esplicita;
- nessuna domanda ambigua o basata su dettagli non insegnati;
- correzione accompagnata da spiegazione;
- superamento con almeno 9 risposte corrette su 10;
- in caso di insuccesso, ripasso mirato e nuovo tentativo con domande differenti;
- varianti verificate e non semplici cambi di nomi o numeri quando il ragionamento richiesto resta identico.

Le domande devono provenire da un archivio controllato. L'eventuale generazione IA può proporre varianti, ma queste devono essere validate prima di essere usate e non possono cambiare autonomamente i criteri di valutazione.

## 7. Standard dei mini-Boss

Ogni mini-Boss:
- è legato al problema narrativo della tappa;
- verifica direttamente il concetto appena studiato;
- si sblocca soltanto dopo il superamento del mini-test;
- richiede una soluzione applicata, non solo una risposta casuale;
- ha criteri di vittoria oggettivi;
- consente nuovi tentativi senza perdita di progressi;
- non introduce sintassi o concetti non ancora spiegati.

Il mini-Boss non deve ripetere il mini-test con una veste grafica: deve chiedere al giocatore di usare la competenza in una situazione nuova ma accessibile.

## 8. Regole di progressione e recupero

- L'ordine didattico delle tappe resta progressivo e guidato; non si possono ignorare prerequisiti non dimostrati.
- Prima di ogni tappa si verifica la padronanza dei prerequisiti.
- Una diagnostica superata può evitare la ripetizione della lezione, ma non elimina la prova pratica né il mini-Boss.
- Il giocatore può tornare alle tappe già raggiunte.
- Il mini-Boss resta bloccato finché il mini-test non è superato.
- Il Boss finale resta bloccato finché tutte le tappe richieste non sono completate.
- Il fallimento non sottrae XP, oggetti o livelli.
- Un errore nel laboratorio attiva aiuti progressivi: indizio, suggerimento più preciso, spiegazione completa.
- Dopo la spiegazione, il giocatore deve riprovare personalmente.
- Il ripasso recupera soltanto i prerequisiti o gli obiettivi non padroneggiati, senza obbligare a ripetere inutilmente l'intero livello.

## 9. Aspetti da validare prima di produrre i contenuti

Questi punti restano aperti e non vanno considerati approvati per supposizione:

1. Se le dieci tappe costituiscono un unico livello o se il carico va suddiviso in più livelli.
2. La quantità di esercizi e la durata media di ogni tappa.
3. Se introdurre `break`, `continue`, tuple o dizionari nel livello iniziale oppure rimandarli.
4. Il formato preciso della prova finale e il peso delle sue singole parti.
5. La nomenclatura ludica di livelli e ricompense, oltre ai nomi di difficoltà già approvati.

## 10. Criteri di accettazione del syllabus

La progettazione didattica del livello è pronta per la produzione soltanto quando:

- ogni argomento ha prerequisiti e obiettivi misurabili;
- ogni esercizio è coerente con quanto già insegnato;
- ogni tappa ha un mini-test di 10 domande verificato e varianti per i tentativi successivi;
- ogni mini-Boss è coerente con argomento e supermercato e ha condizioni di vittoria verificabili;
- il Boss finale integra realmente le competenze del livello;
- nessun obiettivo o prerequisito viene saltato senza evidenza oggettiva;
- il carico complessivo è stato valutato con una prova didattica;
- la sequenza è stata approvata dal committente.

**Nota di coerenza:** questa bozza dettaglia la Fase 2 della Project Bible. Non autorizza da sola modifiche alla Project Bible, alla grafica, agli asset o al codice del gioco.
