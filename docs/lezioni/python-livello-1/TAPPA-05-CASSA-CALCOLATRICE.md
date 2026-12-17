# CODE QUEST 2.0 — Tappa 5: La cassa calcolatrice

**Stato:** proposta didattica dettagliata, da validare  
**Percorso:** Python — Livello 1 — Nerd — Supermercato  
**Prerequisiti:** tappe 1–4  
**Syllabus di riferimento:** `docs/SYLLABUS_PYTHON_LIVELLO_1.md`

> Documento di progettazione. Non modifica la Project Bible, la grafica, gli asset o il codice del gioco.

## 1. Obiettivi didattici

Al termine il giocatore deve saper:
- usare +, -, *, /, // e % nei casi spiegati.
- calcolare il totale di più unità e il resto di un budget.
- usare parentesi per rendere esplicito l'ordine dei calcoli.
- riconoscere la precedenza tra parentesi, moltiplicazione/divisione e addizione/sottrazione.
- distinguere divisione normale, intera e resto.

**Fuori ambito:** argomenti successivi non ancora spiegati. Gli esercizi non devono richiedere sintassi futura.

## 2. Scenario narrativo

La cassa applica formule sbagliate: moltiplica dopo aver sommato, confonde il resto del budget con il resto della divisione e stampa scontrini errati.

**Dialogo iniziale:**
- Addetto: «Il sistema continua a sbagliare i calcoli!»
- Nerd: «Non correggiamo a tentativi: isoliamo la regola e controlliamo i risultati.»
- Mentore Nerd: «Applica il concetto nuovo, poi verifica con un caso di prova.»

## 3. Lezione interattiva

### 3.1 Addizione e sottrazione

~~~python
prezzo = 2.50
sconto = 0.50
prezzo_finale = prezzo - sconto
print(prezzo_finale)
~~~

**Output atteso:**

~~~text
2.0
~~~

Il simbolo + somma; - sottrae. Il risultato dipende dai valori coinvolti.

### 3.2 Moltiplicazione e divisione

~~~python
prezzo = 1.80
quantita = 3
totale = prezzo * quantita
quota = totale / 2
print(totale)
print(quota)
~~~

**Output atteso:**

~~~text
5.4
2.7
~~~

* moltiplica e / divide. La divisione normale produce un valore float anche quando il risultato è intero.

### 3.3 Divisione intera e resto

~~~python
confezioni = 17
per_scaffale = 5
scaffali_completi = confezioni // per_scaffale
avanzi = confezioni % per_scaffale
print(scaffali_completi)
print(avanzi)
~~~

**Output atteso:**

~~~text
3
2
~~~

// restituisce il quoziente intero; % restituisce il resto della divisione. Non sono intercambiabili.

### 3.4 Precedenza e parentesi

~~~python
risultato = 2 + 3 * 4
risultato_con_parentesi = (2 + 3) * 4
print(risultato)
print(risultato_con_parentesi)
~~~

**Output atteso:**

~~~text
14
20
~~~

Prima si calcolano le parentesi, poi moltiplicazioni e divisioni, infine addizioni e sottrazioni. Le parentesi rendono leggibile la formula.

## 4. Laboratorio

### Laboratorio A — Guidato: Guidato — Totale di un prodotto

**Consegna:** Calcola il costo di 4 confezioni da 1.75 euro usando una variabile per prezzo, una per quantità e una per totale.

**Soluzione di riferimento:**

~~~python
prezzo = 1.75
quantita = 4
totale = prezzo * quantita
print(totale)
~~~

**Output atteso:**

~~~text
7.0
~~~

### Laboratorio B — Semi-guidato: Semi-guidato — Budget e resto

**Consegna:** Con budget 20.00 e spesa 13.50, calcola quanto denaro resta. Usa la sottrazione, non il modulo.

**Soluzione di riferimento:**

~~~python
budget = 20.00
spesa = 13.50
resto = budget - spesa
print(resto)
~~~

**Output atteso:**

~~~text
6.5
~~~

### Laboratorio C — Autonomo: Autonomo — Scontrino di due prodotti

**Consegna:** Calcola il totale di 3 succhi da 1.20 e 2 pani da 1.50. Somma i due subtotali e stampa il totale. I valori devono stare in variabili.

**Soluzione di riferimento:**

~~~python
prezzo_succo = 1.20
quantita_succo = 3
prezzo_pane = 1.50
quantita_pane = 2
subtotale_succo = prezzo_succo * quantita_succo
subtotale_pane = prezzo_pane * quantita_pane
totale = subtotale_succo + subtotale_pane
print(totale)
~~~

