# CODE QUEST 2.0 — Tappa 4: Il banco informazioni

**Stato:** proposta didattica dettagliata, da validare  
**Percorso:** Python — Livello 1 — Nerd — Supermercato  
**Prerequisiti:** Tappe 1–3: `print()`, testo, commenti, variabili, assegnazione, tipi `str`, `int`, `float`, `bool` e conversioni  
**Syllabus di riferimento:** `docs/SYLLABUS_PYTHON_LIVELLO_1.md`

> Questo documento sviluppa la quarta tappa senza considerare approvata l'intera bozza del syllabus. Non autorizza modifiche alla Project Bible, alla grafica, agli asset o al codice del gioco.

---

## 1. Obiettivo didattico

Al termine della tappa il giocatore deve saper:

1. usare `input()` per chiedere un dato a chi esegue il programma;
2. riconoscere che `input()` restituisce sempre una stringa (`str`), anche quando l'utente digita cifre;
3. assegnare il dato acquisito a una variabile e riutilizzarlo;
4. convertire un input numerico in intero con `int()`;
5. convertire un input numerico decimale con `float()`;
6. distinguere il testo originale dal valore convertito;
7. costruire un semplice riepilogo usando i dati effettivamente ricevuti;
8. prevedere gli errori che si verificano se si tenta una conversione incompatibile.

**Fuori ambito:** condizioni (`if`), cicli, `try/except`, operatori di confronto, liste, funzioni personalizzate, validazione avanzata, menu e input multipli complessi. Non anticipare la gestione delle risposte non valide: in questa tappa si impara a riconoscere il problema, non ancora a gestirlo con strutture non spiegate.

## 2. Scenario narrativo

Il banco informazioni del supermercato è in tilt. I clienti comunicano nome del prodotto e quantità desiderata, ma il terminale registra tutto come testo. Quando il magazzino prova a usare la quantità per un calcolo, il programma non sa trattarla come numero.

**Personaggi:** cliente, addetto al banco, Nerd e Mentore Nerd.

**Dialogo iniziale:**

- Cliente: «Vorrei 4 confezioni di biscotti!»
- Addetto: «Il terminale ha scritto “4”, ma non riesce a usarlo come quantità.»
- Nerd: «Forse il terminale ha memorizzato quello che hai digitato come testo.»
- Mentore Nerd: «Esatto. Con `input()` riceviamo una stringa. Se ci serve un numero, dobbiamo convertirla nel tipo corretto.»

**Problema da risolvere:** chiedere informazioni al cliente, conservare le risposte e convertire i dati numerici prima di usarli.

## 3. Lezione interattiva

### 3.1 Un programma può fare domande

Finora i valori erano scritti direttamente nel codice:

```python
prodotto = "Biscotti"
quantita = 4

print(prodotto)
print(quantita)
```

Questo programma usa sempre gli stessi dati. Per chiedere un valore durante l'esecuzione si usa la funzione integrata `input()`.

### 3.2 La funzione input()

`input()` mostra una richiesta e attende che l'utente inserisca un testo e prema Invio. Il valore restituito viene assegnato alla variabile.

```python
nome = input("Come ti chiami? ")

print("Ciao")
print(nome)
```

**Esempio di esecuzione:**

```text
Come ti chiami? Luca
Ciao
Luca
```

La frase tra virgolette è il messaggio mostrato. La risposta `Luca` è inserita dall'utente durante l'esecuzione: non va scritta come parte della funzione.

**Punto fondamentale:** `input()` restituisce sempre una stringa, cioè un valore di tipo `str`.

### 3.3 Anche le cifre ricevute sono testo

Proviamo a chiedere una quantità:

```python
quantita = input("Quante confezioni desideri? ")

print(quantita)
print(type(quantita))
```

**Esempio di esecuzione:**

```text
Quante confezioni desideri? 4
4
<class 'str'>
```

La risposta visualizzata sembra un numero, ma il suo tipo è `str`. Python non decide il tipo in base all'aspetto delle cifre digitate.

**Domanda di comprensione:** se l'utente scrive `25` in risposta a `input()`, quale tipo riceve il programma?

