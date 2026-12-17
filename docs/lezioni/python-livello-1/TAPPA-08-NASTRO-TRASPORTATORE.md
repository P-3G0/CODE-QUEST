# CODE QUEST 2.0 — Tappa 8: Il nastro trasportatore infinito

**Stato:** proposta didattica dettagliata, da validare  
**Percorso:** Python — Livello 1 — Nerd — Supermercato  
**Prerequisiti:** tappe 1–7  
**Syllabus di riferimento:** `docs/SYLLABUS_PYTHON_LIVELLO_1.md`

> Documento di progettazione. Non modifica la Project Bible, la grafica, gli asset o il codice del gioco.

## 1. Obiettivi didattici

Al termine il giocatore deve saper:
- riconoscere una ripetizione da automatizzare.
- usare for con range().
- leggere gli estremi di range().
- usare while con condizione di uscita.
- aggiornare la variabile di controllo ed evitare cicli infiniti.

**Fuori ambito:** argomenti successivi non ancora spiegati. Nessun esercizio deve richiedere sintassi futura.

## 2. Scenario narrativo

Il nastro ripete la stessa operazione senza fermarsi oppure salta prodotti. Il giocatore deve programmare ripetizioni controllate.

**Dialogo iniziale:**
- Addetto: «Il reparto non funziona più come dovrebbe!»
- Nerd: «Prima capiamo la regola, poi proviamo il programma con dati controllati.»
- Mentore Nerd: «Ogni soluzione deve produrre un risultato verificabile, non soltanto sembrare corretta.»

## 3. Lezione interattiva

### 3.1 Il ciclo for

~~~python
for numero in range(3):
    print(numero)
~~~

**Output atteso:**

~~~text
0
1
2
~~~

for ripete il blocco per ogni valore della sequenza. range(3) produce 0, 1, 2: il limite finale è escluso.

### 3.2 range con inizio e fine

~~~python
for numero in range(1, 4):
    print(numero)
~~~

**Output atteso:**

~~~text
1
2
3
~~~

range(inizio, fine) parte dall'inizio e si ferma prima del valore finale.

### 3.3 Il ciclo while

~~~python
scatole = 0
while scatole < 3:
    print(scatole)
    scatole = scatole + 1
~~~

**Output atteso:**

~~~text
0
1
2
~~~

while ripete finché la condizione resta vera. Il valore di controllo deve cambiare per poter arrivare alla fine.

### 3.4 Attenzione al ciclo infinito

~~~python
contatore = 1
while contatore <= 3:
    print(contatore)
    contatore = contatore + 1
~~~

**Output atteso:**

~~~text
1
2
3
~~~

Se dimentichi di aggiornare contatore, la condizione può restare sempre vera. Il runtime del gioco deve anche proteggere da esecuzioni senza fine.

## 4. Laboratorio

### Laboratorio A — Guidato: Guidato — Tre etichette

**Consegna:** Usa for e range(3) per stampare tre volte la parola Etichetta.

**Soluzione di riferimento:**

~~~python
for numero in range(3):
    print("Etichetta")
~~~

**Output atteso:**

~~~text
Etichetta
Etichetta
Etichetta
~~~

### Laboratorio B — Semi-guidato: Semi-guidato — Conteggio da 1 a 5

**Consegna:** Completa range per stampare i numeri da 1 a 5 inclusi.

**Soluzione di riferimento:**

~~~python
for numero in range(1, 6):
    print(numero)
~~~

**Output atteso:**

~~~text
1
2
3
4
5
~~~

### Laboratorio C — Autonomo: Autonomo — Nastro delle confezioni

**Consegna:** Usa while per stampare 1, 2, 3, 4. Inizializza il contatore a 1 e incrementalo di 1 nel ciclo.

**Soluzione di riferimento:**

~~~python
contatore = 1
while contatore <= 4:
    print(contatore)
    contatore = contatore + 1
~~~

**Output atteso:**

~~~text
1
2
3
4
~~~

**Criteri di verifica:** esecuzione senza errori, risultato atteso, uso effettivo del concetto studiato e verifica con dati diversi da quelli dell'esempio quando previsto.

## 5. Debugging guidato

### Errore 1 — Limite finale escluso

Codice difettoso:

~~~python
for n in range(1, 5):
    print(n)
~~~

- **Indizio:** Questo codice stampa da 1 a 4. Per includere 5, il limite deve essere 6.
- **Correzione:**

~~~python
for n in range(1, 6):
    print(n)
~~~

### Errore 2 — Contatore non aggiornato

Codice difettoso:

~~~python
n = 1
while n <= 3:
    print(n)
~~~

- **Indizio:** n non cambia mai: la condizione resta vera. Incrementa n nel blocco.
- **Correzione:**

~~~python
n = 1
while n <= 3:
    print(n)
    n = n + 1
~~~

### Errore 3 — Aggiornamento fuori dal ciclo

