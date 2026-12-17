# CODE QUEST 2.0 — Tappa 6: Il controllo qualità dei prezzi

**Stato:** proposta didattica dettagliata, da validare  
**Percorso:** Python — Livello 1 — Nerd — Supermercato  
**Prerequisiti:** tappe 1–5  
**Syllabus di riferimento:** `docs/SYLLABUS_PYTHON_LIVELLO_1.md`

> Documento di progettazione. Non modifica la Project Bible, la grafica, gli asset o il codice del gioco.

## 1. Obiettivi didattici

Al termine il giocatore deve saper:
- usare ==, !=, >, <, >= e <=.
- interpretare i risultati True e False.
- distinguere assegnazione = e confronto ==.
- confrontare prezzi, quantità e soglie.

**Fuori ambito:** argomenti successivi non ancora spiegati. Gli esercizi non devono richiedere sintassi futura.

## 2. Scenario narrativo

Il controllo qualità segnala prezzi regolari come errori e lascia passare valori fuori soglia. Il giocatore deve capire quali confronti sono veri e quali falsi.

**Dialogo iniziale:**
- Addetto: «Il sistema continua a sbagliare i calcoli!»
- Nerd: «Non correggiamo a tentativi: isoliamo la regola e controlliamo i risultati.»
- Mentore Nerd: «Applica il concetto nuovo, poi verifica con un caso di prova.»

## 3. Lezione interattiva

### 3.1 I confronti producono un booleano

~~~python
prezzo = 2.50
print(prezzo > 2.00)
print(prezzo < 2.00)
~~~

**Output atteso:**

~~~text
True
False
~~~

Un confronto non restituisce il testo 'vero' o 'falso': restituisce un valore bool, True oppure False.

### 3.2 Uguaglianza e differenza

~~~python
quantita = 10
print(quantita == 10)
print(quantita != 5)
~~~

**Output atteso:**

~~~text
True
True
~~~

== verifica se due valori sono uguali. != verifica se sono diversi. Un solo = assegna un valore.

### 3.3 Maggiore e minore

~~~python
prezzo = 3.20
print(prezzo > 3.00)
print(prezzo <= 3.20)
~~~

**Output atteso:**

~~~text
True
True
~~~

> e < esprimono confronti stretti; >= e <= includono anche l'uguaglianza.

### 3.4 Confronti di soglia

~~~python
scorta = 8
soglia = 5
controllo = scorta >= soglia
print(controllo)
~~~

**Output atteso:**

~~~text
True
~~~

Il risultato del confronto può essere assegnato a una variabile booleana e riutilizzato.

## 4. Laboratorio

### Laboratorio A — Guidato: Guidato — Prezzo sotto soglia

**Consegna:** Confronta prezzo 1.80 con soglia 2.00 usando < e stampa il risultato.

**Soluzione di riferimento:**

~~~python
prezzo = 1.80
soglia = 2.00
print(prezzo < soglia)
~~~

**Output atteso:**

~~~text
True
~~~

### Laboratorio B — Semi-guidato: Semi-guidato — Quantità minima

**Consegna:** Verifica se una scorta di 12 unità raggiunge la soglia minima di 12 usando >=.

**Soluzione di riferimento:**

~~~python
scorta = 12
soglia = 12
sufficiente = scorta >= soglia
print(sufficiente)
~~~

**Output atteso:**

~~~text
True
~~~

### Laboratorio C — Autonomo: Autonomo — Verifica prezzo e quantità

**Consegna:** Crea due confronti separati: prezzo 4.50 diverso da 5.00; quantità 3 minore o uguale a 3. Stampa entrambi i booleani.

**Soluzione di riferimento:**

~~~python
prezzo = 4.50
prezzo_riferimento = 5.00
quantita = 3
print(prezzo != prezzo_riferimento)
print(quantita <= 3)
~~~

**Output atteso:**

~~~text
True
True
~~~

**Valutazione dei laboratori:** esecuzione senza errori, risultato atteso, uso del concetto richiesto e assenza di scorciatoie con valori codificati quando la consegna richiede un calcolo.

## 5. Debugging guidato

### Errore 1 — Usato = al posto di ==

Codice difettoso:

~~~python
quantita = 5
print(quantita = 5)
~~~

- **Indizio:** Per confrontare due valori servono due simboli di uguale.
- **Correzione:**