Risposta attesa: `str`.

### 3.4 Convertire la risposta in un intero

Se la risposta rappresenta una quantità intera, possiamo convertirla con `int()`.

```python
quantita_testo = input("Quante confezioni desideri? ")
quantita = int(quantita_testo)

print(quantita)
print(type(quantita))
```

**Esempio di esecuzione:**

```text
Quante confezioni desideri? 4
4
<class 'int'>
```

La prima variabile conserva il testo ricevuto; la seconda contiene il valore convertito in intero.

È possibile scrivere la conversione direttamente:

```python
quantita = int(input("Quante confezioni desideri? "))
print(quantita)
print(type(quantita))
```

Le due forme sono entrambe corrette. La forma con due variabili è più esplicita e aiuta a vedere i due passaggi.

### 3.5 Convertire una risposta decimale

Per un prezzo o una misura decimale si usa `float()`.

```python
prezzo_testo = input("Quanto costa il prodotto? ")
prezzo = float(prezzo_testo)

print(prezzo)
print(type(prezzo))
```

**Esempio di esecuzione:**

```text
Quanto costa il prodotto? 2.75
2.75
<class 'float'>
```

Nel codice Python il separatore decimale è il punto. In questa tappa l'utente deve inserire il prezzo nel formato Python, ad esempio `2.75`, non `2,75`.

### 3.6 Riutilizzare i dati acquisiti

Una volta acquisiti e convertiti, i valori possono essere utilizzati nelle istruzioni successive.

```python
prodotto = input("Nome del prodotto: ")
quantita = int(input("Quantità richiesta: "))

print("Riepilogo richiesta")
print(prodotto)
print(quantita)
```

**Esempio di esecuzione:**

```text
Nome del prodotto: Biscotti
Quantità richiesta: 4
Riepilogo richiesta
Biscotti
4
```

Il programma non conosce in anticipo il nome o la quantità: utilizza ciò che viene inserito durante l'esecuzione.

### 3.7 Un input non compatibile può generare un errore

La conversione deve corrispondere al contenuto inserito.

Se il programma esegue:

```python
quantita = int(input("Quantità: "))
```

e l'utente inserisce:

```text
quattro
```

Python non può convertire la parola `quattro` in un intero e genera un errore di conversione (`ValueError`).

Anche un prezzo inserito come `2,75` non è un formato decimale valido per `float()` in questa esercitazione: bisogna inserire `2.75`.

**Regola per questa tappa:** prova con dati validi e impara a riconoscere il motivo dell'errore. La gestione controllata degli input non validi sarà insegnata più avanti, dopo le condizioni e la gestione delle eccezioni.

### 3.8 Differenza tra prompt, risposta e output

È importante distinguere tre elementi:

- **Prompt:** il messaggio che il programma mostra dentro `input()`.
- **Risposta:** il testo digitato dall'utente e acquisito da `input()`.
- **Output:** ciò che il programma mostra con `print()`.

Esempio:

```python
prodotto = input("Prodotto: ")
print("Hai scelto:")
print(prodotto)
```

Con risposta `Mele`, il prompt è `Prodotto:`, la risposta è `Mele`, e l'output successivo è:

```text
Hai scelto:
Mele
```

Non confondere il testo digitato dall'utente con una riga stampata autonomamente dal programma.

### 3.9 Esempio svolto completo

```python
# Richiesta dei dati al cliente
nome = input("Nome del prodotto: ")
quantita_testo = input("Quante confezioni desideri? ")
prezzo_testo = input("Prezzo unitario: ")

# Conversione dei dati numerici
quantita = int(quantita_testo)
prezzo = float(prezzo_testo)

# Riepilogo della richiesta
print("Riepilogo")
print(nome)
print(quantita)
print(prezzo)

# Controllo dei tipi
print(type(nome))
print(type(quantita))
print(type(prezzo))
```

**Esempio di esecuzione:**

```text
Nome del prodotto: Biscotti
Quante confezioni desideri? 4
Prezzo unitario: 2.50
Riepilogo
Biscotti
4
2.5
<class 'str'>
<class 'int'>
<class 'float'>
```

