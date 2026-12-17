# CODE QUEST 2.0 — Tappa 1: Il terminale delle etichette

**Stato:** proposta didattica dettagliata, da validare  
**Percorso:** Python — Livello 1 — Nerd — Supermercato  
**Prerequisiti:** nessuno  
**Syllabus di riferimento:** `docs/SYLLABUS_PYTHON_LIVELLO_1.md`  
**Project Bible:** `docs/PROJECT_BIBLE.md`

> Questo documento sviluppa la prima tappa senza considerare approvata l'intera bozza del syllabus. Non autorizza modifiche alla Project Bible, alla grafica o al codice del gioco.

---

## 1. Obiettivo didattico

Al termine della tappa il giocatore deve saper:

1. riconoscere ed eseguire un semplice programma Python;
2. usare `print()` per visualizzare informazioni;
3. scrivere testo tra virgolette e distinguere il testo dal nome di un'istruzione;
4. usare il carattere `#` per inserire un commento;
5. correggere semplici errori di sintassi relativi a parentesi e virgolette.

**Cosa non viene ancora insegnato:** variabili, input, tipi di dato in modo formale, condizioni, cicli e funzioni. Non devono comparire come prerequisiti nascosti negli esercizi o nel mini-Boss.

## 2. Scenario narrativo

Le etichette del reparto sono diventate illeggibili: sugli scaffali non si capisce più quale prodotto si sta guardando. Il Nerd trova un vecchio terminale collegato alla stampante delle etichette.

**Personaggio:** addetto del reparto, in preda al panico.

**Dialogo iniziale:**

- Addetto: «Aiuto! Le etichette sono sparite. I clienti stanno comprando il detersivo al posto dei biscotti!»
- Nerd: «Classico bug da supermercato. Vediamo se questo terminale è ancora vivo.»
- Mentore Nerd: «Prima di automatizzare un supermercato, dobbiamo imparare a comunicare con il computer. Gli daremo istruzioni semplici e controlleremo cosa stampa.»

**Problema da risolvere:** far stampare al terminale nome del prodotto, reparto e messaggio promozionale, ciascuno su una riga distinta.

## 3. Lezione interattiva

### 3.1 Il primo programma

Il Mentore spiega:

Un programma è una sequenza di istruzioni. Python legge le istruzioni ed esegue quelle che riconosce.

La funzione `print()` serve a mostrare qualcosa nell'area di output.

Primo esempio:

```python
print("Ciao, CODE QUEST!")
```

**Output atteso:**

```text
Ciao, CODE QUEST!
```

Punti da evidenziare nell'interfaccia:

- `print` è il nome dell'istruzione;
- le parentesi tonde contengono ciò che vogliamo stampare;
- le virgolette delimitano il testo;
- Python distingue maiuscole e minuscole: `print` è corretto, `Print` non è la stessa istruzione.

Domanda immediata: «Quale parte del codice contiene il testo da visualizzare?»

Risposta attesa: il testo tra virgolette, dentro le parentesi di `print()`.

### 3.2 Più righe di output

Ogni chiamata a `print()` produce una nuova riga:

```python
print("Biscotti")
print("Reparto: Colazione")
print("Offerta: benvenuto!")
```

**Output atteso:**

```text
Biscotti
Reparto: Colazione
Offerta: benvenuto!
```

Il giocatore deve poter eseguire l'esempio e confrontare il risultato con quello atteso.

### 3.3 Testo e virgolette

Per stampare una frase, il testo deve essere delimitato da virgolette singole o doppie, usate in modo coerente:

```python
print("Latte")
print('Pane')
```

Entrambe le righe sono valide.

Esempi da correggere:

```python
print(Latte)
print("Pane)
```

Spiegazione:
- nel primo caso manca la delimitazione del testo;
- nel secondo manca la virgoletta finale.

Non introdurre ancora escape sequence o formattazione avanzata delle stringhe.

### 3.4 I commenti

Un commento è una nota per chi legge il programma. Python ignora il testo che segue `#` sulla stessa riga.

```python
# Etichetta del reparto
print("Frutta")
```

**Output atteso:**

```text
Frutta
```

Il commento non compare nell'output.

## 4. Esempio svolto completo

Il Mentore mostra il programma che ristampa un'etichetta:

```python
# Etichetta del prodotto
print("Succo di mela")
print("Reparto: Bevande")
print("Promozione: 2 euro")
```

**Output atteso esatto:**

```text
Succo di mela
Reparto: Bevande
Promozione: 2 euro
```

Domande guidate:
1. Quante istruzioni `print()` vengono eseguite?
2. Il commento appare nell'output?
3. Che cosa succede se si elimina una virgoletta?

