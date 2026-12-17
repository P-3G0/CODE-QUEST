# CODE QUEST 2.0 — Tappa 3: Il reparto dei prodotti misteriosi

**Stato:** proposta didattica dettagliata, da validare  
**Percorso:** Python — Livello 1 — Nerd — Supermercato  
**Prerequisiti:** Tappe 1 e 2: `print()`, testo, commenti, variabili, assegnazione e aggiornamento  
**Syllabus di riferimento:** `docs/SYLLABUS_PYTHON_LIVELLO_1.md`

> Questo documento sviluppa la terza tappa senza considerare approvata l'intera bozza del syllabus. Non autorizza modifiche alla Project Bible, alla grafica, agli asset o al codice del gioco.

---

## 1. Obiettivo didattico

Al termine della tappa il giocatore deve saper:

1. riconoscere i quattro tipi fondamentali introdotti: `str`, `int`, `float` e `bool`;
2. distinguere un testo numerico da un valore numerico;
3. riconoscere stringhe, numeri interi, numeri decimali e valori booleani;
4. usare `type()` per osservare il tipo di un valore;
5. convertire un valore compatibile con `int()`, `float()` e `str()`;
6. scegliere la conversione corretta per una semplice operazione richiesta;
7. riconoscere che una conversione non valida può generare un errore;
8. spiegare perché il testo `"25"` e il numero `25` non sono lo stesso tipo di dato.

**Fuori ambito:** `input()`, gestione delle eccezioni con `try/except`, operatori di confronto, condizioni, cicli, liste, funzioni personalizzate e conversioni implicite. Saranno affrontati nelle tappe successive.

## 2. Scenario narrativo

Nel reparto dei prodotti misteriosi il sistema ha ricevuto dati da tre fornitori. Alcune quantità sono arrivate come numeri, altre come testo; i prezzi sono stati importati in formati differenti e lo stato di disponibilità è rappresentato da valori veri o falsi. Il lettore automatico non riesce più a distinguere i dati.

**Personaggi:** addetta al controllo qualità, Nerd e Mentore Nerd.

**Dialogo iniziale:**

- Addetta: «Il lettore dice che abbiamo 25 confezioni, ma il programma sostiene che “25” non è una quantità!»
- Nerd: «Aspetta… magari quel 25 è arrivato come testo. Sembra un numero, ma Python deve sapere che cosa rappresenta.»
- Mentore Nerd: «Esatto. Prima riconosciamo il tipo di dato, poi scegliamo se e come convertirlo.»

**Problema da risolvere:** classificare i dati dei prodotti e convertire soltanto quelli compatibili, così il sistema può utilizzarli correttamente.

## 3. Lezione interattiva

### 3.1 Perché esistono tipi diversi?

Un programma non tratta tutti i valori nello stesso modo. Il tipo di dato indica a Python che genere di valore sta gestendo.

I quattro tipi introdotti in questa tappa sono:

| Tipo | Significato | Esempio |
|---|---|---|
| `str` | Testo | `"Pasta"` |
| `int` | Numero intero | `12` |
| `float` | Numero con parte decimale | `2.50` |
| `bool` | Valore logico vero/falso | `True`, `False` |

Il Mentore precisa che le virgolette fanno parte della scrittura del testo nel codice, mentre non si usano per scrivere direttamente un numero o un valore booleano.

### 3.2 Il tipo `str`: testo

`str` viene da *string*, cioè stringa di testo.

```python
prodotto = "Pasta"
reparto = "Alimentari"

print(prodotto)
print(reparto)
print(type(prodotto))
```

**Output atteso:**

```text
Pasta
Alimentari
<class 'str'>
```

Il nome del prodotto e il reparto sono informazioni testuali. Anche una sequenza di cifre tra virgolette è testo:

```python
codice = "125"
print(type(codice))
```

**Output atteso:**

```text
<class 'str'>
```

Il codice sembra numerico, ma è stato scritto tra virgolette: Python lo considera testo.

### 3.3 Il tipo `int`: numero intero