Domande guidate:

1. Perché `nome` è di tipo `str`?
2. Che tipo avrebbe `quantita_testo` prima della conversione?
3. Perché usiamo `int()` per la quantità?
4. Perché usiamo `float()` per il prezzo?
5. Il programma potrebbe mostrare un risultato diverso se il cliente inserisse altri dati validi?

Risposte attese: `input()` restituisce testo; anche `quantita_testo` è `str`; la quantità è un intero; il prezzo può avere decimali; sì, il programma utilizza i dati inseriti durante l'esecuzione.

## 4. Laboratorio

### Laboratorio A — Guidato: il cliente si presenta

**Consegna:** chiedi il nome al cliente e visualizza un saluto che utilizzi il nome inserito.

Codice iniziale:

```python
nome = input("Come ti chiami? ")

print("Benvenuto al supermercato")
print(nome)
```

**Esempio di esecuzione:**

```text
Come ti chiami? Sara
Benvenuto al supermercato
Sara
```

**Criteri di verifica:**
- il programma contiene una chiamata a `input()`;
- la risposta viene assegnata a una variabile;
- il nome acquisito viene effettivamente riutilizzato;
- il programma non contiene un nome fissato al posto della risposta;
- l'output corrisponde al dato inserito.

### Laboratorio B — Semi-guidato: registra la quantità

**Consegna:** chiedi al cliente quante confezioni desidera, converti la risposta in intero e mostra il valore e il tipo.

**Codice iniziale:**

```python
quantita_testo = input("Quante confezioni desideri? ")

# Completa la conversione
quantita = ______

print(quantita)
print(type(quantita))
```

**Esempio di esecuzione:**

```text
Quante confezioni desideri? 6
6
<class 'int'>
```

**Soluzione di riferimento:**

```python
quantita_testo = input("Quante confezioni desideri? ")
quantita = int(quantita_testo)

print(quantita)
print(type(quantita))
```

**Criteri di verifica:**
- il dato viene acquisito con `input()`;
- la conversione usa `int()`;
- il valore finale è di tipo `int`;
- il programma utilizza la risposta fornita durante l'esecuzione.

### Laboratorio C — Autonomo: la richiesta al banco

**Consegna:** crea un programma che registri una richiesta completa.

Il programma deve:
1. chiedere il nome del prodotto;
2. chiedere la quantità desiderata;
3. chiedere il prezzo unitario;
4. convertire la quantità con `int()`;
5. convertire il prezzo con `float()`;
6. mostrare un riepilogo con nome, quantità e prezzo;
7. mostrare il tipo dei tre valori finali.

**Dati per la prova guidata:**
- prodotto: `Caffè`;
- quantità: `3`;
- prezzo: `4.20`.

**Output atteso dopo le tre risposte:**

```text
Riepilogo richiesta
Caffè
3
4.2
<class 'str'>
<class 'int'>
<class 'float'>
```

**Soluzione di riferimento:**

```python
# Acquisizione dei dati del cliente
prodotto = input("Nome prodotto: ")
quantita_testo = input("Quantità: ")
prezzo_testo = input("Prezzo unitario: ")

# Conversione dei dati numerici
quantita = int(quantita_testo)
prezzo = float(prezzo_testo)

# Visualizzazione del riepilogo
print("Riepilogo richiesta")
print(prodotto)
print(quantita)
print(prezzo)

# Verifica dei tipi
print(type(prodotto))
print(type(quantita))
print(type(prezzo))
```

**Criteri automatici:**
- vengono effettuate tre richieste nell'ordine stabilito;
- il programma usa le risposte fornite dal test, non valori codificati;
- quantità e prezzo vengono convertiti con le funzioni corrette;
- i tipi finali sono rispettivamente `str`, `int`, `float`;
- il riepilogo riporta i valori ricevuti;
- il programma termina senza errori con gli input validi previsti.

## 5. Debugging guidato

### Errore 1 — La quantità resta testo

Codice:

```python
quantita = input("Quantità: ")
print(type(quantita))
```

