# CODE QUEST 2.0 — Diagnostiche d'ingresso delle 10 tappe Python

**Stato:** specifica di progettazione — proposta da validare  
**Branch:** `reboot/clean-foundation`  
**Percorso:** Python — Livello 1 — Nerd — Supermercato  
**Riferimenti:** Project Bible, Syllabus Python Livello 1 e documenti TAPPA-01…TAPPA-10.

> Questo documento progetta le diagnostiche previste dalla regola adattiva già approvata. Non approva automaticamente il syllabus, non modifica la Project Bible e non autorizza ancora l'implementazione nel gioco.

---

## 1. Scopo e regola di decisione

La diagnostica serve a stabilire se il giocatore possiede già le competenze di una tappa e può evitare di ripetere la lezione ordinaria. Non è un test di autovalutazione e non deve basarsi soltanto su risposte teoriche.

Per ogni tappa sono obbligatori:
- **10 quesiti** oggettivi, con un punto ciascuno;
- **almeno 9 risposte corrette su 10**;
- **una prova pratica eseguibile**, superata in tutti i criteri essenziali;
- nessun prerequisito precedente non dimostrato.

La soglia teorica e la prova pratica sono due condizioni separate: 10/10 al quiz non compensa una prova pratica fallita; una prova pratica perfetta non compensa 8/10 al quiz.

### Esiti

| Esito | Condizione | Azione del gioco |
|---|---|---|
| Padronanza dimostrata | Quiz ≥ 9/10 + pratica superata + prerequisiti dimostrati | Salta la lezione ordinaria, assegna l'oggetto-conoscenza e sblocca il mini-Boss |
| Padronanza parziale | Quiz ≥ 9/10 ma pratica fallita | Non saltare la lezione; recupero pratico mirato |
| Lacune teoriche | Quiz ≤ 8/10 | Lezione e recupero sugli obiettivi associati agli errori |
| Prerequisiti mancanti | Una competenza precedente non è dimostrata | Blocca la diagnostica della tappa successiva e indirizza al prerequisito mancante |

Il mini-Boss resta obbligatorio anche quando la diagnostica è superata. La diagnostica sostituisce la lezione ordinaria, non la sfida applicativa della tappa.

## 2. Regole di somministrazione

1. Mostrare una domanda alla volta. Non mostrare la soluzione prima della risposta.
2. Non consentire suggerimenti del tutor durante un tentativo diagnostico; è una misurazione, non una lezione.
3. Dopo la risposta, registrare correttezza, obiettivo misurato e tipo di errore. Le spiegazioni complete vengono mostrate al termine.
4. Usare un set casuale controllato di 10 domande da una banca più ampia. Le 10 domande qui elencate sono il **nucleo minimo iniziale** da trasformare in banca di varianti, non una banca sufficiente per la produzione.
5. Le varianti devono cambiare dati, contesto e formulazione senza cambiare l'obiettivo né aumentare la difficoltà.
6. Non riutilizzare nello stesso profilo le domande appena viste, se sono disponibili varianti equivalenti.
7. La prova pratica usa dati di test non mostrati in anticipo e più di un caso quando necessario.
8. Il codice viene eseguito in ambiente isolato, con limiti di tempo, memoria e accesso. Nessuna prova deve poter accedere a rete, file personali o sistema host.
9. Il validatore deve valutare il comportamento, non la corrispondenza letterale con la soluzione di riferimento.
10. Una risposta vuota o non valida vale come risposta errata; non genera penalità su XP, oggetti o progressi.
11. In caso di fallimento, proporre ripasso mirato e un nuovo tentativo con domande e dati differenti.
12. Conservare solo i dati necessari alla progressione: esito, obiettivi dimostrati, lacune e versione della diagnostica.

## 3. Mappa delle competenze e prerequisiti

| Tappa | Competenze da dimostrare | Prerequisiti |
|---|---|---|
| 1 — Terminale delle etichette | Eseguire script, `print()`, testo tra virgolette, commenti, parentesi e virgolette corrette | Nessuno |
| 2 — Magazzino dei cartellini | Variabili, assegnazione, nomi validi, uso e aggiornamento, ordine delle istruzioni | Tappa 1 |
| 3 — Prodotti misteriosi | `str`, `int`, `float`, `bool`, `type()`, conversioni compatibili | Tappe 1–2 |
| 4 — Banco informazioni | `input()`, stringa restituita, assegnazione, conversione con `int()`/`float()`, riepilogo | Tappe 1–3 |
| 5 — Cassa calcolatrice | `+`, `-`, `*`, `/`, `//`, `%`, parentesi e precedenza | Tappe 1–4 |
| 6 — Controllo qualità prezzi | `==`, `!=`, `>`, `<`, `>=`, `<=`, risultati booleani, distinzione `=`/ `==` | Tappe 1–5 |
| 7 — Porte automatiche | `if`, `elif`, `else`, ordine dei rami, indentazione, soglie e casi limite | Tappe 1–6 |
| 8 — Nastro trasportatore | `for`, `range()`, estremi, `while`, aggiornamento e terminazione | Tappe 1–7 |
| 9 — Scaffali organizzati | Liste, indici da zero, lettura/modifica, `append()`, `len()`, ciclo `for` | Tappe 1–8 |
| 10 — Macchina confezionatrice | Definizione e chiamata funzioni, parametri, argomenti, `return`, differenza da `print()`, riuso | Tappe 1–9 |

La diagnostica di una tappa non può essere usata per aggirare i prerequisiti: il sistema deve avere evidenze valide delle tappe precedenti. Il semplice superamento di un quiz cumulativo non sostituisce le prove pratiche mancanti.