`int` rappresenta un numero intero, senza parte decimale.

```python
quantita = 12
print(quantita)
print(type(quantita))
```

**Output atteso:**

```text
12
<class 'int'>
```

Esempi di valori interi: `0`, `7`, `-3`, `125`.

### 3.4 Il tipo `float`: numero decimale

`float` rappresenta un numero che può avere una parte decimale. Nel codice Python si usa il punto, non la virgola, per separare la parte intera da quella decimale.

```python
prezzo = 2.50
temperatura = 4.5

print(prezzo)
print(type(prezzo))
```

**Output atteso:**

```text
2.5
<class 'float'>
```

Python può visualizzare `2.50` come `2.5`: il valore numerico è lo stesso. In questa tappa non si studia ancora la formattazione dei prezzi.

### 3.5 Il tipo `bool`: vero o falso

`bool` rappresenta uno dei due valori logici:

- `True`: vero;
- `False`: falso.

Attenzione: in Python si scrivono con l'iniziale maiuscola e senza virgolette.

```python
disponibile = True
in_scadenza = False

print(disponibile)
print(type(disponibile))
print(in_scadenza)
```

**Output atteso:**

```text
True
<class 'bool'>
False
```

Esempio nel supermercato: `disponibile` indica se il prodotto risulta presente; `in_scadenza` indica se è segnalato come prossimo alla scadenza. In questa tappa i valori vengono assegnati direttamente, senza ancora costruire condizioni.

### 3.6 Scoprire il tipo con `type()`

La funzione integrata `type()` permette di osservare il tipo di un valore.

```python
nome = "Mele"
quantita = 8
prezzo = 1.75
disponibile = True

print(type(nome))
print(type(quantita))
print(type(prezzo))
print(type(disponibile))
```

**Output atteso:**

```text
<class 'str'>
<class 'int'>
<class 'float'>
<class 'bool'>
```

La domanda da ricordare non è «che aspetto ha il valore?», ma «di quale tipo è?».

### 3.7 Convertire un valore con `int()`, `float()` e `str()`

Una conversione cambia il tipo del valore quando la rappresentazione è compatibile.

**Da testo a intero con `int()`:**

```python
quantita_testo = "12"
quantita = int(quantita_testo)

print(quantita)
print(type(quantita))
```

**Output atteso:**

```text
12
<class 'int'>
```

**Da testo a decimale con `float()`:**

```python
prezzo_testo = "2.75"
prezzo = float(prezzo_testo)

print(prezzo)
print(type(prezzo))
```

**Output atteso:**

```text
2.75
<class 'float'>
```

**Da numero a testo con `str()`:**

```python
codice = 125
codice_testo = str(codice)

print(codice_testo)
print(type(codice_testo))
```

**Output atteso:**

```text
125
<class 'str'>
```

La visualizzazione può sembrare uguale, ma il tipo è cambiato: prima `codice` era un intero, poi `codice_testo` è testo.

### 3.8 Una conversione deve essere compatibile

Non ogni testo può essere convertito in numero.

```python
quantita = int("dodici")
```

Questo codice genera un errore perché `"dodici"` non è una rappresentazione numerica intera accettata da `int()`.

Anche `int("3.5")` non è valido: il testo contiene un separatore decimale. Per un numero decimale scritto come testo si usa `float("3.5")`.

```python
prezzo = float("3.5")
print(prezzo)
```

**Output atteso:**

```text
3.5
```

Per ora basta riconoscere che una conversione può fallire. La gestione strutturata degli errori verrà introdotta più avanti, quando sarà stata spiegata.

### 3.9 Esempio svolto completo

```python
# Dati ricevuti dal fornitore
prodotto = "Biscotti"
quantita_importata = "18"
prezzo_importato = "2.40"
disponibile = True

# Conversione dei dati numerici
quantita = int(quantita_importata)
prezzo = float(prezzo_importato)

print(prodotto)
print(quantita)
print(type(quantita))
print(prezzo)
print(type(prezzo))
print(disponibile)
print(type(disponibile))
```

**Output atteso:**