Codice difettoso:

~~~python
n = 1
while n <= 3:
    print(n)
n = n + 1
~~~

- **Indizio:** L'incremento è fuori dal blocco e viene eseguito solo dopo il ciclo. Indentalo all'interno.
- **Correzione:**

~~~python
n = 1
while n <= 3:
    print(n)
    n = n + 1
~~~

### Errore 4 — Intervallo con un numero in meno

Codice difettoso:

~~~python
for n in range(5):
    print(n)
~~~

- **Indizio:** range(5) parte da zero e non include 5. Se vuoi 1,2,3,4,5 usa range(1,6).
- **Correzione:**

~~~python
for n in range(1, 6):
    print(n)
~~~

Dopo la spiegazione, proporre un caso equivalente con dati diversi. Il giocatore deve correggerlo senza limitarsi a copiare.

## 6. Mini-test — versione A

**10 domande, 1 punto ciascuna. Soglia: 9/10.** Una domanda alla volta, con spiegazione dopo ogni risposta.

### Domanda 1 — Quale parola avvia un ciclo su una sequenza?

A. if · B. for · C. def · D. print

**Corretta:** B.  
**Spiegazione:** for scorre i valori di una sequenza.

### Domanda 2 — Quanti valori produce range(3)?

A. 2 · B. 3 · C. 4 · D. 0

**Corretta:** B.  
**Spiegazione:** Produce 0, 1 e 2.

### Domanda 3 — Qual è l'output di range(1,4) stampato in un for?

A. 1,2,3 · B. 1,2,3,4 · C. 0,1,2,3 · D. 4

**Corretta:** A.  
**Spiegazione:** Il limite finale 4 è escluso.

### Domanda 4 — Quando continua while?

A. Finché la condizione è vera · B. Una volta sola · C. Solo se falsa · D. Mai

**Corretta:** A.  
**Spiegazione:** while ripete il blocco finché la condizione è True.

### Domanda 5 — Che cosa può causare un ciclo infinito?

A. Aggiornare il contatore · B. Non modificare la variabile di controllo · C. Usare print · D. Usare range

**Corretta:** B.  
**Spiegazione:** Se la condizione resta vera, il ciclo non termina.

### Domanda 6 — Quante iterazioni esegue range(2,5)?

A. 2 · B. 3 · C. 4 · D. 5

**Corretta:** B.  
**Spiegazione:** I valori sono 2, 3 e 4.

### Domanda 7 — Quale istruzione incrementa n di uno?

A. n = n + 1 · B. n = 0 · C. print(n) · D. n == 1

**Corretta:** A.  
**Spiegazione:** L'assegnazione aggiorna il contatore.

### Domanda 8 — Dove deve stare l'incremento in un while di conteggio?

A. Nel blocco del ciclo · B. Dopo il programma · C. In un commento · D. Prima dell'inizializzazione

**Corretta:** A.  
**Spiegazione:** Deve essere eseguito a ogni iterazione.

### Domanda 9 — Quale ciclo è adatto a ripetere un numero noto di volte?

A. for con range · B. input · C. if · D. type

**Corretta:** A.  
**Spiegazione:** range definisce un numero di passaggi noto.

### Domanda 10 — Che cosa stampa range(1,3)?

A. 1 e 2 · B. 1,2,3 · C. 0,1,2 · D. solo 3

**Corretta:** A.  
**Spiegazione:** Il limite finale è escluso.

## 7. Mini-test — versione B per il recupero

La versione B è un set alternativo, da usare dopo un ripasso mirato e non nello stesso tentativo della versione A.

### Domanda 1 — Quale ciclo ripete finché una condizione è vera?

A. while · B. if · C. def · D. print

**Corretta:** A.  
**Spiegazione:** while controlla la condizione a ogni iterazione.

### Domanda 2 — Quali valori produce range(4)?

A. 1,2,3,4 · B. 0,1,2,3 · C. 0,1,2,3,4 · D. 4

**Corretta:** B.  
**Spiegazione:** range parte da zero e non include il limite.

### Domanda 3 — Quali valori produce range(2,6)?

A. 2,3,4,5 · B. 2,3,4,5,6 · C. 1,2,3,4,5 · D. 6

**Corretta:** A.  
**Spiegazione:** Parte da 2 e si ferma prima di 6.

### Domanda 4 — Che cosa deve cambiare in un while di conteggio?

A. La condizione · B. La variabile di controllo · C. Il nome del ciclo · D. Il print

**Corretta:** B.  
**Spiegazione:** L'aggiornamento consente alla condizione di diventare falsa.

### Domanda 5 — Quale rischio c'è se manca l'incremento?

A. Ciclo infinito · B. Conversione automatica · C. Lista vuota · D. Nessun rischio

**Corretta:** A.  
**Spiegazione:** La condizione può rimanere sempre vera.

### Domanda 6 — Quale ciclo useresti per stampare 10 numeri?