---

## 4. Diagnostica Tappa 1 — Il terminale delle etichette

**Obiettivo:** verificare la capacità di produrre output testuale con istruzioni Python semplici, riconoscere stringhe e commenti e correggere errori elementari di sintassi.

### Quesiti — 10 punti

1. Quale istruzione mostra il testo sullo schermo?  
   A. `input("Pane")` · B. `print("Pane")` · C. `# Pane` · D. `"print"`  
   **Corretta: B.**
2. Quale parte rappresenta il testo da visualizzare in `print("Latte")`?  
   A. `print` · B. Le parentesi · C. `"Latte"` · D. Il punto  
   **Corretta: C.**
3. Quale riga richiama correttamente la funzione incorporata di Python per stampare il testo?  
   A. `print("Riso")` · B. `print("Riso)` · C. `Print("Riso")` · D. `print Riso)`  
   **Corretta: A.**
   **Nota:** `Print("Riso")` è sintatticamente analizzabile come chiamata a un identificatore, ma non richiama la funzione incorporata `print`; se `Print` non è definito, produce un errore. La domanda non deve quindi chiedere genericamente quale riga è sintatticamente corretta.
4. Che cosa produce `print("Pane")` seguito da `print("Pasta")`?  
   A. Una riga · B. Due righe, Pane e Pasta · C. Nessun output · D. Un errore  
   **Corretta: B.**
5. Quale simbolo avvia un commento su una riga?  
   A. `//` · B. `#` · C. `--` · D. `%`  
   **Corretta: B.**
6. Il codice `# stampa il reparto` produce output?  
   A. Sì, stampa il commento · B. No, è ignorato da Python · C. Stampa True · D. Genera sempre errore  
   **Corretta: B.**
7. Quale coppia di delimitatori può racchiudere una stringa?  
   A. Solo parentesi tonde · B. Virgolette singole o doppie coerenti · C. Parentesi quadre · D. Simboli #  
   **Corretta: B.**
8. Che cosa accade in `print("Pane)`?  
   A. Stampa Pane · B. Manca una virgoletta di chiusura e si verifica un errore · C. Stampa print · D. Il testo diventa un commento  
   **Corretta: B.**
9. Python distingue `print` da `Print`?  
   A. No · B. Sì, maiuscole e minuscole contano · C. Solo nei commenti · D. Solo nei numeri  
   **Corretta: B.**
10. Quale riga stampa la parola `prodotto` come testo?  
    A. `print(prodotto)` · B. `print("prodotto")` · C. `#prodotto` · D. `prodotto()`  
    **Corretta: B.**

### Prova pratica — Ripristina il terminale

**Consegna:** scrivere un programma che stampi esattamente tre righe: `Biscotti`, `Reparto: Colazione`, `Offerta attiva`. Inserire un commento descrittivo. Il gioco può fornire una versione iniziale con una virgoletta mancante.

**Criteri obbligatori:**
- il codice viene eseguito senza errori;
- l'output contiene esattamente le tre righe richieste, nell'ordine;
- il testo è delimitato correttamente;
- è presente un commento che non compare nell'output.

**Casi nascosti:** cambiare i tre testi mantenendo la stessa struttura.  
**Lacune da rilevare:** stringa non delimitata, parentesi/virgolette mancanti, confusione fra commento e output, maiuscole/minuscole.

---

## 5. Diagnostica Tappa 2 — Il magazzino dei cartellini

**Obiettivo:** verificare creazione, uso, aggiornamento e lettura delle variabili senza introdurre formalmente i tipi di dato.

### Quesiti — 10 punti

1. Che cos'è una variabile?  
   A. Un nome associato a un valore · B. Un commento · C. Una stampa · D. Un errore  
   **Corretta: A.**
2. Che cosa fa `prezzo = 2.50`?  
   A. Confronta due prezzi · B. Assegna un valore a prezzo · C. Stampa 2.50 · D. Chiede un input  
   **Corretta: B.**
3. Che cosa stampa `prodotto = "Pane"; print(prodotto)`?  
   A. prodotto · B. Pane · C. Le virgolette · D. Nulla  
   **Corretta: B.**
4. Qual è la differenza fra `print(nome)` e `print("nome")` se `nome = "Mele"`?  
   A. Nessuna · B. Il primo stampa Mele, il secondo la parola nome · C. Il primo dà errore · D. Il secondo stampa Mele  
   **Corretta: B.**
5. Dopo `prezzo = 2` e poi `prezzo = 3`, quale valore è associato a prezzo?  
   A. 2 · B. 3 · C. 5 · D. Entrambi contemporaneamente  
   **Corretta: B.**
6. Quale nome è valido e leggibile?  
   A. `prezzo prodotto` · B. `2prezzo` · C. `prezzo_prodotto` · D. `prezzo-prodotto`  
   **Corretta: C.**
7. Che cosa accade se si usa `print(prezzo)` prima di assegnare prezzo?  
   A. Stampa zero · B. Python segnala che il nome non è definito · C. Lo crea automaticamente con valore 1 · D. Stampa prezzo  
   **Corretta: B.**
8. Dopo `x = "Pane"` e `x = "Latte"`, che cosa stampa `print(x)`?  
   A. Pane · B. Latte · C. Pane e Latte · D. x  
   **Corretta: B.**
9. In `quantita = 5`, quale parte è il nome della variabile?  
   A. quantita · B. 5 · C. = · D. Nessuna  
   **Corretta: A.**
10. Quale sequenza stampa prima 1.5 e poi 1.9 usando la stessa variabile?  
    A. Assegna 1.5, stampa, assegna 1.9, stampa · B. Assegna 1.9, stampa due volte · C. Stampa prima di ogni assegnazione · D. Usa due nomi diversi obbligatoriamente  
    **Corretta: A.**