~~~python
quantita = 5
print(quantita == 5)
~~~

### Errore 2 — Confronto invertito

Codice difettoso:

~~~python
prezzo = 4.00
print(prezzo < 3.00)
~~~

- **Indizio:** Il prezzo è maggiore, non minore, di 3.00.
- **Correzione:**

~~~python
prezzo = 4.00
print(prezzo > 3.00)
~~~

### Errore 3 — Soglia esclusiva anziché inclusiva

Codice difettoso:

~~~python
scorta = 5
print(scorta > 5)
~~~

- **Indizio:** Se anche il valore uguale a 5 deve essere accettato, scegli >=.
- **Correzione:**

~~~python
scorta = 5
print(scorta >= 5)
~~~

### Errore 4 — Testo invece del booleano

Codice difettoso:

~~~python
esito = "True"
print(type(esito))
~~~

- **Indizio:** Le virgolette trasformano True in testo. Il booleano non ha virgolette.
- **Correzione:**

~~~python
esito = True
print(type(esito))
~~~

Dopo la spiegazione, proporre un caso equivalente con valori diversi. Il giocatore deve correggerlo senza limitarsi a copiare.

## 6. Mini-test — versione A

**10 domande, 1 punto ciascuna. Soglia: 9/10.** Una domanda alla volta; feedback esplicativo dopo ogni risposta.

### Domanda 1 — Quale operatore verifica l'uguaglianza?

A. = · B. == · C. != · D. >

**Corretta:** B.  
**Spiegazione:** == confronta due valori.

### Domanda 2 — Quale operatore verifica che due valori siano diversi?

A. != · B. = · C. <= · D. <

**Corretta:** A.  
**Spiegazione:** != significa diverso.

### Domanda 3 — Quanto vale 5 > 3?

A. False · B. True · C. 5 · D. 3

**Corretta:** B.  
**Spiegazione:** Cinque è maggiore di tre.

### Domanda 4 — Quanto vale 4 < 2?

A. True · B. False · C. 2 · D. 4

**Corretta:** B.  
**Spiegazione:** Quattro non è minore di due.

### Domanda 5 — Che cosa restituisce un confronto?

A. Sempre una stringa · B. Un bool · C. Una lista · D. Un float

**Corretta:** B.  
**Spiegazione:** I confronti producono True o False.

### Domanda 6 — Quale confronto include l'uguaglianza?

A. > · B. < · C. >= · D. !=

**Corretta:** C.  
**Spiegazione:** >= significa maggiore o uguale.

### Domanda 7 — Qual è la differenza tra = e ==?

A. Nessuna · B. = assegna, == confronta · C. = confronta, == assegna · D. == stampa

**Corretta:** B.  
**Spiegazione:** L'assegnazione usa un uguale, il confronto due.

### Domanda 8 — Quanto vale 7 != 7?

A. True · B. False · C. 7 · D. Errore

**Corretta:** B.  
**Spiegazione:** I due valori sono uguali, quindi non sono diversi.

### Domanda 9 — Quanto vale 3 <= 3?

A. False · B. True · C. 6 · D. 0

**Corretta:** B.  
**Spiegazione:** <= include l'uguaglianza.

### Domanda 10 — Quale espressione verifica che il prezzo sia almeno 2.50?

A. prezzo < 2.50 · B. prezzo >= 2.50 · C. prezzo != 2.50 · D. prezzo = 2.50

**Corretta:** B.  
**Spiegazione:** Almeno significa maggiore o uguale.

## 7. Mini-test — versione B per il recupero

La versione B è un set alternativo, da usare dopo un ripasso mirato e non nello stesso tentativo della versione A.

### Domanda 1 — Quale simbolo assegna un valore?

A. == · B. = · C. != · D. <

**Corretta:** B.  
**Spiegazione:** Un solo uguale assegna.

### Domanda 2 — Quale simbolo significa minore o uguale?

A. <= · B. >= · C. == · D. !=

**Corretta:** A.  
**Spiegazione:** <= include valori minori e uguali.

### Domanda 3 — Quanto vale 9 < 12?

A. False · B. True · C. 9 · D. 12

**Corretta:** B.  
**Spiegazione:** Nove è minore di dodici.

### Domanda 4 — Quanto vale 6 >= 6?

A. False · B. True · C. 0 · D. 12