- **Primo indizio:** «Ricordi quale tipo restituisce sempre `input()`?»
- **Secondo aiuto:** «La risposta è testo. Se ti serve una quantità numerica intera, devi convertirla.»
- **Soluzione:**

```python
quantita = int(input("Quantità: "))
print(type(quantita))
```

### Errore 2 — Conversione mancante

Codice:

```python
prezzo = input("Prezzo: ")
print(type(prezzo))
```

- **Primo indizio:** «Il programma acquisisce il prezzo, ma non ne cambia il tipo.»
- **Secondo aiuto:** «Per un prezzo che può avere decimali usa `float()`.»
- **Soluzione:**

```python
prezzo = float(input("Prezzo: "))
print(type(prezzo))
```

### Errore 3 — Conversione non adatta

Codice:

```python
prezzo = int(input("Prezzo: "))
```

Con input `2.50`, la conversione fallisce.

- **Primo indizio:** «Il dato può contenere una parte decimale.»
- **Secondo aiuto:** «`int()` non converte il testo `2.50`; usa `float()`.»
- **Soluzione:**

```python
prezzo = float(input("Prezzo: "))
```

### Errore 4 — Il prompt contiene la risposta

Codice:

```python
quantita = input("Quantità: 5")
```

- **Primo indizio:** «Il numero 5 è scritto dentro il messaggio del programma.»
- **Secondo aiuto:** «Il prompt deve chiedere il dato; sarà l'utente a digitare la risposta.»
- **Soluzione:**

```python
quantita = int(input("Quantità: "))
```

**Regola del feedback:** prima un indizio, poi una spiegazione più precisa, infine la soluzione. Dopo la soluzione il giocatore affronta un caso analogo con valori differenti.

## 6. Mini-test — versione A

**Regola:** 10 domande, 1 punto ciascuna. Superamento con almeno 9/10. Una domanda alla volta. Le domande verificano soltanto i concetti spiegati in questa tappa e nelle precedenti.

### Domanda 1 — Funzione di input

A cosa serve `input()`?

A. A stampare un risultato  
B. A chiedere e acquisire un dato dall'utente  
C. A convertire sempre il dato in intero  
D. A verificare una condizione

**Corretta:** B.  
**Spiegazione:** `input()` mostra una richiesta e acquisisce il testo inserito dall'utente.

### Domanda 2 — Tipo restituito

Quale tipo restituisce `input()`?

A. Sempre `int`  
B. Sempre `float`  
C. Sempre `str`  
D. Sempre `bool`

**Corretta:** C.  
**Spiegazione:** anche se l'utente digita cifre, `input()` restituisce una stringa.

### Domanda 3 — Tipo della risposta numerica

L'utente digita `12` in risposta a:

```python
valore = input("Numero: ")
```

Qual è il tipo di `valore`?

A. `int`  
B. `str`  
C. `float`  
D. `bool`

**Corretta:** B.  
**Spiegazione:** la risposta di `input()` è testo.

### Domanda 4 — Conversione in intero

Quale istruzione acquisisce una quantità e la converte in intero?

A. `quantita = input("Quantità: ")`  
B. `quantita = str(input("Quantità: "))`  
C. `quantita = int(input("Quantità: "))`  
D. `quantita = float("Quantità: ")`

**Corretta:** C.  
**Spiegazione:** `input()` acquisisce il testo e `int()` lo converte in intero.

### Domanda 5 — Conversione in decimale

Per acquisire un prezzo come numero decimale quale istruzione è adatta?

A. `prezzo = float(input("Prezzo: "))`  
B. `prezzo = int(input("Prezzo: "))`  
C. `prezzo = type(input("Prezzo: "))`  
D. `prezzo = str(input("Prezzo: "))`

**Corretta:** A.  
**Spiegazione:** `float()` converte il testo numerico decimale.

### Domanda 6 — Lettura del codice

Con input `Mele`, che cosa contiene `prodotto`?

```python
prodotto = input("Prodotto: ")
```

A. Il testo `Mele`  
B. Il numero 0  
C. Il valore `True`  
D. Il nome del prompt

