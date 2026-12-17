# CODE QUEST 2.0 — Tappa 2: Il magazzino dei cartellini

**Stato:** proposta didattica dettagliata, da validare  
**Percorso:** Python — Livello 1 — Nerd — Supermercato  
**Prerequisiti:** Tappa 1 completata; uso di `print()`, testo tra virgolette e commenti  
**Syllabus di riferimento:** `docs/SYLLABUS_PYTHON_LIVELLO_1.md`  
**Standard didattico:** `docs/lezioni/python-livello-1/TAPPA-01-TERMINALE-ETICHETTE.md`

> Questo documento sviluppa la seconda tappa senza considerare approvata l'intera bozza del syllabus. Non autorizza modifiche alla Project Bible, alla grafica, agli asset o al codice del gioco.

---

## 1. Obiettivo didattico

Al termine della tappa il giocatore deve saper:

1. spiegare con parole semplici che una variabile è un nome associato a un valore;
2. creare una variabile con un'assegnazione usando `=`;
3. scegliere un nome di variabile leggibile e valido;
4. usare una variabile in un'istruzione `print()`;
5. distinguere il nome della variabile dal valore che contiene;
6. aggiornare una variabile assegnandole un nuovo valore;
7. prevedere quale valore verrà visualizzato dopo una o più assegnazioni;
8. riconoscere gli errori più comuni: nome scritto diversamente, variabile usata prima di essere assegnata e confusione tra `=` e il testo.

**Fuori ambito in questa tappa:** tipi di dato spiegati formalmente, conversioni, `input()`, operatori di confronto, calcoli con variabili, condizioni, cicli, liste e funzioni. Non usarli come prerequisiti nascosti negli esercizi o nel mini-Boss. La tappa può assegnare valori numerici semplici, ma la classificazione `int`/`float` sarà spiegata nella Tappa 3.

## 2. Scenario narrativo

Nel magazzino i cartellini dei prezzi vengono riscritti manualmente ogni volta che cambia un'offerta. Il sistema è lento e gli addetti continuano a lasciare in giro etichette con prezzi vecchi.

**Personaggi:** il responsabile del magazzino e il Mentore Nerd.

**Dialogo iniziale:**

- Responsabile: «È un disastro! Il prezzo del succo è cambiato tre volte e sugli scaffali ci sono ancora i cartellini vecchi!»
- Nerd: «Quindi ogni volta riscrivete tutto il programma? Questa è una procedura da età della pietra digitale.»
- Mentore Nerd: «Possiamo dare un nome a un valore e riutilizzare quel nome. Quando il valore cambia, aggiorniamo l'assegnazione: il programma userà il nuovo valore.»

**Problema da risolvere:** memorizzare il nome di un prodotto e il suo prezzo, stamparli e aggiornare il prezzo senza riscrivere tutte le istruzioni che lo utilizzano.

## 3. Lezione interattiva

### 3.1 Che cos'è una variabile?

Una variabile permette di associare un nome a un valore, così il programma può riutilizzarlo.

Esempio:

```python
prodotto = "Succo di mela"
print(prodotto)
```

**Output atteso:**

```text
Succo di mela
```

Spiegazione del Mentore:

- `prodotto` è il nome scelto per la variabile;
- `=` assegna il valore alla variabile;
- `"Succo di mela"` è il valore assegnato;
- `print(prodotto)` visualizza il valore associato a quel nome.

Il nome della variabile non viene stampato: viene visualizzato il valore che contiene.

**Domanda immediata:** «Se scrivo `print(prodotto)`, Python mostra la parola `prodotto` oppure il valore associato alla variabile?»

Risposta attesa: mostra il valore associato alla variabile.

### 3.2 Assegnare un valore

L'assegnazione crea o aggiorna l'associazione tra un nome e un valore.

```python
reparto = "Bevande"
print(reparto)
```

**Output atteso:**

```text
Bevande
```

Il simbolo `=` in questa fase va letto come «assegna a». Non va interpretato come una domanda o come il simbolo matematico di uguaglianza.

### 3.3 Riutilizzare la variabile

Lo stesso nome può essere usato più volte nel programma.