### Prova pratica — Aggiorna il cartellino

**Consegna:** assegnare `prodotto = "Riso"`, assegnare a `prezzo` il valore iniziale fornito dal gioco, stampare prodotto e prezzo, aggiornare la stessa variabile prezzo al nuovo valore e stampare nuovamente entrambi. Inserire un commento.

**Criteri obbligatori:**
- usa le variabili `prodotto` e `prezzo`;
- il valore iniziale viene stampato prima dell'aggiornamento;
- la stessa variabile `prezzo` viene aggiornata;
- l'output mostra i valori nell'ordine corretto;
- commento presente e non stampato.

**Casi nascosti:** sostituire prodotto e valori; controllare che il programma non abbia prezzi codificati nell'output.  
**Lacune:** nome variabile/testo, assegnazione/uguaglianza, ordine delle istruzioni, variabile non definita.

---

## 6. Diagnostica Tappa 3 — Il reparto dei prodotti misteriosi

**Obiettivo:** riconoscere i quattro tipi introdotti, usare `type()` e scegliere conversioni compatibili.

### Quesiti — 10 punti

1. Qual è il tipo di `"25"`?  
   A. int · B. float · C. str · D. bool  
   **Corretta: C.**
2. Qual è il tipo di `25`?  
   A. int · B. str · C. bool · D. float  
   **Corretta: A.**
3. Qual è il tipo di `2.75`?  
   A. str · B. float · C. int · D. bool  
   **Corretta: B.**
4. Quali sono valori booleani Python?  
   A. "True" e "False" · B. TRUE e FALSE · C. True e False · D. 1.0 e 0.0  
   **Corretta: C.**
5. A cosa serve `type(valore)`?  
   A. A convertire sempre in testo · B. A osservare il tipo · C. A stampare il valore due volte · D. A chiedere input  
   **Corretta: B.**
6. Che cosa restituisce `int("12")`?  
   A. Il testo "12" · B. Il numero intero 12 · C. 12.0 · D. True  
   **Corretta: B.**
7. Quale conversione è adatta a un prezzo testuale `"3.50"`?  
   A. `int("3.50")` · B. `float("3.50")` · C. `bool("3.50")` per fare calcoli · D. `str("3.50")`  
   **Corretta: B.**
8. Che cosa restituisce `str(25)`?  
   A. Un intero · B. Il testo "25" · C. Un booleano · D. Un errore sempre  
   **Corretta: B.**
9. Quale valore non può essere convertito direttamente con `int()` nei casi base studiati?  
   A. "25" · B. "7" · C. "Pane" · D. 12  
   **Corretta: C.**
10. Perché `"25"` e `25` non sono equivalenti come tipo?  
    A. Il primo è testo, il secondo numero intero · B. Sono sempre identici · C. Il primo è bool · D. Il secondo è testo  
    **Corretta: A.**

### Prova pratica — Classifica i dati del fornitore

**Consegna:** definire variabili per nome prodotto, quantità testuale, prezzo testuale e disponibilità. Usare `type()` per riconoscere i tipi; convertire quantità con `int()`, prezzo con `float()` e, in un caso separato, un numero in testo con `str()`. La disponibilità è un valore booleano (per esempio `True`); il runner deve provare anche `False`. Stampare un riepilogo leggibile.

**Criteri obbligatori:**
- riconosce correttamente `str`, `int`, `float`, `bool`, incluso il tipo del valore di disponibilità;
- usa `type()` su valori pertinenti;
- distingue i due valori booleani `True` e `False`;
- converte quantità e prezzo nel tipo richiesto;
- il riepilogo usa i valori convertiti, non le stringhe originali;
- non nasconde conversioni incompatibili con codice non ancora studiato.

**Casi nascosti:** valori numerici diversi e un valore booleano alternativo. Un caso di testo non numerico serve a verificare che il giocatore riconosca l'incompatibilità, non a richiedere `try/except`.  
**Lacune:** virgolette interpretate male, confusione int/float, conversione scelta senza considerare il dato.

---

## 7. Diagnostica Tappa 4 — Il banco informazioni

**Obiettivo:** acquisire dati con `input()`, ricordare che il risultato è testo e convertirlo prima dei calcoli.

### Quesiti — 10 punti

1. A cosa serve `input()`?  
   A. A mostrare un commento · B. A chiedere un dato · C. A ripetere un ciclo · D. A definire una funzione  
   **Corretta: B.**
2. Qual è il tipo restituito da `input()`, anche se l'utente digita 25?  
   A. int · B. float · C. str · D. bool  
   **Corretta: C.**
3. Quale conversione serve per usare una quantità intera acquisita con input?  
   A. `int()` · B. `str()` · C. `type()` · D. `print()`  
   **Corretta: A.**
4. Quale conversione è adatta a un prezzo come 2.75?  
   A. `int()` · B. `float()` · C. `bool()` · D. Nessuna  
   **Corretta: B.**
5. Che cosa contiene `risposta = input("Nome? ")`?  
   A. Il prompt · B. Il testo digitato dall'utente · C. Sempre un numero · D. Il valore True  
   **Corretta: B.**
6. Che cosa fa il testo passato come argomento a `input("Nome? ")`?  
   A. Viene mostrato come richiesta prima dell'inserimento · B. Viene restituito al posto del dato digitato · C. Viene convertito automaticamente in numero · D. Viene ignorato  
   **Corretta: A.**