**Output atteso:**

~~~text
6.6
~~~

**Valutazione dei laboratori:** esecuzione senza errori, risultato atteso, uso del concetto richiesto e assenza di scorciatoie con valori codificati quando la consegna richiede un calcolo.

## 5. Debugging guidato

### Errore 1 — Somma al posto della moltiplicazione

Codice difettoso:

~~~python
totale = 2.00 + 4
~~~

- **Indizio:** Il prezzo unitario va moltiplicato per il numero di confezioni.
- **Correzione:**

~~~python
totale = 2.00 * 4
~~~

### Errore 2 — Formula senza parentesi

Codice difettoso:

~~~python
totale = 10 + 2 * 3
~~~

- **Indizio:** Vuoi applicare prima lo sconto di 2 al prezzo 10 e poi moltiplicare per 3? Raggruppa la sottrazione.
- **Correzione:**

~~~python
totale = (10 - 2) * 3
~~~

### Errore 3 — Divisione intera confusa con divisione normale

Codice difettoso:

~~~python
quota = 17 / 5
~~~

- **Indizio:** La divisione normale restituisce 3.4. Per il numero di gruppi completi usa //.
- **Correzione:**

~~~python
quota = 17 // 5
~~~

### Errore 4 — Resto calcolato con sottrazione errata

Codice difettoso:

~~~python
avanzo = 17 - 5
~~~

- **Indizio:** Vuoi sapere ciò che resta dopo aver formato tutti i gruppi completi da 5. Usa l'operatore modulo.
- **Correzione:**

~~~python
avanzo = 17 % 5
~~~

Dopo la spiegazione, proporre un caso equivalente con valori diversi. Il giocatore deve correggerlo senza limitarsi a copiare.

## 6. Mini-test — versione A

**10 domande, 1 punto ciascuna. Soglia: 9/10.** Una domanda alla volta; feedback esplicativo dopo ogni risposta.

### Domanda 1 — Quale operatore esegue una moltiplicazione?

A. + · B. * · C. / · D. %

**Corretta:** B.  
**Spiegazione:** L'asterisco moltiplica.

### Domanda 2 — Quanto vale 8 + 3?

A. 5 · B. 11 · C. 24 · D. 83

**Corretta:** B.  
**Spiegazione:** L'addizione somma i due valori.

### Domanda 3 — Quanto vale 4 * 3?

A. 7 · B. 12 · C. 1 · D. 43

**Corretta:** B.  
**Spiegazione:** Quattro gruppi da tre fanno dodici.

### Domanda 4 — Quanto vale 12 / 4?

A. 3.0 · B. 8 · C. 48 · D. 0

**Corretta:** A.  
**Spiegazione:** La divisione normale restituisce un valore float.

### Domanda 5 — Che cosa restituisce 17 // 5?

A. 3 · B. 2 · C. 3.4 · D. 5

**Corretta:** A.  
**Spiegazione:** La divisione intera restituisce il quoziente intero.

### Domanda 6 — Che cosa restituisce 17 % 5?

A. 3 · B. 2 · C. 3.4 · D. 5

**Corretta:** B.  
**Spiegazione:** Il modulo restituisce il resto, cioè 2.

### Domanda 7 — Qual è il risultato di 2 + 3 * 4?

A. 20 · B. 14 · C. 24 · D. 9

**Corretta:** B.  
**Spiegazione:** La moltiplicazione ha precedenza sull'addizione.

### Domanda 8 — Qual è il risultato di (2 + 3) * 4?

A. 14 · B. 20 · C. 24 · D. 9

**Corretta:** B.  
**Spiegazione:** Le parentesi vengono calcolate prima.

### Domanda 9 — Quale formula calcola 5 articoli da 2 euro?

A. 2 + 5 · B. 2 * 5 · C. 5 / 2 · D. 2 % 5

**Corretta:** B.  
**Spiegazione:** Prezzo unitario per quantità.

### Domanda 10 — Budget 15, spesa 9: quale formula calcola il denaro rimasto?

A. 15 + 9 · B. 15 * 9 · C. 15 - 9 · D. 15 % 9

**Corretta:** C.  
**Spiegazione:** Il denaro residuo è la differenza tra budget e spesa.

## 7. Mini-test — versione B per il recupero

La versione B è un set alternativo, da usare dopo un ripasso mirato e non nello stesso tentativo della versione A.

### Domanda 1 — Quale simbolo divide normalmente?

A. / · B. * · C. + · D. %