## 5. Laboratorio

### Laboratorio A — Guidato: riaccendi il terminale

**Consegna:** completa il codice per visualizzare il messaggio richiesto.

Codice iniziale:

```python
print("SUPERMERCATO CODE QUEST")
print("Reparto: ______")
print("Sistema ripristinato!")
```

Il giocatore deve sostituire il testo vuoto con `Ortofrutta`.

**Output atteso:**

```text
SUPERMERCATO CODE QUEST
Reparto: Ortofrutta
Sistema ripristinato!
```

Criterio: output esatto su tre righe.

### Laboratorio B — Semi-guidato: crea un'etichetta

**Consegna:** scrivi tre istruzioni `print()` per mostrare:

- `Yogurt alla fragola`
- `Reparto: Freschi`
- `Prezzo speciale oggi!`

Aggiungi un commento prima delle istruzioni.

**Output atteso:**

```text
Yogurt alla fragola
Reparto: Freschi
Prezzo speciale oggi!
```

Criteri:
- tre righe nell'ordine richiesto;
- testo corretto;
- almeno un commento che non appare nell'output;
- nessun errore di sintassi.

### Laboratorio C — Autonomo: ristampa l'etichetta danneggiata

**Consegna:** crea da zero un programma che stampi il nome di un prodotto a tua scelta tra `Pasta`, `Riso` o `Pomodori`, il reparto corrispondente e il messaggio `Controlla il prezzo sullo scaffale`. Inserisci un commento descrittivo.

**Criteri automatici:**
- il programma termina senza errori;
- l'output contiene esattamente tre righe;
- la prima riga è uno dei prodotti ammessi;
- la seconda riga corrisponde al reparto associato al prodotto scelto;
- la terza riga coincide con il messaggio richiesto;
- il commento è presente nel codice ma non nell'output.

Associazioni ammesse:
- Pasta → Reparto: Dispensa
- Riso → Reparto: Dispensa
- Pomodori → Reparto: Ortofrutta

## 6. Debugging guidato

Il giocatore deve imparare a leggere il problema senza ricevere subito la soluzione.

### Errore 1

```python
Print("Ciao")
```

- Primo indizio: «Controlla se il nome dell'istruzione è scritto esattamente come nell'esempio.»
- Secondo aiuto: «Python distingue lettere maiuscole e minuscole.»
- Soluzione dopo il terzo livello di aiuto:

```python
print("Ciao")
```

### Errore 2

```python
print("Biscotti)
```

- Primo indizio: «Controlla l'inizio e la fine del testo.»
- Secondo aiuto: «Le virgolette devono essere aperte e chiuse.»
- Soluzione:

```python
print("Biscotti")
```

### Errore 3

```python
print("Pane"
```

- Primo indizio: «Hai aperto una parentesi?»
- Secondo aiuto: «Ogni parentesi aperta deve avere la sua chiusura.»
- Soluzione:

```python
print("Pane")
```

Dopo aver mostrato la soluzione, il gioco propone un frammento analogo da correggere autonomamente.

## 7. Mini-test — versione A

**Regola:** 10 domande, 1 punto ciascuna. Superamento con almeno 9/10. Le domande devono essere presentate una alla volta; dopo ogni risposta il tutor spiega brevemente l'esito. Il risultato finale viene calcolato dal sistema, non dall'IA.

### Domanda 1 — Scopo

A cosa serve `print()`?

A. A mostrare informazioni nell'output.  
B. A chiedere informazioni al giocatore.  
C. A ripetere un'istruzione.  
D. A creare una variabile.

**Corretta:** A.  
**Spiegazione:** `print()` visualizza nell'output il contenuto che riceve.

### Domanda 2 — Output

Che cosa mostra questo codice?

```python
print("Pane")
```

A. `print("Pane")`  
B. `Pane`  
C. Nulla  
D. Un errore obbligatorio

**Corretta:** B.  
**Spiegazione:** viene mostrato il testo contenuto tra virgolette.

### Domanda 3 — Più righe

Quante righe produce?

```python
print("A")
print("B")
print("C")
```

A. Una  
B. Due  
C. Tre  
D. Quattro

**Corretta:** C.  
**Spiegazione:** ogni chiamata a `print()` produce una riga.

### Domanda 4 — Sintassi

Quale istruzione è scritta correttamente?

A. `print "Latte"`  
B. `print("Latte")`  
C. `Print("Latte")`  
D. `print(Latte)`

**Corretta:** B.  
**Spiegazione:** servono il nome corretto, le parentesi e le virgolette per delimitare il testo.