```python
prodotto = "Cereali"
print(prodotto)
print(prodotto)
```

**Output atteso:**

```text
Cereali
Cereali
```

Il programma usa lo stesso valore in entrambe le istruzioni. Se il valore cambia prima delle istruzioni di stampa, verrà visualizzato il valore aggiornato.

### 3.4 Aggiornare una variabile

Una variabile può ricevere un nuovo valore.

```python
prezzo = 2.50
print(prezzo)

prezzo = 2.80
print(prezzo)
```

**Output atteso:**

```text
2.5
2.8
```

Il Mentore sottolinea:

- la prima assegnazione associa a `prezzo` il valore `2.50`;
- la seconda assegnazione aggiorna la stessa variabile;
- la seconda stampa mostra il valore nuovo;
- il valore precedente non viene mostrato dalla seconda stampa.

Nota didattica: Python visualizza il numero `2.50` come `2.5` in questo esempio. Non trasformare questa osservazione in una lezione sui tipi o sulla formattazione numerica: verrà ripresa più avanti.

### 3.5 Nome della variabile e testo non sono la stessa cosa

Confrontiamo:

```python
prodotto = "Pane"
print(prodotto)
print("prodotto")
```

**Output atteso:**

```text
Pane
prodotto
```

- Senza virgolette, `prodotto` è il nome della variabile.
- Tra virgolette, `"prodotto"` è testo letterale.

Questa differenza è fondamentale: le virgolette non sono decorative, cambiano il significato di ciò che viene scritto.

### 3.6 Scegliere nomi chiari

Un nome leggibile aiuta a capire il programma.

Esempi consigliati:

- `prezzo`
- `nome_prodotto`
- `quantita`
- `reparto`

Regole da introdurre:

- un nome può contenere lettere, numeri e il carattere `_`;
- non può iniziare con un numero;
- non deve contenere spazi;
- Python distingue maiuscole e minuscole: `prezzo` e `Prezzo` sono nomi diversi;
- usare nomi descrittivi, evitando nomi vaghi come `x` quando si può usare `prezzo`.

Non è necessario memorizzare in questa tappa tutte le parole riservate di Python. È sufficiente non usare parole chiave come nomi di variabile negli esempi.

### 3.7 Esempio svolto completo

```python
# Cartellino del succo
prodotto = "Succo di mela"
prezzo = 2.50

print(prodotto)
print(prezzo)

# Aggiornamento del prezzo
prezzo = 2.80

print(prodotto)
print(prezzo)
```

**Output atteso:**

```text
Succo di mela
2.5
Succo di mela
2.8
```

Domande guidate:

1. Quali sono i nomi delle due variabili?
2. Quale variabile viene aggiornata?
3. Perché la seconda stampa di `prezzo` mostra un valore diverso?
4. Se scriviamo `print("prezzo")`, che cosa viene mostrato?

Risposte attese: `prodotto` e `prezzo`; viene aggiornata `prezzo`; la seconda assegnazione cambia il valore associato al nome; viene mostrata la parola letterale `prezzo`.

## 4. Laboratorio

### Laboratorio A — Guidato: assegna il cartellino

**Consegna:** completa il programma assegnando alla variabile `prodotto` il testo `Biscotti`, poi visualizza il suo valore.

Codice iniziale:

```python
prodotto = ______
print(prodotto)
```

**Soluzione attesa:**

```python
prodotto = "Biscotti"
print(prodotto)
```

**Output atteso:**

```text
Biscotti
```

Criteri:
- la variabile si chiama esattamente `prodotto`;
- il valore assegnato è il testo richiesto;
- l'output è esattamente una riga con `Biscotti`;
- il programma termina senza errori.

### Laboratorio B — Semi-guidato: aggiorna il prezzo

**Consegna:** crea una variabile `prezzo` con valore `1.50`; visualizza il valore; aggiornalo a `1.90); visualizza il nuovo valore.

**Soluzione di riferimento:**

```python
prezzo = 1.50
print(prezzo)