**Corretta:** B.  
**Spiegazione:** Il simbolo >= include l'uguaglianza.

### Domanda 5 — Qual è il tipo di (2 == 2)?

A. str · B. int · C. bool · D. float

**Corretta:** C.  
**Spiegazione:** Il confronto restituisce un booleano.

### Domanda 6 — Quanto vale 10 != 8?

A. False · B. True · C. 18 · D. 2

**Corretta:** B.  
**Spiegazione:** Dieci e otto sono diversi.

### Domanda 7 — Quale espressione verifica prezzo strettamente inferiore a 4?

A. prezzo <= 4 · B. prezzo < 4 · C. prezzo >= 4 · D. prezzo == 4

**Corretta:** B.  
**Spiegazione:** Strettamente inferiore esclude 4.

### Domanda 8 — Quanto vale 5 == 4?

A. True · B. False · C. 9 · D. Errore

**Corretta:** B.  
**Spiegazione:** Cinque non è uguale a quattro.

### Domanda 9 — Quale operatore include il valore di soglia minima?

A. > · B. >= · C. != · D. ==

**Corretta:** B.  
**Spiegazione:** >= accetta anche il valore esattamente uguale.

### Domanda 10 — Quale valore può essere assegnato a esito dopo un confronto?

A. Solo testo · B. True o False · C. Solo numeri · D. Solo liste

**Corretta:** B.  
**Spiegazione:** Un confronto produce un valore booleano.

## 8. Mini-Boss — L'Ispettore dei Prezzi

**Sblocco:** soltanto dopo il superamento del mini-test con almeno 9/10 e l'acquisizione dell'oggetto-conoscenza **Calibro Logico**.

### Situazione

L'Ispettore respinge le scorte che raggiungono esattamente la soglia minima. Il controllo usa un confronto troppo restrittivo: considera sufficiente soltanto una quantità strettamente superiore alla soglia.

### Codice difettoso

```python
scorta = 12
soglia_minima = 12

sufficiente = scorta > soglia_minima
print(sufficiente)
```

### Consegna

Correggi il confronto affinché una scorta sia considerata sufficiente anche quando è esattamente uguale alla soglia. Non sostituire il risultato con True o False: deve essere il confronto a produrlo.

### Risultato atteso per i dati iniziali

```text
True
```

### Casi di prova

| Caso | Scorta | Soglia | Risultato atteso |
|---|---:|---:|---|
| A — uguale | 12 | 12 | True |
| B — superiore | 15 | 12 | True |
| C — inferiore | 9 | 12 | False |

### Valutazione deterministica

La vittoria richiede tutti i criteri:
- il programma termina senza errori;
- il risultato è prodotto da un operatore di confronto;
- il caso di uguaglianza è accettato;
- il caso superiore è accettato;
- il caso inferiore è rifiutato;
- cambiando i dati di prova il programma continua a comportarsi correttamente.

### Recupero

- Il caso uguale fallisce: richiamare la differenza tra > e >=.
- Il caso inferiore viene accettato: chiedere di osservare il verso del confronto.
- Il risultato è scritto direttamente: ricordare che deve derivare dal confronto.

Dopo la spiegazione, proporre tre nuovi valori. Nessuna perdita di XP, oggetti o progressi.

**Ricompensa:** oggetto-conoscenza **Calibro Logico**; XP da definire nel bilanciamento generale; sblocco della tappa successiva.

## 9. Verifiche per l'implementazione

1. Eseguire ogni esempio e confrontare il risultato con l'output dichiarato.
2. Verificare tutte le soluzioni dei laboratori su più dati.
3. Controllare che ogni mini-test abbia esattamente 10 domande.
4. Verificare una sola risposta corretta per domanda.
5. Confermare che 9/10 superi e 8/10 non superi.
6. Verificare che il mini-Boss sia bloccato prima del test superato.
7. Verificare che il fallimento non sottragga XP, oggetti o progressi.
8. Verificare che il recupero utilizzi il set B.
9. Eseguire i casi del Boss in un ambiente isolato e ripetibile.
10. Verificare l'equivalenza inglese prima della pubblicazione.

## 10. Decisioni ancora da validare

Durata, XP, nomenclatura definitiva delle ricompense, bilanciamento e approvazione complessiva del syllabus restano da validare. L'implementazione nel gioco e i test nell'interprete integrato non sono dichiarati completati da questo documento.