**Corretta:** A.  
**Spiegazione:** la variabile riceve il testo digitato dall'utente.

### Domanda 7 — Errore di conversione

Che cosa accade se l'utente inserisce `tre` in questo programma?

```python
quantita = int(input("Quantità: "))
```

A. Python converte automaticamente la parola in 3  
B. La variabile diventa `bool`  
C. Si verifica un errore di conversione  
D. Il programma assegna 0

**Corretta:** C.  
**Spiegazione:** la parola non è una rappresentazione numerica intera valida per `int()`.

### Domanda 8 — Separatore decimale

Quale risposta è valida per la conversione `float()` mostrata?

A. `2,75`  
B. `due`  
C. `2.75`  
D. `2 euro`

**Corretta:** C.  
**Spiegazione:** negli esempi Python di questa tappa il separatore decimale è il punto.

### Domanda 9 — Prompt e risposta

In `nome = input("Nome: ")`, quale parte è il prompt?

A. `nome`  
B. `input`  
C. `"Nome: "`  
D. La risposta digitata

**Corretta:** C.  
**Spiegazione:** la stringa passata a `input()` è il messaggio mostrato all'utente.

### Domanda 10 — Applicazione

Quale programma acquisisce una quantità, la converte in intero e ne stampa il tipo?

A.

```python
quantita = input("Quantità: ")
print(type(quantita))
```

B.

```python
quantita = int(input("Quantità: "))
print(type(quantita))
```

C.

```python
quantita = str(input("Quantità: "))
print(type(quantita))
```

D.

```python
quantita = type(input("Quantità: "))
print(type(quantita))
```

**Corretta:** B.  
**Spiegazione:** `int()` converte la risposta e `type()` permette di verificare il tipo finale.

## 7. Mini-test — versione B per il recupero

La versione B è un set alternativo, da usare in un nuovo tentativo dopo il ripasso. Non deve essere proposta nello stesso tentativo della versione A.

1. **Che cosa fa `input()`?**  
   A. Acquisisce testo dall'utente · B. Stampa un numero · C. Crea una lista · D. Ripete un comando  
   **Corretta:** A. Acquisisce la risposta inserita dall'utente.

2. **Quale tipo ha il risultato di `input("Codice: ")`?**  
   A. `float` · B. `bool` · C. `str` · D. `int`  
   **Corretta:** C. `input()` restituisce sempre una stringa.

3. **L'utente digita `8`. Che cosa contiene `numero_testo`?**  
   ```python
   numero_testo = input("Numero: ")
   ```  
   A. Un intero · B. Il testo `"8"` · C. Un booleano · D. Un decimale  
   **Corretta:** B. La risposta è acquisita come testo.

4. **Quale funzione converte una risposta in intero?**  
   A. `str()` · B. `type()` · C. `float()` · D. `int()`  
   **Corretta:** D. `int()` converte una rappresentazione intera valida.

5. **Quale funzione è adatta a convertire il testo `"5.60"`?**  
   A. `float()` · B. `int()` · C. `type()` · D. `input()`  
   **Corretta:** A. Il dato contiene una parte decimale.

6. **Che cosa mostra questo codice se l'utente digita `Pane`?**  
   ```python
   articolo = input("Articolo: ")
   print(articolo)
   ```  
   A. `Articolo` · B. `Pane` · C. `<class 'str'>` · D. `None`  
   **Corretta:** B. Viene stampato il testo acquisito.

7. **Quale input causa un errore in `int(input("Quantità: "))`?**  
   A. `15` · B. `0` · C. `venti` · D. `42`  
   **Corretta:** C. Una parola non può essere convertita in intero da `int()`.

8. **Quale risposta rispetta il formato decimale usato in Python in questa lezione?**  
   A. `1,25` · B. `1.25` · C. `uno e venticinque` · D. `1 euro e 25`  
   **Corretta:** B. Si usa il punto come separatore decimale.