**Corretta:** A.  
**Spiegazione:** La barra esegue la divisione normale.

### Domanda 2 — Quanto vale 9 - 4?

A. 13 · B. 5 · C. 36 · D. 2

**Corretta:** B.  
**Spiegazione:** La sottrazione calcola la differenza.

### Domanda 3 — Quanto vale 6 * 5?

A. 11 · B. 30 · C. 1 · D. 65

**Corretta:** B.  
**Spiegazione:** Sei per cinque è trenta.

### Domanda 4 — Quanto vale 9 / 2?

A. 4 · B. 4.5 · C. 7 · D. 18

**Corretta:** B.  
**Spiegazione:** La divisione normale produce 4.5.

### Domanda 5 — Quanto vale 19 // 4?

A. 4 · B. 3 · C. 4.75 · D. 5

**Corretta:** A.  
**Spiegazione:** Quattro gruppi completi da quattro.

### Domanda 6 — Quanto vale 19 % 4?

A. 4 · B. 3 · C. 4.75 · D. 5

**Corretta:** B.  
**Spiegazione:** Diciannove diviso quattro lascia resto tre.

### Domanda 7 — Quanto vale 5 + 2 * 3?

A. 21 · B. 11 · C. 15 · D. 10

**Corretta:** B.  
**Spiegazione:** Prima 2 * 3, poi si somma 5.

### Domanda 8 — Quanto vale (5 + 2) * 3?

A. 11 · B. 21 · C. 15 · D. 10

**Corretta:** B.  
**Spiegazione:** Le parentesi impongono di sommare prima.

### Domanda 9 — Quale formula calcola 4 confezioni da 1.50?

A. 4 + 1.50 · B. 4 * 1.50 · C. 4 / 1.50 · D. 4 % 1.50

**Corretta:** B.  
**Spiegazione:** Moltiplica quantità per prezzo.

### Domanda 10 — Budget 30, spesa 18: quale formula calcola il residuo?

A. 30 - 18 · B. 30 + 18 · C. 30 * 18 · D. 30 // 18

**Corretta:** A.  
**Spiegazione:** Si sottrae la spesa dal budget.

## 8. Mini-Boss — Il Totale Fantasma

**Sblocco:** soltanto dopo il superamento del mini-test con almeno 9/10 e l'acquisizione dell'oggetto-conoscenza **Calcolatrice di Cassa**.

### Situazione

La cassa somma il prezzo alla quantità invece di moltiplicarli. Inoltre il calcolo del resto del budget è stato scritto con l'operatore sbagliato. Il Direttore chiede al Nerd di riparare entrambe le formule.

### Codice difettoso

```python
prezzo_unitario = 2.50
quantita = 4
budget = 20.00
spesa = 13.50

totale = prezzo_unitario + quantita
resto_budget = budget % spesa

print(totale)
print(resto_budget)
```

### Consegna

Correggi le due formule senza sostituire i calcoli con risultati già scritti. Il totale deve usare prezzo unitario e quantità; il denaro residuo deve essere calcolato sottraendo la spesa dal budget.

### Risultato atteso per i dati iniziali

```text
10.0
6.5
```

### Casi di prova

| Caso | Prezzo | Quantità | Budget | Spesa | Totale atteso | Resto atteso |
|---|---:|---:|---:|---:|---:|---:|
| A | 2.50 | 4 | 20.00 | 13.50 | 10.0 | 6.5 |
| B | 1.20 | 3 | 10.00 | 4.00 | 3.6 | 6.0 |
| C | 3.00 | 2 | 15.00 | 7.50 | 6.0 | 7.5 |

### Valutazione deterministica

La vittoria richiede tutti i criteri:
- il programma termina senza errori;
- il totale è calcolato con una moltiplicazione tra prezzo e quantità;
- il resto del budget è calcolato con una sottrazione;
- tutti e tre i casi producono valori numerici corretti;
- il programma usa le variabili fornite e non risultati fissi.

Per i numeri decimali il runner confronta valori numerici con una tolleranza definita, non stringhe formattate in modo rigido.

### Recupero

- Totale errato: indizio sulla differenza tra sommare e moltiplicare.
- Resto errato: indizio sul significato di sottrazione e modulo.
- Un solo caso fallito: mostrare i dati del caso e il primo risultato divergente.

Dopo la spiegazione, proporre un nuovo set di valori. Nessuna perdita di XP, oggetti o progressi.

**Ricompensa:** oggetto-conoscenza **Calcolatrice di Cassa**; XP da definire nel bilanciamento generale; sblocco della tappa successiva.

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