### Domanda 5 — Commenti

Quale carattere introduce un commento in Python?

A. `//`  
B. `#`  
C. `@`  
D. `&`

**Corretta:** B.  
**Spiegazione:** il simbolo `#` rende commento il testo che segue sulla stessa riga.

### Domanda 6 — Commenti e output

Che cosa viene mostrato?

```python
# Prodotto in offerta
print("Mele")
```

A. Le due righe  
B. Solo il commento  
C. Solo `Mele`  
D. Nessuna riga

**Corretta:** C.  
**Spiegazione:** Python ignora il commento ed esegue `print()`.

### Domanda 7 — Individua l'errore

Perché questo codice non è corretto?

```python
print("Riso)
```

A. Manca la virgoletta finale.  
B. Manca il punto e virgola.  
C. `print` non può mostrare testo.  
D. Il testo deve essere scritto in maiuscolo.

**Corretta:** A.  
**Spiegazione:** la stringa deve essere delimitata da una virgoletta di apertura e una di chiusura.

### Domanda 8 — Maiuscole e minuscole

Quale istruzione usa correttamente il nome della funzione?

A. `PRINT("Ciao")`  
B. `Print("Ciao")`  
C. `print("Ciao")`  
D. `pRint("Ciao")`

**Corretta:** C.  
**Spiegazione:** il nome della funzione integrata è scritto in minuscolo.

### Domanda 9 — Previsione

Qual è l'output?

```python
print("Uno")
# print("Due")
print("Tre")
```

A. Uno, Due, Tre  
B. Uno, Tre  
C. Solo Due  
D. Tre, Uno

**Corretta:** B.  
**Spiegazione:** la riga che inizia con `#` è un commento e non viene eseguita.

### Domanda 10 — Applicazione

Quale programma stampa esattamente due righe, `Frutta` e `Verdura`?

A.
```python
print("Frutta", "Verdura")
```

B.
```python
print("Frutta")
print("Verdura")
```

C.
```python
# print("Frutta")
print("Verdura")
```

D.
```python
print(Frutta)
print(Verdura)
```

**Corretta:** B.  
**Spiegazione:** due chiamate separate a `print()` producono le due righe richieste.

## 8. Mini-test — versione B per il recupero

La versione B è un secondo set completo. Non va mostrata nello stesso tentativo della versione A.

1. **Che cosa fa `print("Cassa")`?**  
   A. Mostra `Cassa` · B. Chiede un valore · C. Cancella il programma · D. Crea un ciclo  
   **Corretta:** A. Mostra il testo racchiuso tra virgolette.

2. **Qual è l'output?**
   ```python
   print("A")
   print("B")
   ```
   A. `AB` sulla stessa riga · B. Due righe, A e B · C. Solo A · D. Errore  
   **Corretta:** B. Ogni chiamata produce una riga.

3. **Quale riga è un commento?**  
   A. `print("Nota")` · B. `# Nota` · C. `"Nota"` · D. `nota()`  
   **Corretta:** B. Il simbolo `#` introduce il commento.

4. **Quale codice è valido?**  
   A. `print("Uova")` · B. `print("Uova)` · C. `Print("Uova")` · D. `print "Uova"`  
   **Corretta:** A. Sintassi completa e nome corretto.

5. **Che cosa viene mostrato?**
   ```python
   # Reparto
   print("Forno")
   ```
   A. Reparto e Forno · B. Solo Forno · C. Solo Reparto · D. Nulla  
   **Corretta:** B. Il commento non viene eseguito.

6. **Qual è il problema?**
   ```python
   print("Acqua"
   ```
   A. Manca la parentesi finale · B. Manca un commento · C. Il testo è troppo corto · D. `print` non accetta testo  
   **Corretta:** A. La parentesi aperta deve essere chiusa.

7. **Quale differenza è importante in Python?**  
   A. Maiuscole e minuscole sono sempre equivalenti · B. Python distingue maiuscole e minuscole · C. Le virgolette non servono · D. I commenti vengono stampati  
   **Corretta:** B. `print` e `Print` sono nomi differenti.

8. **Qual è l'output?**
   ```python
   print("X")
   # print("Y")
   print("Z")
   ```
   A. X, Y, Z · B. Y · C. X e Z · D. Z e X  
   **Corretta:** C. La riga commentata viene ignorata.

9. **Quale codice stampa una sola riga con il testo `Offerta attiva`?**  
   A. `print("Offerta attiva")` · B. `# print("Offerta attiva")` · C. `print(Offerta attiva)` · D. `Print("Offerta attiva")`  
   **Corretta:** A. È una chiamata valida con una stringa.