7. Se l'utente digita `4`, quanto vale `int(input("Quantità? ")) + 1`?  
   A. Il testo `41` · B. 4 · C. 5 · D. Errore, perché input restituisce testo  
   **Corretta: C.**
8. Se si prova a convertire il testo "Pane" con `int()`, che cosa accade?  
   A. Diventa 0 · B. Diventa 1 · C. Si verifica un errore di conversione · D. Diventa True  
   **Corretta: C.**
9. Quale programma conserva e poi mostra il dato digitato?  
   A. `nome = input("Nome? "); print(nome)` · B. `print(nome); input()` · C. `nome = print()` · D. `input = nome`  
   **Corretta: A.**
10. Se l'utente digita `2.75`, che tipo di valore produce `float(input("Prezzo? "))`?  
    A. `str` · B. `int` · C. `float` · D. `bool`  
    **Corretta: C.**

### Prova pratica — Registra una richiesta

**Consegna:** il runner fornisce input simulati: nome prodotto, quantità e prezzo. Il programma deve acquisirli con `input()`, assegnarli a variabili, convertire quantità con `int()` e prezzo con `float()`, quindi stampare un riepilogo con i dati effettivamente inseriti.

**Criteri obbligatori:**
- esegue almeno tre chiamate a `input()` nel corretto ordine;
- conserva i dati in variabili;
- converte quantità e prezzo con il tipo corretto;
- usa i valori convertiti nel riepilogo;
- non dipende da tastiera reale: il runner deve poter iniettare gli input.

**Casi nascosti:** due set di input differenti; controllare che il riepilogo cambi coerentemente. Non richiedere gestione di input arbitrariamente non validi o `try/except`.  
**Lacune:** presume che input sia numerico, dimentica conversione, converte con tipo errato, usa valori fissi.

---

## 8. Diagnostica Tappa 5 — La cassa calcolatrice

**Obiettivo:** scegliere l'operatore aritmetico, calcolare totali e resto, comprendere precedenza e parentesi.

### Quesiti — 10 punti

1. Quale operatore esegue una moltiplicazione?  
   A. `+` · B. `-` · C. `*` · D. `%`  
   **Corretta: C.**
2. Quanto vale `3 + 2 * 4`?  
   A. 20 · B. 11 · C. 14 · D. 9  
   **Corretta: B.**
3. Quanto vale `(3 + 2) * 4`?  
   A. 11 · B. 14 · C. 20 · D. 24  
   **Corretta: C.**
4. Quale operatore esegue una divisione normale?  
   A. `/` · B. `//` · C. `%` · D. `*`  
   **Corretta: A.**
5. Quanto vale `7 // 2`?  
   A. 3.5 · B. 3 · C. 1 · D. 4  
   **Corretta: B.**
6. Quanto vale `7 % 2`?  
   A. 3 · B. 3.5 · C. 1 · D. 0  
   **Corretta: C.**
7. Quale espressione calcola il costo di 4 confezioni da 2 euro?  
   A. `4 + 2` · B. `4 * 2` · C. `4 - 2` · D. `4 % 2`  
   **Corretta: B.**
8. Quanto vale `10 - 3 * 2`?  
   A. 14 · B. 4 · C. 7 · D. 20  
   **Corretta: B.**
9. Quanto vale `6 + 4`?  
   A. 10 · B. 24 · C. 2 · D. 1.5  
   **Corretta: A.**
10. Con budget 20 e spesa 13, quale espressione calcola il denaro rimanente?  
    A. `20 * 13` · B. `20 / 13` · C. `20 - 13` · D. `20 % 13`  
    **Corretta: C.**

### Prova pratica — Ripara la cassa

**Consegna:** il runner fornisce prezzo unitario positivo, quantità intera e budget. Calcolare: (1) il totale della richiesta con `prezzo * quantita`; (2) il budget residuo dopo la richiesta con `budget - totale`; (3) quante unità intere si possono acquistare con tutto il budget usando `budget // prezzo`; (4) il denaro che resta dopo aver acquistato quel numero massimo di unità usando `budget % prezzo`. Il runner simula gli eventuali input; non è richiesta interazione da tastiera reale. I dati sono numerici e compatibili.

**Criteri obbligatori:**
- usa correttamente `*` per il totale;
- usa `-` per il budget residuo;
- distingue `/`, `//` e `%` nei risultati richiesti;
- rispetta la precedenza oppure usa parentesi esplicite;
- produce risultati corretti su almeno tre set di dati.

**Casi nascosti:** numeri che rendono distinguibili divisione normale, intera e resto; includere una parentesi che cambi il risultato. Escludere divisione per zero.  
**Lacune:** operatori confusi, precedenza errata, calcolo hard-coded, conversione input non corretta.

---

## 9. Diagnostica Tappa 6 — Il controllo qualità dei prezzi

**Obiettivo:** confrontare valori, interpretare `True`/`False` e distinguere assegnazione da confronto.

### Quesiti — 10 punti

1. Quale operatore verifica l'uguaglianza?  
   A. `=` · B. `==` · C. `!=` · D. `>=`  
   **Corretta: B.**
2. Che cosa significa `prezzo > 5`?  
   A. Prezzo diverso da 5 · B. Prezzo maggiore di 5 · C. Prezzo uguale a 5 · D. Assegna 5  
   **Corretta: B.**
3. Quanto vale `4 == 4`?  
   A. False · B. True · C. 4 · D. Errore  
   **Corretta: B.**
4. Quanto vale `4 != 4`?  
   A. True · B. False · C. 4 · D. None  
   **Corretta: B.**
5. Quale operatore include anche il valore esattamente uguale alla soglia?  
   A. `>` · B. `<` · C. `>=` · D. `!=`  
   **Corretta: C.**