prezzo = 1.90
print(prezzo)
```

**Output atteso:**

```text
1.5
1.9
```

Criteri:
- viene usato lo stesso nome di variabile per entrambe le assegnazioni;
- il primo valore viene stampato prima dell'aggiornamento;
- il nuovo valore viene stampato dopo l'aggiornamento;
- non vengono usati calcoli o concetti non ancora spiegati.

### Laboratorio C — Autonomo: cartellini aggiornabili

**Consegna:** crea un programma per un prodotto del supermercato. Deve:

1. assegnare a `prodotto` un nome a scelta tra `Pasta`, `Riso` o `Succo`;
2. assegnare a `prezzo` un valore numerico iniziale indicato dal gioco;
3. stampare il nome del prodotto e il prezzo iniziale su due righe;
4. aggiornare `prezzo` al nuovo valore indicato dal gioco;
5. stampare nuovamente il nome e il prezzo aggiornato su due righe;
6. includere un commento descrittivo.

**Dati di prova forniti dal gioco:**

- prodotto: `Riso`
- prezzo iniziale: `1.20`
- prezzo aggiornato: `1.40`

**Output atteso:**

```text
Riso
1.2
Riso
1.4
```

Criteri automatici:
- il programma termina senza errori;
- vengono usate le variabili `prodotto` e `prezzo`;
- `prezzo` viene assegnata due volte con i valori richiesti;
- il nome del prodotto viene stampato prima e dopo l'aggiornamento;
- l'output coincide con quello atteso;
- è presente almeno un commento nel codice, non nell'output.

## 5. Debugging guidato

Il giocatore deve individuare il problema prima di vedere la soluzione. Ogni errore prevede un indizio, un aiuto più preciso e infine la correzione.

### Errore 1 — La variabile non esiste ancora

Codice:

```python
print(prodotto)
prodotto = "Latte"
```

- Primo indizio: «Controlla in quale ordine il programma incontra le istruzioni.»
- Secondo aiuto: «Stai usando il nome prima di assegnargli un valore.»
- Soluzione:

```python
prodotto = "Latte"
print(prodotto)
```

### Errore 2 — Nome scritto in modo diverso

Codice:

```python
prezzo = 3.20
print(Prezzo)
```

- Primo indizio: «Controlla se il nome è identico nei due punti.»
- Secondo aiuto: «Python distingue maiuscole e minuscole.»
- Soluzione:

```python
prezzo = 3.20
print(prezzo)
```

### Errore 3 — Testo al posto della variabile

Codice:

```python
prodotto = "Pane"
print("prodotto")
```

- Primo indizio: «Controlla le virgolette nella seconda istruzione.»
- Secondo aiuto: «Vuoi mostrare il valore della variabile, non il suo nome come testo.»
- Soluzione:

```python
prodotto = "Pane"
print(prodotto)
```

### Errore 4 — Il valore non viene aggiornato

Codice:

```python
prezzo = 2.00
prezzo_nuovo = 2.50
print(prezzo)
```

- Primo indizio: «Quale nome viene visualizzato?»
- Secondo aiuto: «Hai assegnato il nuovo valore a un nome diverso.»
- Correzione possibile, se l'obiettivo è aggiornare la stessa variabile:

```python
prezzo = 2.00
prezzo = 2.50
print(prezzo)
```

**Regola del feedback:** dopo aver mostrato una soluzione, il gioco propone un caso analogo con nomi e valori diversi. Il giocatore deve correggerlo senza copiare la risposta precedente.

## 6. Mini-test — versione A

**Regola:** 10 domande, 1 punto ciascuna. Superamento con almeno 9/10. Presentare una domanda alla volta. Dopo ogni risposta il tutor spiega brevemente l'esito; il punteggio e lo sblocco sono determinati dal sistema.

### Domanda 1 — Scopo

A cosa serve una variabile?

A. Ad associare un nome a un valore.  
B. A cambiare il colore dello schermo.  
C. A cancellare le istruzioni.  
D. A ripetere automaticamente il programma.

**Corretta:** A.  
**Spiegazione:** una variabile permette di richiamare un valore usando un nome.

### Domanda 2 — Assegnazione

Che cosa fa questa istruzione?

```python
reparto = "Forno"
```

A. Stampa la parola reparto.  
B. Assegna il testo `Forno` alla variabile `reparto`.  
C. Chiede un valore al giocatore.  
D. Crea una funzione.

**Corretta:** B.  
**Spiegazione:** il simbolo `=` assegna il valore alla variabile.

### Domanda 3 — Output

Qual è l'output?

```python
prodotto = "Mele"
print(prodotto)
```

A. `prodotto`  
B. `"Mele"` con le virgolette  
C. `Mele`  
D. Nessun output

**Corretta:** C.  
**Spiegazione:** senza virgolette, il nome richiama il valore associato alla variabile.

### Domanda 4 — Nome o testo?

Che cosa stampa il programma?

```python
prodotto = "Pane"
print("prodotto")
```

A. `Pane`  
B. `prodotto`  
C. Entrambe le parole  
D. Un errore obbligatorio

**Corretta:** B.  
**Spiegazione:** tra virgolette c'è testo letterale, non il nome della variabile.

### Domanda 5 — Aggiornamento

Qual è l'output?

```python
prezzo = 1.00
prezzo = 1.50
print(prezzo)
```

A. `1.0`  
B. `1.5`  
C. Entrambi i valori su due righe  
D. `prezzo`

**Corretta:** B.  
**Spiegazione:** la seconda assegnazione aggiorna il valore associato a `prezzo`.

### Domanda 6 — Riutilizzo

Quante righe vengono stampate?

```python
nome = "Riso"
print(nome)
print(nome)
```

A. Nessuna  
B. Una  
C. Due  
D. Tre

**Corretta:** C.  
**Spiegazione:** entrambe le istruzioni visualizzano il valore della stessa variabile.

### Domanda 7 — Maiuscole e minuscole

Perché questo codice genera un errore?

```python
prezzo = 2.40
print(Prezzo)
```

A. Perché i numeri decimali non si possono assegnare.  
B. Perché `Prezzo` è scritto diversamente da `prezzo`.  
C. Perché manca un commento.  
D. Perché `print()` non mostra variabili.

**Corretta:** B.  
**Spiegazione:** i nomi sono sensibili a maiuscole e minuscole.

### Domanda 8 — Ordine delle istruzioni

Qual è il problema?

```python
print(reparto)
reparto = "Ortofrutta"
```

A. La variabile viene usata prima di ricevere un valore.  
B. Il testo è troppo lungo.  
C. `print()` non può essere usato con variabili.  
D. Le variabili non possono contenere testo.

**Corretta:** A.  
**Spiegazione:** prima si assegna il valore, poi si usa la variabile.

### Domanda 9 — Scelta del nome

Quale nome è adatto per memorizzare il nome di un prodotto?

A. `nome prodotto`  
B. `2prodotto`  
C. `nome_prodotto`  
D. `nome-prodotto`

**Corretta:** C.  
**Spiegazione:** il carattere underscore può separare le parole; gli spazi e il trattino non sono validi in un normale nome di variabile.

### Domanda 10 — Applicazione

Quale programma stampa `2.0` e poi `2.5`?

A.
```python
prezzo = 2.0
print(prezzo)
prezzo = 2.5
print(prezzo)
```

B.
```python
prezzo = 2.0
print("prezzo")
print("2.5")
```

C.
```python
print(prezzo)
prezzo = 2.0
prezzo = 2.5
```

D.
```python
prezzo = 2.0
prezzo_nuovo = 2.5
print(prezzo)
print(prezzo)
```

**Corretta:** A.  
**Spiegazione:** il programma stampa il valore iniziale e poi quello aggiornato della stessa variabile.

## 7. Mini-test — versione B per il recupero

La versione B è un set distinto. Non deve essere mostrata nello stesso tentativo della versione A.

1. **Che cosa rappresenta `quantita` in questo codice?**
   ```python
   quantita = 5
   ```
   A. Il nome di una variabile · B. Una funzione · C. Un commento · D. Un output  
   **Corretta:** A. È il nome associato al valore assegnato.

2. **Qual è l'output?**
   ```python
   reparto = "Frutta"
   print(reparto)
   ```
   A. `reparto` · B. `Frutta` · C. `"reparto"` · D. Nessun output  
   **Corretta:** B. La variabile viene sostituita dal valore associato.

3. **Che cosa viene mostrato?**
   ```python
   articolo = "Yogurt"
   print("articolo")
   ```
   A. `Yogurt` · B. `articolo` · C. Entrambi · D. Errore obbligatorio  
   **Corretta:** B. Le virgolette delimitano testo letterale.

4. **Qual è l'output?**
   ```python
   prezzo = 4
   prezzo = 6
   print(prezzo)
   ```
   A. 4 · B. 6 · C. 4 e 6 · D. prezzo  
   **Corretta:** B. L'ultima assegnazione aggiorna il valore.

5. **Quale riga aggiorna la variabile `scorta`?**
   A. `print(scorta)` · B. `scorta = 12` · C. `"scorta"` · D. `# scorta`  
   **Corretta:** B. L'assegnazione associa il nuovo valore allo stesso nome.