```text
Biscotti
18
<class 'int'>
2.4
<class 'float'>
True
<class 'bool'>
```

Domande guidate:

1. Perché `quantita_importata` è una stringa?
2. Quale conversione trasforma `"18"` in un intero?
3. Perché per `"2.40"` usiamo `float()`?
4. Qual è il tipo di `disponibile`?

Risposte attese: perché il valore è tra virgolette; `int()`; perché contiene una parte decimale; `bool`.

## 4. Laboratorio

### Laboratorio A — Guidato: riconosci i prodotti

**Consegna:** assegna quattro valori alle variabili indicate e stampa il tipo di ciascuno.

Codice iniziale:

```python
prodotto = "Arance"
quantita = 10
prezzo = 1.80
disponibile = True

print(type(prodotto))
print(type(quantita))
print(type(prezzo))
print(type(disponibile))
```

**Output atteso:**

```text
<class 'str'>
<class 'int'>
<class 'float'>
<class 'bool'>
```

Criteri:
- ogni variabile contiene un valore del tipo richiesto;
- sono presenti le quattro chiamate a `type()`;
- il programma termina senza errori;
- i quattro tipi visualizzati corrispondono all'atteso.

### Laboratorio B — Semi-guidato: sistema i dati del fornitore

**Consegna:** il fornitore ha inviato quantità e prezzo come testo. Converti la quantità in intero e il prezzo in decimale, poi stampa i valori e i relativi tipi.

Dati:

- `quantita_testo = "24"`
- `prezzo_testo = "1.65"`

**Soluzione di riferimento:**

```python
quantita_testo = "24"
prezzo_testo = "1.65"

quantita = int(quantita_testo)
prezzo = float(prezzo_testo)

print(quantita)
print(type(quantita))
print(prezzo)
print(type(prezzo))
```

**Output atteso:**

```text
24
<class 'int'>
1.65
<class 'float'>
```

Criteri:
- viene usata `int()` per la quantità;
- viene usata `float()` per il prezzo;
- i valori convertiti hanno il tipo atteso;
- non vengono introdotti input, calcoli o condizioni.

### Laboratorio C — Autonomo: il lettore del reparto

**Consegna:** crea un programma che rappresenti i dati ricevuti per un prodotto e li prepari per il sistema di magazzino.

Dati di prova:

- nome prodotto: `"Detersivo"`
- quantità importata: `"15"`
- prezzo importato: `"3.25"`
- disponibilità: `True`

Il programma deve:
1. memorizzare i quattro dati nelle variabili appropriate;
2. convertire quantità e prezzo;
3. stampare nome, quantità, prezzo e disponibilità;
4. stampare il tipo dei quattro valori finali;
5. includere almeno un commento descrittivo.

**Output atteso:**

```text
Detersivo
15
3.25
True
<class 'str'>
<class 'int'>
<class 'float'>
<class 'bool'>
```

Criteri automatici:
- il programma termina senza errori;
- i valori convertiti sono corretti;
- i quattro tipi finali corrispondono a `str`, `int`, `float` e `bool`;
- l'output coincide con quello atteso;
- è presente un commento nel codice.

## 5. Debugging guidato

### Errore 1 — Il numero è testo

Codice:

```python
quantita = "20"
print(type(quantita))
```

- Primo indizio: «Guarda se il valore è racchiuso tra virgolette.»
- Secondo aiuto: «Le virgolette indicano testo: per ottenere un intero usa la conversione adatta.»
- Soluzione:

```python
quantita = int("20")
print(type(quantita))
```

### Errore 2 — Conversione sbagliata per un decimale

Codice:

```python
prezzo = int("2.75")
```

- Primo indizio: «Il valore contiene un punto decimale.»
- Secondo aiuto: «Per convertire il testo di un numero decimale usa `float()`.»
- Soluzione:

```python
prezzo = float("2.75")
print(prezzo)
```

### Errore 3 — Booleano scritto come testo

Codice:

```python
disponibile = "True"
print(type(disponibile))
```