6. Se `quantita = 5`, quanto vale `quantita < 5`?  
   A. True · B. False · C. 5 · D. Errore  
   **Corretta: B.**
7. Qual è la funzione di `=` in `x = 3`?  
   A. Confrontare · B. Assegnare · C. Sommare · D. Dividere  
   **Corretta: B.**
8. Qual è la funzione di `==`?  
   A. Assegnare · B. Confrontare uguaglianza · C. Moltiplicare · D. Convertire  
   **Corretta: B.**
9. Se `prezzo = 2.50`, quanto vale `prezzo <= 2.50`?  
   A. True · B. False · C. 2.50 · D. Errore  
   **Corretta: A.**
10. Quale espressione verifica che la quantità non sia 0?  
    A. `quantita = 0` · B. `quantita == 0` · C. `quantita != 0` · D. `quantita <= 0`  
    **Corretta: C.**

### Prova pratica — Controlla la soglia

**Consegna:** ricevere un prezzo e una soglia e stampare il risultato booleano dei controlli: uguale, diverso, maggiore, minore, maggiore o uguale, minore o uguale. Usare almeno tre coppie di dati, compreso il caso di uguaglianza.

**Criteri obbligatori:**
- usa i sei operatori corretti;
- restituisce risultati booleani effettivi;
- distingue `=` da `==`;
- gestisce correttamente il caso limite di uguaglianza;
- i risultati cambiano con i dati di test.

**Casi nascosti:** valore sotto, uguale e sopra soglia.  
**Lacune:** usa assegnazione al posto del confronto, confonde > e >=, interpreta True/False come testo.

---

## 10. Diagnostica Tappa 7 — Le porte automatiche

**Obiettivo:** costruire condizioni con rami alternativi e gestire soglie e casi limite.

### Quesiti — 10 punti

1. Quale parola avvia una condizione?  
   A. `for` · B. `if` · C. `def` · D. `input`  
   **Corretta: B.**
2. A cosa serve `else`?  
   A. A eseguire il ramo alternativo quando i precedenti non sono veri · B. A ripetere · C. A definire una lista · D. A convertire  
   **Corretta: A.**
3. A cosa serve `elif`?  
   A. A dichiarare una funzione · B. A verificare un'altra condizione se quelle precedenti sono false · C. A stampare · D. A terminare il programma  
   **Corretta: B.**
4. Quale simbolo conclude l'intestazione di un `if`?  
   A. Virgola · B. Punto e virgola · C. Due punti `:` · D. Punto  
   **Corretta: C.**
5. Che cosa delimita il blocco di istruzioni associato a `if`?  
   A. L'indentazione · B. Le virgolette · C. Il simbolo # · D. Le parentesi quadre  
   **Corretta: A.**
6. Con `q = 5`, quale ramo viene eseguito in `if q > 5: ... else: ...`?  
   A. if · B. else · C. Entrambi · D. Nessuno  
   **Corretta: B.**
7. Per classificare prima scorta nulla, poi scorta bassa, poi scorta normale, quale ordine è più sicuro?  
   A. Condizione generale prima, specifica dopo · B. Condizione più specifica prima, poi le altre · C. Ordine casuale · D. Solo else  
   **Corretta: B.**
8. Considera il seguente codice con `q = 3`. Quale messaggio viene stampato?
   ```python
   if q == 0:
       print("esaurito")
   elif q < 5:
       print("basso")
   else:
       print("sufficiente")
   ```
   A. `esaurito` · B. `basso` · C. `sufficiente` · D. Nessun messaggio  
   **Corretta: B.**
9. Se `prezzo = 10`, quale condizione include esattamente 10 nella fascia promozionale?  
   A. `prezzo < 10` · B. `prezzo <= 10` · C. `prezzo > 10` · D. `prezzo != 10`  
   **Corretta: B.**
10. Che cosa accade se il corpo di un `if` non è indentato nel modo richiesto dalla sintassi Python?  
    A. Python segnala un errore di indentazione · B. Il codice viene corretto automaticamente · C. Il blocco diventa un commento · D. La condizione diventa True  
    **Corretta: A.**

### Prova pratica — Apri la porta corretta

**Consegna:** classificare una quantità intera non negativa in tre stati: esaurito se è 0; scorta bassa se è compresa tra 1 e 4; scorta sufficiente se è almeno 5. Usare `if`, `elif`, `else`. Le soglie sono fisse e dichiarate nella consegna.

**Criteri obbligatori:**
- tutti e tre i rami sono presenti e raggiungibili;
- condizioni ordinate in modo da non rendere irraggiungibile una fascia;
- soglie interpretate correttamente, inclusi i valori limite;
- indentazione corretta e programma eseguibile;
- output corretto su almeno quattro casi.

**Casi di test:** quantità 0, 1, 4, 5 e 6. Il contratto della prova esclude quantità negative: non si valuta qui la loro gestione.  
**Lacune:** rami invertiti, soglie non inclusive, else mancante, indentazione errata.

---

## 11. Diagnostica Tappa 8 — Il nastro trasportatore

**Obiettivo:** automatizzare ripetizioni con `for`/`range()` e `while`, comprendere gli estremi e garantire la terminazione.

### Quesiti — 10 punti

1. Quando è utile un ciclo?  
   A. Per ripetere istruzioni · B. Per definire testo · C. Per convertire un numero · D. Per creare un commento  
   **Corretta: A.**
2. Quante iterazioni produce `range(4)`?  
   A. 4 · B. 5 · C. 3 · D. 0  
   **Corretta: A.**