6. **Perché il programma non funziona?**
   ```python
   prodotto = "Pasta"
   print(Prodotto)
   ```
   A. Il nome è scritto con maiuscola diversa · B. Manca un ciclo · C. Il testo è troppo corto · D. `print()` non accetta variabili  
   **Corretta:** A. `Prodotto` e `prodotto` sono nomi diversi.

7. **Quale nome è valido?**
   A. `prezzo finale` · B. `prezzo_finale` · C. `3prezzi` · D. `prezzo-finale`  
   **Corretta:** B. L'underscore può separare le parole.

8. **Quale ordine è corretto?**
   A. `print(prodotto)` poi `prodotto = "Latte"` · B. `prodotto = "Latte"` poi `print(prodotto)` · C. `print("prodotto")` poi `prodotto = "Latte"` · D. Nessuna assegnazione  
   **Corretta:** B. La variabile deve essere assegnata prima di essere usata.

9. **Che cosa stampa?**
   ```python
   nome = "Cereali"
   print(nome)
   nome = "Crackers"
   print(nome)
   ```
   A. Cereali due volte · B. Crackers due volte · C. Cereali e poi Crackers · D. nome e poi nome  
   **Corretta:** C. La seconda assegnazione aggiorna il valore.

10. **Quale programma stampa prima `Pane` e poi `Latte`?**
    A.
    ```python
    prodotto = "Pane"
    print(prodotto)
    prodotto = "Latte"
    print(prodotto)
    ```
    B.
    ```python
    prodotto = "Pane"
    print("prodotto")
    print("Latte")
    ```
    C.
    ```python
    print(prodotto)
    prodotto = "Pane"
    prodotto = "Latte"
    ```
    D.
    ```python
    prodotto = "Pane"
    prodotto = "Latte"
    print(prodotto)
    print(prodotto)
    ```
    **Corretta:** A. Stampa il primo valore prima di aggiornarlo e poi stampa il nuovo.