- Primo indizio: «Controlla le virgolette.»
- Secondo aiuto: «Il valore booleano si scrive senza virgolette.»
- Soluzione:

```python
disponibile = True
print(type(disponibile))
```

### Errore 4 — Testo non convertibile in intero

Codice:

```python
quantita = int("venti")
```

- Primo indizio: «Il contenuto tra virgolette è scritto in lettere.»
- Secondo aiuto: «`int()` può convertire una rappresentazione numerica valida, non la parola italiana.»
- Soluzione possibile:

```python
quantita = int("20")
print(quantita)
```

**Regola del feedback:** prima un indizio, poi una spiegazione più precisa, infine la soluzione. Dopo la soluzione il giocatore affronta un caso analogo con valori differenti.

## 6. Mini-test — versione A

**Regola:** 10 domande, 1 punto ciascuna. Superamento con almeno 9/10. Una domanda alla volta. Le domande verificano soltanto i concetti spiegati in questa tappa e nelle precedenti.

### Domanda 1 — Tipo del testo

Qual è il tipo di dato di `"Pasta"`?

A. `int`  
B. `str`  
C. `float`  
D. `bool`

**Corretta:** B.  
**Spiegazione:** il valore è testo racchiuso tra virgolette.

### Domanda 2 — Numero intero

Quale valore è di tipo `int`?

A. `"8"`  
B. `8.0`  
C. `8`  
D. `"otto"`

**Corretta:** C.  
**Spiegazione:** `8` è un numero intero senza parte decimale.

### Domanda 3 — Numero decimale

Quale tipo viene restituito da `type(2.5)`?

A. `str`  
B. `int`  
C. `float`  
D. `bool`

**Corretta:** C.  
**Spiegazione:** i numeri con parte decimale sono di tipo `float`.

### Domanda 4 — Valore booleano

Quale coppia contiene i due valori booleani di Python?

A. `"True"` e `"False"`  
B. `True` e `False`  
C. `1` e `0`  
D. `Yes` e `No`

**Corretta:** B.  
**Spiegazione:** i valori booleani si scrivono senza virgolette e con iniziale maiuscola.

### Domanda 5 — Uso di type()

Che cosa mostra questo programma?

```python
codice = "45"
print(type(codice))
```

A. `<class 'int'>`  
B. `<class 'float'>`  
C. `<class 'str'>`  
D. `<class 'bool'>`

**Corretta:** C.  
**Spiegazione:** il valore è scritto tra virgolette, quindi è testo.

### Domanda 6 — Conversione in intero

Quale istruzione converte correttamente il testo `"16"` in un intero?

A. `int("16")`  
B. `str("16")`  
C. `bool("16")`  
D. `type("16")`

**Corretta:** A.  
**Spiegazione:** `int()` converte una rappresentazione numerica intera valida in un intero.

### Domanda 7 — Conversione in decimale

Quale istruzione è adatta a convertire il testo `"3.75"` in un numero decimale?

A. `int("3.75")`  
B. `float("3.75")`  
C. `str("3.75")`  
D. `type("3.75")`

**Corretta:** B.  
**Spiegazione:** `float()` converte il testo numerico con parte decimale.

### Domanda 8 — Conversione in testo

Qual è il tipo di `codice_testo`?

```python
codice = 125
codice_testo = str(codice)
print(type(codice_testo))
```

A. `int`  
B. `float`  
C. `bool`  
D. `str`

**Corretta:** D.  
**Spiegazione:** `str()` crea una rappresentazione testuale del valore.

### Domanda 9 — Conversione non valida

Quale istruzione genera un errore di conversione?

A. `int("12")`  
B. `float("2.5")`  
C. `int("dodici")`  
D. `str(12)`

**Corretta:** C.  
**Spiegazione:** la parola `dodici` non è una rappresentazione numerica accettata da `int()`.

### Domanda 10 — Applicazione

Quale programma trasforma la quantità testuale `"9"` in un intero e ne stampa il tipo?

A.
```python
quantita = "9"
print(type(quantita))
```