3. Quali valori visita `range(2, 5)`?  
   A. 2, 3, 4 · B. 2, 3, 4, 5 · C. 1, 2, 3, 4, 5 · D. 5 soltanto  
   **Corretta: A.**
4. Il limite finale di `range(3)` è incluso?  
   A. Sì · B. No · C. Solo con while · D. Dipende dal testo  
   **Corretta: B.**
5. Quale ciclo è adatto a ripetere un blocco per ogni valore di una sequenza nota?  
   A. for · B. if · C. def · D. input  
   **Corretta: A.**
6. Quando continua un ciclo `while`?  
   A. Finché la condizione è True · B. Finché è False · C. Una volta sola · D. Solo se contiene print  
   **Corretta: A.**
7. Che cosa impedisce al ciclo `contatore = 0; while contatore < 3: print(contatore)` di terminare?  
   A. La variabile non viene aggiornata nel corpo del ciclo · B. `print()` non può essere usato in un ciclo · C. Il valore iniziale è zero · D. La condizione usa `<`  
   **Corretta: A.**
8. Che cosa può accadere se la condizione di un while resta sempre True?  
   A. Il ciclo può non terminare · B. Il ciclo si converte in for · C. Python lo salta · D. La variabile viene cancellata  
   **Corretta: A.**
9. Quale codice stampa 0, 1, 2?  
   A. `for i in range(3): print(i)` · B. `for i in range(2): print(i)` · C. `range(0)` · D. `while False`  
   **Corretta: A.**
10. In un ciclo `while contatore < 3`, quale aggiornamento permette l'avanzamento tipico?  
    A. `contatore = contatore + 1` · B. `contatore = 0` a ogni iterazione · C. `print(contatore)` soltanto · D. Eliminare la condizione  
    **Corretta: A.**

### Prova pratica — Ripara il nastro

**Consegna:** realizzare due ripetizioni: un `for` che stampa gli identificativi da 1 a N inclusi usando `range()`, e un `while` che conta da 1 a N aggiornando il contatore. N è fornito dal runner.

**Criteri obbligatori:**
- il for produce esattamente N valori nell'ordine richiesto;
- il giocatore gestisce correttamente l'estremo finale di `range()`;
- il while aggiorna il contatore;
- il while termina per tutti i casi validi;
- output del for e del while coerente.

**Casi nascosti:** N = 1, 3 e 5. Timeout obbligatorio per proteggere il runner. Un ciclo che supera il limite temporale fallisce la prova e genera recupero specifico.  
**Lacune:** off-by-one, limite finale incluso per errore, contatore non aggiornato, contatore azzerato nel ciclo.

---

## 12. Diagnostica Tappa 9 — Gli scaffali organizzati

**Obiettivo:** creare e manipolare liste, usare indici, aggiungere elementi, contarli e attraversarli.

### Quesiti — 10 punti

1. Quali parentesi delimitano una lista Python?  
   A. Tonde · B. Quadre · C. Graffe · D. Virgolette  
   **Corretta: B.**
2. Qual è l'indice del primo elemento?  
   A. 1 · B. 0 · C. -1 soltanto · D. 2  
   **Corretta: B.**
3. In `["Pane", "Latte", "Mele"]`, che cosa restituisce `prodotti[1]`?  
   A. Pane · B. Latte · C. Mele · D. 1  
   **Corretta: B.**
4. Quale istruzione sostituisce il secondo elemento con Yogurt?  
   A. `prodotti[1] = "Yogurt"` · B. `prodotti[2] = "Yogurt"` · C. `append[1]` · D. `len(prodotti)`  
   **Corretta: A.**
5. Quale metodo aggiunge un elemento in fondo alla lista?  
   A. `type()` · B. `append()` · C. `input()` · D. `range()`  
   **Corretta: B.**
6. Che cosa restituisce `len(["A", "B", "C"])`?  
   A. 2 · B. 3 · C. 4 · D. 0  
   **Corretta: B.**
7. Qual è l'ultimo indice di una lista con quattro elementi?  
   A. 4 · B. 3 · C. 2 · D. 5  
   **Corretta: B.**
8. Quale ciclo visita direttamente tutti gli elementi di una lista?  
   A. `for prodotto in prodotti` · B. `if prodotti` · C. `def prodotti` · D. `input prodotti`  
   **Corretta: A.**
9. Perché `prodotti[3] = "Pere"` fallisce se la lista contiene soltanto due elementi?  
   A. Perché l'indice 3 non esiste ancora · B. Perché append è obbligatorio per ogni modifica · C. Perché le liste non accettano testo · D. Perché len restituisce testo  
   **Corretta: A.**
10. Con `prodotti = ["Pane", "Latte"]`, quale istruzione aggiunge `"Mele"` in fondo senza sostituire un elemento esistente?  
    A. `prodotti[2] = "Mele"` · B. `prodotti.append("Mele")` · C. `prodotti[1] = "Mele"` · D. `len(prodotti) = "Mele"`  
    **Corretta: B.**

### Prova pratica — Riordina lo scaffale

**Consegna:** ricevere una lista iniziale; sostituire l'elemento indicato usando l'indice corretto; aggiungere un prodotto in fondo con `append()`; stampare la lunghezza finale e poi ogni elemento in ordine con `for`. Il nome della variabile che contiene la lista è libero: il runner valuta il comportamento, non un identificatore arbitrario.

**Criteri obbligatori:**
- usa correttamente l'indice a partire da zero;
- modifica l'elemento richiesto senza cambiare gli altri;
- usa una chiamata effettiva a `append()`;
- `len()` restituisce la lunghezza corretta;
- il ciclo visita tutti gli elementi nell'ordine corretto.