## 8. Mini-Boss — Il Cambiaprezzi Impazzito

**Sblocco:** soltanto dopo aver superato un mini-test con almeno 9/10 e aver ottenuto l'oggetto-conoscenza della tappa, la **Etichetta Variabile**.

### Situazione

Il cambiaprezzi del magazzino continua a mostrare il prezzo vecchio. Il responsabile ha lasciato un programma con nomi confusi e assegnazioni nell'ordine sbagliato.

**Dialogo:**

- Responsabile: «Ho cambiato il prezzo, ma il cartellino continua a mostrare quello vecchio!»
- Nerd: «Forse hai aggiornato il cartellino sbagliato. Vediamo cosa sta leggendo il programma.»
- Mentore Nerd: «Controlla i nomi, l'ordine delle istruzioni e quale valore viene assegnato alla variabile.»

### Sfida

Il terminale mostra il codice difettoso:

```python
# Cartellino del prodotto
prodotto = "Caffè"
prezzo = 3.00

print(prodotto)
print(prezzo)

prezzo_nuovo = 3.50
print(prezzo)
```

**Consegna:** correggi il programma affinché stampi esattamente:

```text
Caffè
3.0
Caffè
3.5
```

Il giocatore deve:
1. mantenere il nome del prodotto;
2. stampare il prezzo iniziale;
3. aggiornare la variabile `prezzo`, senza creare un nome alternativo per il nuovo prezzo;
4. stampare il prezzo aggiornato;
5. mantenere un commento descrittivo.