B.
```python
quantita = int("9")
print(type(quantita))
```

C.
```python
quantita = float("9.5")
print(type(quantita))
```

D.
```python
quantita = str(9)
print(type(quantita))
```

**Corretta:** B.  
**Spiegazione:** `int()` converte il testo in un intero e `type()` permette di verificarlo.

## 7. Mini-test — versione B per il recupero

La versione B è un set alternativo, da usare in un nuovo tentativo dopo il ripasso.

1. **Qual è il tipo di `"Zero"`?**  
   A. `bool` · B. `str` · C. `int` · D. `float`  
   **Corretta:** B. È testo tra virgolette.

2. **Quale valore è un intero?**  
   A. `"14"` · B. `14.0` · C. `14` · D. `"14.0"`  
   **Corretta:** C. È un numero senza parte decimale.

3. **Quale tipo ha il valore `0.75`?**  
   A. `float` · B. `int` · C. `str` · D. `bool`  
   **Corretta:** A. È un numero con parte decimale.

4. **Quale valore è booleano?**  
   A. `"False"` · B. `False` · C. `"No"` · D. `0.0`  
   **Corretta:** B. È il valore booleano scritto senza virgolette.

5. **Che cosa restituisce `type(7)`?**  
   A. `<class 'str'>` · B. `<class 'float'>` · C. `<class 'int'>` · D. `<class 'bool'>`  
   **Corretta:** C. Il valore 7 è un intero.

6. **Quale conversione produce un intero dal testo `"31"`?**  
   A. `float("31")` · B. `int("31")` · C. `str("31")` · D. `type("31")`  
   **Corretta:** B. `int()` converte il testo numerico in intero.

7. **Quale conversione è corretta per il testo `"6.25"`?**  
   A. `int("6.25")` · B. `float("6.25")` · C. `bool("6.25")` · D. `type("6.25")`  
   **Corretta:** B. Il testo contiene una parte decimale.

8. **Qual è il tipo del risultato di `str(42)`?**  
   A. `int` · B. `float` · C. `bool` · D. `str`  
   **Corretta:** D. `str()` restituisce testo.

9. **Quale conversione non riesce?**  
   A. `int("8")` · B. `float("8.2")` · C. `int("otto")` · D. `str(8)`  
   **Corretta:** C. La parola non è un numero scritto in cifre.

10. **Quale codice converte il prezzo testuale `"4.20"` in un `float`?**  
    A. `prezzo = int("4.20")` · B. `prezzo = float("4.20")` · C. `prezzo = str("4.20")` · D. `prezzo = type("4.20")`  
    **Corretta:** B. `float()` è la conversione adatta al testo numerico decimale.

## 8. Mini-Boss — Il Frullatore di Dati

**Sblocco:** soltanto dopo aver superato il mini-test con almeno 9/10 e aver ottenuto l'oggetto-conoscenza della tappa, lo **Scanner dei Tipi**.

### Situazione

Il Frullatore di Dati ha mescolato i cartellini di quattro prodotti. Il sistema non sa più distinguere nomi, quantità, prezzi e disponibilità. Il giocatore deve ricostruire i dati e preparare un riepilogo leggibile.

**Dialogo:**

- Addetta: «Il frullatore ha trasformato tutto in un miscuglio! Non sappiamo più quali dati possiamo usare.»
- Nerd: «Niente panico. Prima identifichiamo il tipo, poi convertiamo quello che serve.»
- Mentore Nerd: «Non basta che un valore sembri un numero: verifica il tipo e scegli la conversione corretta.»

### Sfida

Il terminale mostra il codice incompleto:

```python
# Dati importati
prodotto = "Cereali"
quantita_testo = "12"
prezzo_testo = "2.45"
disponibile = True

# Completa le conversioni
quantita = ______
prezzo = ______

print(prodotto)
print(quantita)
print(prezzo)
print(disponibile)

print(type(prodotto))
print(type(quantita))
print(type(prezzo))
print(type(disponibile))
```

**Consegna:** completa le conversioni e ottieni esattamente questo output:

```text
Cereali
12
2.45
True
<class 'str'>
<class 'int'>
<class 'float'>
<class 'bool'>
```

**Soluzione di riferimento:**

```python
# Dati importati
prodotto = "Cereali"
quantita_testo = "12"
prezzo_testo = "2.45"
disponibile = True

# Conversioni corrette
quantita = int(quantita_testo)
prezzo = float(prezzo_testo)

print(prodotto)
print(quantita)
print(prezzo)
print(disponibile)

print(type(prodotto))
print(type(quantita))
print(type(prezzo))
print(type(disponibile))
```

### Valutazione deterministica

La vittoria richiede tutti i criteri:

- il programma termina senza errori;
- `quantita` viene ottenuta convertendo `quantita_testo` con `int()`;
- `prezzo` viene ottenuto convertendo `prezzo_testo` con `float()`;
- `prodotto` resta di tipo `str`;
- `disponibile` resta di tipo `bool`;
- i valori finali e i tipi coincidono con l'output atteso;
- è presente un commento descrittivo.

Il validatore controlla il comportamento del programma, non la sola somiglianza grafica con la soluzione. Deve accettare soluzioni equivalenti che rispettino i requisiti e producano i risultati attesi.

### Recupero in caso di sconfitta

- Quantità ancora di tipo `str`: suggerimento su `int()`.
- Prezzo non convertito correttamente: suggerimento su `float()`.
- Booleano trasformato in testo: evidenziare le virgolette.
- Errore di conversione: mostrare il valore che non è compatibile e spiegare perché.
- Output diverso: indicare il primo valore o tipo non corrispondente.

Dopo la spiegazione, proporre una seconda prova equivalente con dati differenti: `"7"`, `"1.80"`, prodotto `"Sapone"` e disponibilità `False`.

### Ricompensa

- Oggetto-conoscenza: **Scanner dei Tipi**.
- Riconoscimento narrativo: **Tecnico di Classificazione** (provvisorio).
- XP: da definire nel bilanciamento generale.
- Sblocco: Tappa 4 — Il banco informazioni.

## 9. Dati e verifiche per l'implementazione

Ogni attività deve essere memorizzata con identificativo stabile, lingua, versione, istruzioni, codice iniziale, soluzione di riferimento, output atteso, test, suggerimenti, prerequisiti e regole di sblocco.

**Controlli automatici minimi prima della pubblicazione:**

1. tutti gli esempi Python vengono eseguiti nell'interprete previsto dal gioco;
2. gli output effettivi coincidono con quelli dichiarati;
3. `type()` restituisce i tipi attesi;
4. le conversioni valide con `int()`, `float()` e `str()` producono i valori previsti;
5. i casi non convertibili sono testati come errori attesi, senza bloccare l'intera suite;
6. ogni versione del mini-test contiene esattamente 10 domande;
7. ogni domanda ha una sola risposta corretta;
8. il punteggio 9/10 supera il test e 8/10 non lo supera;
9. il mini-Boss resta bloccato prima del superamento del mini-test;
10. il mini-Boss si sblocca dopo il test superato e l'acquisizione dell'oggetto;
11. il fallimento non sottrae XP, oggetti o progressi;
12. il recupero usa il set B e non ripropone il set A nello stesso tentativo;
13. i contenuti inglesi mantengono equivalenza didattica e gli stessi criteri di valutazione.

## 10. Decisioni ancora da validare

Restano da definire, senza supposizioni:

- durata target della tappa;
- quantità di XP e nome definitivo della ricompensa narrativa;
- approvazione della sequenza complessiva del syllabus;
- approvazione di questa lezione e del suo livello di difficoltà;
- eventuali approfondimenti sui tipi di dato da rinviare a livelli successivi.

**Criterio di completamento della progettazione:** obiettivi, spiegazioni, esempi, esercizi, debugging, recupero, due mini-test e mini-Boss sono definiti in modo verificabile. L'implementazione nel gioco, la localizzazione inglese effettiva e i test nell'interprete integrato restano attività successive e non sono dichiarati completati.