**Casi nascosti:** liste di lunghezze differenti e indici di modifica differenti, tutti validi e dichiarati dal runner.  
**Lacune:** confusione indice/posizione, indice fuori limite, append assegnato anziché chiamato, ciclo che salta elementi.

---

## 13. Diagnostica Tappa 10 — La macchina confezionatrice

**Obiettivo:** definire e chiamare funzioni, passare argomenti, restituire risultati e riutilizzare la stessa procedura.

### Quesiti — 10 punti

1. Quale parola introduce una definizione di funzione?  
   A. `if` · B. `def` · C. `for` · D. `input`  
   **Corretta: B.**
2. Come si chiama una funzione senza parametri chiamata `saluta`?  
   A. `saluta` · B. `saluta()` · C. `def saluta` · D. `print saluta`  
   **Corretta: B.**
3. In `def totale(prezzo, quantita)`, quali sono i parametri?  
   A. totale · B. prezzo e quantita · C. def · D. Nessuno  
   **Corretta: B.**
4. In `totale(2.5, 3)`, quali sono gli argomenti?  
   A. prezzo e quantita · B. 2.5 e 3 · C. totale · D. def  
   **Corretta: B.**
5. A cosa serve `return`?  
   A. A mostrare sempre un messaggio · B. A restituire un valore al chiamante · C. A ripetere · D. A creare una lista  
   **Corretta: B.**
6. Qual è la differenza fra `print()` e `return`?  
   A. Nessuna · B. print mostra, return restituisce · C. print restituisce, return mostra · D. Entrambi definiscono funzioni  
   **Corretta: B.**
7. Quando viene eseguito il corpo di una funzione?  
   A. Appena viene definita · B. Quando viene chiamata · C. Quando viene commentata · D. Mai  
   **Corretta: B.**
8. Che cosa restituisce implicitamente una funzione che non contiene un return esplicito?  
   A. 0 · B. False · C. None · D. Il valore stampato  
   **Corretta: C.**
9. Quanti argomenti richiede `calcola(a, b, c)` se non sono previsti valori predefiniti?  
   A. 0 · B. 1 · C. 2 · D. 3  
   **Corretta: D.**
10. Qual è il vantaggio principale di una funzione riutilizzabile?  
    A. Eseguire la stessa procedura con dati differenti · B. Evitare ogni test · C. Sostituire le variabili · D. Rendere il codice sempre più lungo  
    **Corretta: A.**

### Prova pratica — Ripara la confezionatrice

**Consegna:** definire `calcola_totale(prezzo, quantita)` che restituisce il prodotto con `return`. Chiamarla almeno tre volte con dati differenti, assegnare i risultati a variabili e stampare un riepilogo.

**Criteri obbligatori:**
- funzione definita con due parametri;
- chiamate effettive con argomenti differenti;
- risultato calcolato a partire dai parametri;
- valore restituito con `return`, non soltanto stampato;
- il chiamante riceve e riutilizza i valori restituiti;
- tutti i casi di test producono risultati corretti, con tolleranza numerica dichiarata per i float.

**Casi nascosti:** tre coppie prezzo/quantità non mostrate prima del tentativo. Il validatore non deve limitarsi a cercare la parola `return`: deve invocare la funzione e verificare i risultati.  
**Lacune:** funzione mai chiamata, parametri/argomenti confusi, print al posto di return, valori codificati, funzione che funziona per un solo input.

---

## 14. Recupero mirato e nuovo tentativo

Al termine di ogni tentativo, il gioco associa gli errori a obiettivi specifici. Non deve assegnare etichette generiche come «non conosci Python».

| Famiglia di errore | Recupero |
|---|---|
| Sintassi e stringhe | Micro-lezione su parentesi, virgolette e commenti; breve esercizio di correzione |
| Variabili e assegnazioni | Traccia visiva del valore associato al nome dopo ogni istruzione |
| Tipi e conversioni | Classificazione di valori e conversioni compatibili/non compatibili |
| Input | Simulazione del flusso input → stringa → conversione → riepilogo |
| Aritmetica | Esempi passo-passo su operatori, parentesi e precedenza |
| Confronti | Tabella con valore, operatore, soglia e risultato booleano |
| Condizioni | Diagramma dei rami con test sotto/sulla/sopra soglia |
| Cicli | Traccia delle iterazioni, contatore, limite e condizione di uscita |
| Liste | Mappa indici-elementi prima e dopo modifica/append |
| Funzioni | Traccia chiamata → argomenti → parametri → return → chiamante |

Il nuovo tentativo deve:
- usare 10 domande diverse o varianti equivalenti non viste;
- mantenere la soglia 9/10;
- proporre una prova pratica con dati nuovi;
- ripetere soltanto gli obiettivi non dimostrati, senza abbassare lo standard;
- non sottrarre XP, oggetti o progressi.

## 15. Requisiti per la futura banca di domande

Il nucleo minimo di questo documento contiene 100 quesiti (10 per tappa). Prima della produzione servono ulteriori varianti per evitare che la diagnostica diventi memorizzazione delle risposte.

Per ogni domanda della banca definitiva memorizzare:
- identificativo stabile;
- tappa e obiettivo didattico;
- prerequisiti;
- testo localizzabile;
- tipo di risposta e opzioni, se presenti;
- risposta corretta o regola di valutazione;
- spiegazione;
- misconception associata;
- difficoltà e versione;
- eventuale codice/input di test;
- lingua e verifica di equivalenza IT/EN.

La generazione tramite IA può proporre varianti, ma queste devono essere validate e sottoposte a test automatici prima di entrare nella banca attiva. L'IA non deve decidere da sola il superamento.

## 16. Requisiti per il runner pratico