### Valutazione deterministica

La vittoria richiede tutti i criteri obbligatori:

- il programma termina senza errori;
- il codice usa la variabile `prodotto` e la variabile `prezzo`;
- il valore iniziale di `prezzo` viene stampato prima dell'aggiornamento;
- la stessa variabile `prezzo` viene aggiornata al valore `3.50`;
- il valore aggiornato viene stampato dopo l'assegnazione;
- l'output coincide esattamente con le quattro righe attese;
- è presente almeno un commento descrittivo.

Il controllo avviene sul codice eseguito e sull'output effettivo, non sulla sola somiglianza visiva dell'interfaccia. Il validatore deve verificare il comportamento richiesto senza imporre una singola disposizione delle righe se il programma produce lo stesso risultato rispettando l'ordine logico.

### Feedback in caso di sconfitta

- Se la variabile non è definita: suggerimento sull'ordine delle istruzioni.
- Se compare un errore sul nome: evidenziare la differenza tra maiuscole e minuscole o tra i nomi usati.
- Se viene stampato il prezzo vecchio: indicare che il nuovo valore è stato assegnato a un nome diverso.
- Se l'output è diverso: mostrare la prima riga che non coincide con il risultato atteso.

Dopo il terzo aiuto il Mentore può mostrare una soluzione commentata, ma deve poi proporre un secondo cartellino con valori differenti da correggere autonomamente.

### Ricompensa

- Mini-Boss sconfitto: riconoscimento narrativo **Tecnico dei Cartellini** (nome provvisorio).
- XP: valore da definire nel bilanciamento generale.
- Sblocco: Tappa 3 — Il reparto dei prodotti misteriosi.

## 9. Dati e verifiche per l'implementazione

Ogni attività deve poter essere rappresentata con dati strutturati:

- identificativo stabile della tappa e dell'attività;
- lingua e versione del contenuto;
- dialoghi, istruzioni e spiegazioni;
- codice iniziale e soluzione di riferimento per i test;
- valori di input fissati per le prove;
- output atteso;
- test automatici;
- suggerimenti ordinati per livello;
- stato di completamento;
- identificativo dell'oggetto-conoscenza;
- prerequisiti e regole di sblocco.

**Controlli automatici minimi prima della pubblicazione:**

1. tutti gli esempi di codice vengono eseguiti nell'interprete Python previsto dal gioco;
2. gli output effettivi coincidono con quelli dichiarati;
3. tutte le domande hanno una sola risposta corretta;
4. ogni versione del mini-test contiene esattamente dieci domande;
5. il punteggio 9/10 supera il test e 8/10 non lo supera;
6. il mini-Boss resta bloccato prima del superamento del mini-test;
7. il mini-Boss si sblocca soltanto dopo il test superato e l'acquisizione dell'oggetto;
8. il fallimento non sottrae XP, oggetti o progressi;
9. il recupero propone la versione B senza ripetere la versione A nello stesso tentativo;
10. il codice del mini-Boss viene valutato sul comportamento effettivo;
11. i casi con nome scritto in modo diverso e variabile usata prima dell'assegnazione sono coperti dai test;
12. il contenuto viene localizzato in inglese mantenendo obiettivi, esempi equivalenti, risposte e criteri di valutazione.

## 10. Decisioni ancora da validare

Questa proposta non decide al posto del committente:

- durata target della tappa;
- quantità di XP assegnata;
- nome definitivo della ricompensa;
- approvazione della sequenza delle dieci tappe del syllabus;
- approvazione di questa lezione e del suo livello di difficoltà.

**Criterio di completamento della progettazione:** obiettivi, spiegazioni, esempi, esercizi, recupero, due mini-test e mini-Boss sono definiti in modo verificabile. L'implementazione nel gioco e i test nell'interprete integrato restano attività successive e non sono dichiarati completati da questo documento.