9. **Quale istruzione converte direttamente la risposta in float?**  
   A. `prezzo = input("Prezzo: ")` · B. `prezzo = float(input("Prezzo: "))` · C. `prezzo = int(input("Prezzo: "))` · D. `prezzo = type(input("Prezzo: "))`  
   **Corretta:** B. L'input viene acquisito e convertito in un decimale.

10. **Qual è il tipo finale di `pezzi`?**  
    ```python
    pezzi_testo = input("Pezzi: ")
    pezzi = int(pezzi_testo)
    ```  
    A. `str` · B. `float` · C. `bool` · D. `int`  
    **Corretta:** D. La conversione con `int()` produce un intero.

## 8. Mini-Boss — Il Cliente Impaziente

**Sblocco:** soltanto dopo aver superato il mini-test con almeno 9/10 e aver ottenuto l'oggetto-conoscenza della tappa, il **Microfono Interattivo**.

### Situazione

Il Cliente Impaziente è arrivato al banco. Vuole registrare una richiesta, ma il terminale è stato configurato male: mostra le domande senza acquisire correttamente i dati e confonde testo e numeri.

**Dialogo:**

- Cliente: «Ho fretta! Voglio 5 confezioni di succo, e il prezzo è 1.80!»
- Addetto: «Il terminale continua a salvare tutto come testo. Non riesco a registrare la quantità.»
- Nerd: «Un attimo. Prima chiediamo i dati, poi convertiamo quantità e prezzo.»
- Mentore Nerd: «Ricorda: `input()` restituisce testo. Non saltare la conversione.»

### Sfida

Completa il programma in modo che acquisisca i tre dati durante l'esecuzione, converta quantità e prezzo e visualizzi il riepilogo.

Codice iniziale:

```python
prodotto = input("Prodotto: ")
quantita_testo = input("Quantità: ")
prezzo_testo = input("Prezzo unitario: ")

# Completa le conversioni
quantita = ______
prezzo = ______

print("Richiesta registrata")
print(prodotto)
print(quantita)
print(prezzo)

print(type(prodotto))
print(type(quantita))
print(type(prezzo))
```

**Input di prova del Boss:**

- risposta al prompt prodotto: `Succo`
- risposta al prompt quantità: `5`
- risposta al prompt prezzo: `1.80`

**Output atteso:**

```text
Richiesta registrata
Succo
5
1.8
<class 'str'>
<class 'int'>
<class 'float'>
```

### Soluzione di riferimento

```python
prodotto = input("Prodotto: ")
quantita_testo = input("Quantità: ")
prezzo_testo = input("Prezzo unitario: ")

quantita = int(quantita_testo)
prezzo = float(prezzo_testo)

print("Richiesta registrata")
print(prodotto)
print(quantita)
print(prezzo)

print(type(prodotto))
print(type(quantita))
print(type(prezzo))
```

### Valutazione deterministica

La vittoria richiede tutti i criteri:

- il programma effettua tre acquisizioni con `input()`;
- il nome del prodotto resta una stringa;
- la quantità è convertita con `int()`;
- il prezzo è convertito con `float()`;
- i valori visualizzati corrispondono agli input forniti dal test;
- i tipi finali sono `str`, `int` e `float`;
- il programma termina senza errori con gli input validi previsti.

Il validatore non deve limitarsi a cercare la presenza testuale di `int` e `float`: deve eseguire il programma con input simulati e verificare valori, tipi e output. Sono ammesse soluzioni equivalenti che rispettino i requisiti.

### Recupero in caso di sconfitta

- **La quantità resta testo:** mostrare un indizio su `int()`.
- **Il prezzo resta testo:** mostrare un indizio su `float()`.
- **Errore durante la conversione:** indicare quale risposta non è compatibile con il tipo richiesto.
- **Prompt errato:** spiegare la differenza tra messaggio richiesto e risposta digitata.
- **Output non corretto:** indicare il primo valore o tipo che non corrisponde.

Dopo la spiegazione, proporre una seconda prova equivalente con dati differenti:
- prodotto: `Sapone`;
- quantità: `7`;
- prezzo: `2.35`.

La seconda prova deve usare nuovi input e verificare che il programma non dipenda dai valori del primo tentativo.