Le prove pratiche richiedono un runner Python affidabile e isolato. Prima dell'integrazione nel gioco occorre specificare e testare:
- input simulato e ripetibile per la Tappa 4;
- cattura dell'output standard;
- confronto esatto per testo e confronto numerico con tolleranza dichiarata per float;
- esecuzione su più casi nascosti;
- timeout e interruzione sicura dei cicli non terminanti;
- limiti di memoria e CPU;
- isolamento da rete, file host e processi esterni;
- messaggi d'errore comprensibili;
- versionamento dei test per non invalidare i progressi già acquisiti.

**Regola anti-falsi-negativi:** non imporre nomi di variabili o disposizione delle righe quando non sono parte dell'obiettivo. **Regola anti-falsi-positivi:** non assegnare la competenza perché il codice contiene una parola chiave; eseguire il codice e verificare i risultati con dati differenti.

## 17. Casi di test del sistema di progressione

| Scenario | Quiz | Pratica | Esito atteso |
|---|---:|---|---|
| A | 10/10 | Superata | Diagnostica superata |
| B | 9/10 | Superata | Diagnostica superata |
| C | 8/10 | Superata | Diagnostica non superata |
| D | 10/10 | Fallita | Diagnostica non superata |
| E | 9/10 | Timeout | Diagnostica non superata |
| F | 10/10 | Superata, ma prerequisito precedente mancante | Tappa bloccata; recuperare il prerequisito |
| G | 0/10 | Non eseguita | Recupero didattico |
| H | Nuovo tentativo 9/10 | Superata con dati nuovi | Diagnostica superata, mini-Boss ancora obbligatorio |

## 18. Controlli di qualità prima dell'approvazione

- [ ] Ogni domanda misura un obiettivo dichiarato nella relativa tappa.
- [ ] Ogni set contiene esattamente 10 domande e una sola risposta corretta, quando a scelta multipla.
- [ ] Le domande non richiedono sintassi non ancora insegnata.
- [ ] Le prove pratiche coprono le abilità operative essenziali.
- [ ] I test nascosti variano i dati e impediscono soluzioni codificate.
- [ ] Le soglie 9/10 e pratica superata sono applicate separatamente.
- [ ] I prerequisiti sono verificati prima di ogni diagnostica.
- [ ] Il mini-Boss resta obbligatorio dopo la diagnostica superata.
- [ ] Il recupero usa varianti non viste e non riduce lo standard.
- [ ] Le prove del runner sono eseguite in ambiente isolato.
- [ ] È prevista equivalenza didattica inglese/italiano.
- [ ] Il syllabus e le dieci tappe sono approvati prima dell'implementazione.

## 19. Esito della revisione critica

La revisione ha individuato e corretto questi punti:
- **Tappa 1, quesito 3:** la formulazione iniziale chiedeva quale riga fosse “sintatticamente corretta”, ma anche `Print("Riso")` è sintatticamente analizzabile; ora si verifica il richiamo corretto della funzione incorporata `print`.
- **Tappa 3, prova pratica:** era richiesto di riconoscere `bool`, ma non erano garantiti test per entrambi i valori; ora il runner deve verificare sia `True` sia `False`.
- **Tappa 5, prova pratica:** “resto del budget” e divisione intera erano interpretabili in più modi; ora sono specificate le quattro formule e il significato dei risultati.
- **Tappa 7, prova pratica:** le fasce di scorta erano indefinite; ora le soglie e i casi di test sono espliciti.
- **Tappa 7, quesito 10:** la formulazione mescolava errore di indentazione e comportamento logico inatteso; ora misura l'errore sintattico di indentazione.
- **Tappa 9, prova pratica:** è stato chiarito che il nome della variabile lista non è vincolante, mentre `append()` resta richiesto perché è l'abilità specifica della tappa.

### Limiti ancora aperti prima della produzione
1. **Banca insufficiente:** il documento contiene soltanto 10 domande per tappa. Non è possibile garantire tentativi successivi senza ripetizioni finché non vengono create e validate varianti equivalenti. La selezione casuale da una banca più ampia è un requisito futuro, non una capacità già disponibile.
2. **Copertura e bilanciamento:** serve una matrice domanda-obiettivo e una verifica indipendente che ogni domanda abbia una sola risposta corretta.
3. **Prove pratiche:** i criteri sono più precisi, ma il validatore non è implementato né testato. Deve accettare soluzioni equivalenti e non basarsi sulla ricerca di parole nel codice.
4. **Contratto del runner:** vanno definiti input, dati iniziali, output atteso, timeout, limiti di risorse e tolleranza numerica per i float.
5. **Sicurezza:** l'isolamento del codice è bloccante; non basta eseguire il codice in un normale processo client/server senza sandbox adeguata.
6. **Prerequisiti adattivi:** le evidenze di padronanza devono essere versionate. Modifiche future ai criteri non devono cancellare automaticamente progressi validamente acquisiti.
7. **Equivalenza linguistica:** la versione inglese non è stata prodotta né confrontata per equivalenza didattica.

## 20. Stato e decisioni aperte

Questo documento definisce una prima specifica completa delle diagnostiche, ma **non dichiara le diagnostiche pronte per la produzione**.

Restano da validare:
1. adeguatezza didattica delle 100 domande;
2. qualità e robustezza delle prove pratiche;
3. numero di varianti da mantenere nella banca definitiva;
4. modalità di esecuzione e isolamento del runner;
5. approvazione complessiva del syllabus e delle tappe;
6. equivalenza inglese/italiano.

Nessuna lezione è stata implementata nel gioco. Nessun asset o file di codice del gioco è stato modificato.