10. **Che cosa deve essere corretto in `print("Pane)`?**  
    A. Aggiungere la virgoletta finale · B. Aggiungere un ciclo · C. Cambiare `print` in `input` · D. Eliminare la parentesi iniziale  
    **Corretta:** A. La stringa deve essere chiusa.

## 9. Mini-Boss — La Stampante Sputacodici

**Sblocco:** soltanto dopo aver superato il mini-test con almeno 9/10 e aver ottenuto la Tessera di stampa.

### Situazione

La stampante produce etichette deformate: alcune istruzioni sono incomplete, altre sono diventate commenti. Il giocatore deve riparare il programma e ristampare l'etichetta corretta.

### Sfida

Il terminale mostra questo codice difettoso:

```python
# Etichetta del prodotto
Print("Cereali"
# print("Reparto: Colazione")
print("Promozione: -10%")
```

**Consegna:** correggi il programma affinché produca esattamente:

```text
Cereali
Reparto: Colazione
Promozione: -10%
```

Il giocatore deve:
1. correggere il nome della funzione nella prima istruzione;
2. chiudere correttamente parentesi e virgolette;
3. rendere attiva la riga del reparto, rimuovendo il commento che la disattiva;
4. mantenere il commento descrittivo iniziale oppure aggiungerne uno equivalente.

### Valutazione deterministica

La vittoria richiede tutti i criteri obbligatori:

- il programma termina senza errori di sintassi;
- l'output contiene esattamente tre righe;
- le tre righe coincidono, carattere per carattere, con l'output atteso;
- il programma contiene almeno un commento descrittivo;
- le istruzioni richieste sono effettivamente eseguite e non simulate con testo statico nell'interfaccia.

Nessun punto viene assegnato alla sola somiglianza visiva. Il controllo viene eseguito sul codice e sull'output effettivi.

### Feedback in caso di sconfitta

- Se il codice non parte: suggerimento su parentesi, virgolette o maiuscole.
- Se manca una riga: suggerimento sulla riga commentata.
- Se l'output è diverso: evidenziare la prima differenza rispetto all'output atteso.
- Dopo il terzo aiuto: mostrare una soluzione commentata, quindi proporre una seconda etichetta equivalente da completare senza copiare la soluzione.

Il giocatore può riprovare senza perdere XP o oggetti. La Tessera di stampa resta acquisita dopo il mini-test.

### Ricompensa

- Mini-Boss sconfitto: badge narrativo **Riparatore di Etichette**.
- XP: valore da definire nel bilanciamento generale, non fissato in questa proposta.
- Sblocco: Tappa 2 — Il magazzino dei cartellini.

## 10. Dati e verifiche per l'implementazione

Per rendere questa tappa implementabile senza dipendere da valutazioni generative, ogni attività deve poter essere descritta con dati:

- identificativo stabile della tappa e dell'attività;
- lingua;
- testo narrativo e dialoghi;
- istruzioni e spiegazioni;
- codice iniziale;
- codice soluzione per uso interno al test;
- output atteso;
- test automatici;
- suggerimenti ordinati per livello;
- stato di completamento;
- identificativo dell'oggetto-conoscenza;
- prerequisiti di sblocco.

**Controlli automatici minimi prima della pubblicazione:**

1. tutti gli esempi di codice vengono eseguiti nell'interprete Python previsto dal gioco;
2. gli output effettivi coincidono con quelli dichiarati;
3. tutte le domande hanno una sola risposta corretta;
4. il conteggio delle domande è esattamente dieci per ciascuna versione;
5. il punteggio 9/10 supera il test e 8/10 non lo supera;
6. il mini-Boss resta bloccato prima del superamento del test;
7. il mini-Boss si sblocca dopo il superamento e l'acquisizione dell'oggetto;
8. il fallimento non sottrae XP, oggetti o progressi;
9. il recupero propone la versione B e non ripete la versione A;
10. il contenuto è disponibile in italiano e deve essere localizzato in inglese mantenendo identici obiettivi e criteri.

## 11. Decisioni ancora da validare

Questa proposta non decide al posto del committente:

- durata target della tappa;
- quantità di XP assegnata;
- nome definitivo del badge;
- approvazione della sequenza delle dieci tappe del syllabus;
- approvazione di questa lezione e del suo livello di difficoltà.

**Criterio di completamento della progettazione:** contenuti, esempi, esercizi, test, recupero e mini-Boss sono definiti in modo verificabile. L'implementazione nel gioco resta un'attività successiva e non è dichiarata completata da questo documento.