### Ricompensa

- Oggetto-conoscenza: **Microfono Interattivo**.
- Riconoscimento narrativo: **Operatore del Banco** (provvisorio).
- XP: da definire nel bilanciamento generale.
- Sblocco: Tappa 5 — La cassa calcolatrice.

## 9. Requisiti di test per l'interprete del gioco

Questa tappa introduce un elemento che richiede un trattamento specifico: `input()` attende dati durante l'esecuzione. Non si può verificare correttamente un programma che usa `input()` lanciandolo senza fornire risposte.

### 9.1 Simulazione degli input

Il runner di test deve poter fornire una sequenza controllata di risposte, nell'ordine in cui il programma le richiede. Per esempio:

```text
Input simulati:
1. Biscotti
2. 4
3. 2.50
```

Il test deve verificare:
- che il programma consumi le risposte nell'ordine previsto;
- che non resti in attesa di un input non fornito;
- che le conversioni producano i tipi attesi;
- che il riepilogo contenga i dati effettivamente forniti;
- che un input non valido generi l'errore atteso, isolato dal resto della suite.

### 9.2 Separare prompt e output

Il runner deve distinguere, per quanto consentito dall'ambiente di esecuzione, i prompt mostrati da `input()` dall'output prodotto da `print()`. Se il runtime li raccoglie nello stesso flusso standard, il confronto deve usare un adattatore o una traccia strutturata, non un confronto ingenuo dell'intero testo.

### 9.3 Test automatici minimi prima della pubblicazione

1. tutti gli esempi senza input vengono eseguiti e confrontati con l'output dichiarato;
2. gli esempi con `input()` ricevono input simulati;
3. `input()` restituisce valori di tipo `str`;
4. `int(input(...))` produce un intero per input interi validi;
5. `float(input(...))` produce un decimale per input validi;
6. le risposte vengono utilizzate realmente e non sostituite da costanti nel codice;
7. gli input validi di test non causano errori;
8. gli input non convertibili sono verificati come errori attesi;
9. ogni versione del mini-test contiene esattamente 10 domande;
10. ogni domanda ha una sola risposta corretta;
11. il punteggio 9/10 supera il test e 8/10 non lo supera;
12. il mini-Boss resta bloccato prima del superamento del mini-test;
13. il mini-Boss si sblocca dopo il test superato e l'acquisizione dell'oggetto;
14. il fallimento non sottrae XP, oggetti o progressi;
15. il recupero usa il set B e non ripropone il set A nello stesso tentativo;
16. i contenuti inglesi mantengono equivalenza didattica e gli stessi criteri di valutazione.

## 10. Dati e verifiche per l'implementazione

Ogni attività deve essere memorizzata con identificativo stabile, lingua, versione, istruzioni, codice iniziale, soluzione di riferimento, input simulati, prompt attesi, output atteso, test, suggerimenti, prerequisiti e regole di sblocco.

L'ambiente di esecuzione deve:
- supportare l'iniezione controllata degli input;
- evitare che un programma in attesa di input blocchi indefinitamente i test;
- distinguere gli errori attesi dai malfunzionamenti del runner;
- rendere ripetibile la stessa prova con gli stessi input;
- mantenere isolata ogni esecuzione, così una risposta di un test non contamina il successivo.

## 11. Decisioni ancora da validare

Restano da definire, senza supposizioni:

- durata target della tappa;
- quantità di XP e nome definitivo della ricompensa narrativa;
- approvazione della sequenza complessiva del syllabus;
- approvazione di questa lezione e del suo livello di difficoltà;
- formato tecnico definitivo con cui il runtime del gioco simulerà `input()`;
- gestione degli input non validi, da insegnare nella tappa appropriata senza anticipare contenuti.

**Criterio di completamento della progettazione:** obiettivi, spiegazioni, esempi, esercizi, debugging, recupero, due mini-test e mini-Boss sono definiti in modo verificabile. L'implementazione nel gioco, la localizzazione inglese effettiva e i test nell'interprete integrato restano attività successive e non sono dichiarati completati.