A. for con range · B. if · C. input · D. type

**Corretta:** A.  
**Spiegazione:** Il numero di iterazioni è noto.

### Domanda 7 — Quante volte gira range(1,4)?

A. 4 · B. 3 · C. 2 · D. 1

**Corretta:** B.  
**Spiegazione:** I valori sono 1, 2, 3.

### Domanda 8 — Dove va print dentro un ciclo?

A. Nel blocco indentato · B. Sempre dopo il ciclo · C. Nel nome range · D. In una stringa

**Corretta:** A.  
**Spiegazione:** L'indentazione lo inserisce nel corpo del ciclo.

### Domanda 9 — Se n parte da 1 e while n < 4 incrementa n, quali numeri stampa?

A. 1,2,3 · B. 1,2,3,4 · C. 0,1,2,3 · D. 4

**Corretta:** A.  
**Spiegazione:** Il ciclo termina quando n raggiunge 4.

### Domanda 10 — Quale affermazione su range(5) è corretta?

A. Include 5 · B. Produce cinque valori da 0 a 4 · C. Produce sei valori · D. Parte da 1

**Corretta:** B.  
**Spiegazione:** range(5) produce 0, 1, 2, 3, 4.

## 8. Mini-Boss — Il Nastro Senza Fine

**Sblocco:** soltanto dopo il superamento del mini-test con almeno 9/10 e l'acquisizione dell'oggetto-conoscenza **Interruttore del Ciclo**.

### Situazione

Il nastro deve contare cinque confezioni, ma il ciclo si ferma troppo presto. Il contatore del secondo nastro, invece, non viene aggiornato e rischia di non terminare.

### Codice difettoso

```python
# Primo nastro: deve contare da inizio_for a limite_for inclusi
inizio_for = 1
limite_for = 5
for numero in range(inizio_for, limite_for + 1):
    print(numero)

# Secondo nastro: deve contare da inizio_while a limite_while
inizio_while = 1
limite_while = 3
contatore = inizio_while
while contatore <= limite_while:
    print(contatore)
    contatore = contatore + 1
```

### Consegna

Correggi entrambi i cicli:
- il ciclo for deve stampare i numeri da 1 a 5 inclusi;
- il ciclo while deve stampare 1, 2 e 3 e poi terminare;
- non sostituire i cicli con righe print() scritte una per una.

### Output atteso

```text
1
2
3
4
5
1
2
3
```

### Casi di prova

Il runner deve sostituire i valori iniziali delle variabili e ripetere il test:
- for: inizio 1, limite finale incluso 4; output 1, 2, 3, 4;
- for: inizio 2, limite finale incluso 6; output 2, 3, 4, 5, 6;
- while: contatore iniziale 1, limite 3; output 1, 2, 3;
- while: contatore iniziale 2, limite 4; output 2, 3, 4.
La soluzione deve usare le variabili iniziali, non numeri fissati direttamente nelle condizioni o in range().

Il runner applica un timeout: un ciclo che non termina viene interrotto e segnalato come fallimento, senza bloccare la sessione.

### Valutazione deterministica

La vittoria richiede tutti i criteri:
- entrambi i tipi di ciclo sono utilizzati;
- gli estremi inclusivi richiesti sono rispettati;
- il contatore del while viene aggiornato nel corpo;
- tutti i casi terminano entro il timeout;
- gli output corrispondono alle sequenze attese.

### Recupero

- Manca l'ultimo numero: indizio sul limite esclusivo di range().
- Il while non termina: indizio sulla variabile che deve cambiare.
- Output duplicato o incompleto: indicare la prima posizione divergente.

Dopo la spiegazione, proporre limiti differenti. Nessuna perdita di XP, oggetti o progressi.

**Ricompensa:** oggetto-conoscenza **Interruttore del Ciclo**; XP da definire nel bilanciamento generale; sblocco della tappa successiva.

## 9. Verifiche per l'implementazione

1. Eseguire ogni esempio e confrontare il risultato con l'output dichiarato.
2. Verificare tutte le soluzioni dei laboratori con più dati.
3. Controllare che ogni mini-test abbia esattamente 10 domande.
4. Verificare una sola risposta corretta per domanda.
5. Confermare che 9/10 superi e 8/10 non superi.
6. Verificare il blocco del mini-Boss prima del superamento del test.
7. Verificare che il fallimento non sottragga XP, oggetti o progressi.
8. Verificare che il recupero utilizzi il set B.
9. Eseguire i casi del Boss in un ambiente isolato e ripetibile.
10. Verificare equivalenza inglese e criteri identici prima della pubblicazione.

## 10. Decisioni ancora da validare

Durata, XP, nomenclatura definitiva delle ricompense, bilanciamento e approvazione complessiva del syllabus restano da validare. L'implementazione nel gioco, la localizzazione effettiva e i test nell'interprete integrato non sono dichiarati completati da questo documento.
