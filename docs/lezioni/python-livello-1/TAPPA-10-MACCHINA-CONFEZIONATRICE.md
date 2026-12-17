# CODE QUEST 2.0 — Tappa 10: La macchina confezionatrice

**Stato:** proposta didattica dettagliata, da validare  
**Percorso:** Python — Livello 1 — Nerd — Supermercato  
**Prerequisiti:** tappe 1–9  
**Syllabus di riferimento:** `docs/SYLLABUS_PYTHON_LIVELLO_1.md`

> Documento di progettazione. Non modifica la Project Bible, la grafica, gli asset o il codice del gioco.

## 1. Obiettivi didattici

Al termine il giocatore deve saper:
- definire una funzione con def.
- chiamare una funzione.
- passare argomenti ai parametri.
- restituire un risultato con return.
- distinguere return da print.
- riutilizzare una funzione con dati diversi.

**Fuori ambito:** argomenti successivi non ancora spiegati. Nessun esercizio deve richiedere sintassi futura.

## 2. Scenario narrativo

La macchina confezionatrice ripete calcoli in ogni reparto, ma le istruzioni sono copiate e incoerenti. Il giocatore deve creare procedure riutilizzabili.

**Dialogo iniziale:**
- Addetto: «Il reparto non funziona più come dovrebbe!»
- Nerd: «Prima capiamo la regola, poi proviamo il programma con dati controllati.»
- Mentore Nerd: «Ogni soluzione deve produrre un risultato verificabile, non soltanto sembrare corretta.»

## 3. Lezione interattiva

### 3.1 Definire e chiamare una funzione

~~~python
def saluta():
    print("Benvenuto")

saluta()
~~~

**Output atteso:**

~~~text
Benvenuto
~~~

def definisce una funzione. Il corpo è indentato. La funzione viene eseguita quando la chiami con il suo nome e le parentesi.

### 3.2 Parametri e argomenti

~~~python
def saluta(nome):
    print("Ciao", nome)

saluta("Marta")
saluta("Luca")
~~~

**Output atteso:**

~~~text
Ciao Marta
Ciao Luca
~~~

Il parametro è il nome indicato nella definizione; l'argomento è il valore passato quando la funzione viene chiamata.

### 3.3 Restituire un valore con return

~~~python
def calcola_totale(prezzo, quantita):
    totale = prezzo * quantita
    return totale

risultato = calcola_totale(2.50, 3)
print(risultato)
~~~

**Output atteso:**

~~~text
7.5
~~~

return restituisce un valore al punto in cui la funzione è stata chiamata. Il risultato può essere assegnato a una variabile.

### 3.4 print non è return

~~~python
def doppio(numero):
    print(numero * 2)

def doppio_valore(numero):
    return numero * 2

risultato = doppio_valore(4)
print(risultato)
~~~

**Output atteso:**

~~~text
8
~~~

print mostra qualcosa sullo schermo; return consegna un valore al programma. Sono operazioni diverse.

## 4. Laboratorio

### Laboratorio A — Guidato: Guidato — Funzione di saluto

**Consegna:** Definisci saluta() che stampa Benvenuto e chiamala una volta.

**Soluzione di riferimento:**

~~~python
def saluta():
    print("Benvenuto")

saluta()
~~~

**Output atteso:**

~~~text
Benvenuto
~~~

### Laboratorio B — Semi-guidato: Semi-guidato — Prezzo con quantità

**Consegna:** Definisci totale(prezzo, quantita) che restituisce il prodotto e prova con 2.00 e 4.

**Soluzione di riferimento:**

~~~python
def totale(prezzo, quantita):
    return prezzo * quantita

risultato = totale(2.00, 4)
print(risultato)
~~~

**Output atteso:**

~~~text
8.0
~~~

### Laboratorio C — Autonomo: Autonomo — Riepilogo riutilizzabile

**Consegna:** Crea una funzione calcola_totale che riceve prezzo e quantità e restituisce il totale. Chiamala due volte con dati differenti e stampa entrambi i risultati.

**Soluzione di riferimento:**

~~~python
def calcola_totale(prezzo, quantita):
    return prezzo * quantita

print(calcola_totale(1.50, 2))
print(calcola_totale(2.25, 4))
~~~

**Output atteso:**

~~~text
3.0
9.0
~~~

**Criteri di verifica:** esecuzione senza errori, risultato atteso, uso effettivo del concetto studiato e verifica con dati diversi da quelli dell'esempio quando previsto.

## 5. Debugging guidato

### Errore 1 — Funzione definita ma mai chiamata

Codice difettoso:

~~~python
def saluta():
    print("Ciao")
~~~

- **Indizio:** Definire una funzione non la esegue. Devi chiamarla.
- **Correzione:**

~~~python
def saluta():
    print("Ciao")

saluta()
~~~

### Errore 2 — Mancano le parentesi nella chiamata

Codice difettoso:

~~~python
def saluta():
    print("Ciao")
saluta
~~~

- **Indizio:** Il nome da solo non invoca la funzione. Aggiungi le parentesi.
- **Correzione:**

~~~python
saluta()
~~~

### Errore 3 — Parametro non fornito

Codice difettoso:

~~~python
def saluta(nome):
    print(nome)
saluta()
~~~

- **Indizio:** La funzione richiede un argomento per il parametro nome.
- **Correzione:**

~~~python
saluta("Marta")
~~~

### Errore 4 — print usato al posto di return

Codice difettoso:

~~~python
def totale(prezzo, quantita):
    print(prezzo * quantita)
risultato = totale(2, 3)
print(risultato)
~~~

- **Indizio:** La funzione mostra il risultato ma non lo restituisce: risultato riceve None. Usa return.
- **Correzione:**

~~~python
def totale(prezzo, quantita):
    return prezzo * quantita
risultato = totale(2, 3)
print(risultato)
~~~

Dopo la spiegazione, proporre un caso equivalente con dati diversi. Il giocatore deve correggerlo senza limitarsi a copiare.

## 6. Mini-test — versione A

**10 domande, 1 punto ciascuna. Soglia: 9/10.** Una domanda alla volta, con spiegazione dopo ogni risposta.

### Domanda 1 — Quale parola definisce una funzione?

A. if · B. def · C. for · D. input

**Corretta:** B.  
**Spiegazione:** def introduce una definizione di funzione.

### Domanda 2 — Come si esegue una funzione saluta senza parametri?

A. saluta · B. saluta() · C. def saluta · D. print saluta

**Corretta:** B.  
**Spiegazione:** La chiamata usa il nome seguito da parentesi.

### Domanda 3 — Che cos'è un parametro?

A. Un nome nella definizione della funzione · B. Un output · C. Un commento · D. Un ciclo

**Corretta:** A.  
**Spiegazione:** Il parametro riceve il valore passato alla chiamata.

### Domanda 4 — Che cos'è un argomento?

A. Il valore passato alla chiamata · B. Il nome def · C. Il corpo · D. Un tipo

**Corretta:** A.  
**Spiegazione:** L'argomento è il dato fornito quando si invoca la funzione.

### Domanda 5 — A cosa serve return?

A. A stampare sempre · B. A restituire un valore · C. A ripetere · D. A creare una lista

**Corretta:** B.  
**Spiegazione:** return consegna il risultato al chiamante.

### Domanda 6 — Qual è la differenza tra print e return?

A. Nessuna · B. print mostra, return restituisce · C. print restituisce, return stampa · D. Entrambi definiscono funzioni

**Corretta:** B.  
**Spiegazione:** Sono due operazioni differenti.

### Domanda 7 — Quanti argomenti richiede f(a,b)?

A. 0 · B. 1 · C. 2 · D. 3

**Corretta:** C.  
**Spiegazione:** La definizione presenta due parametri.

### Domanda 8 — Che cosa accade se definisci ma non chiami una funzione?

A. Si esegue automaticamente · B. Il corpo non viene eseguito · C. Python la cancella · D. Diventa una lista

**Corretta:** B.  
**Spiegazione:** La funzione deve essere chiamata per eseguire il corpo.

### Domanda 9 — Quale istruzione restituisce il doppio?

A. print(n*2) · B. return n*2 · C. def n*2 · D. input(n*2)

**Corretta:** B.  
**Spiegazione:** return restituisce il valore calcolato.

### Domanda 10 — Perché riutilizzare una funzione?

A. Per duplicare codice · B. Per richiamare la stessa procedura con dati diversi · C. Per evitare variabili · D. Per fermare Python

**Corretta:** B.  
**Spiegazione:** Una funzione consente di riutilizzare istruzioni.

## 7. Mini-test — versione B per il recupero

La versione B è un set alternativo, da usare dopo un ripasso mirato e non nello stesso tentativo della versione A.

### Domanda 1 — Quale parola introduce una funzione?

A. return · B. def · C. while · D. elif

**Corretta:** B.  
**Spiegazione:** La definizione inizia con def.

### Domanda 2 — Quale chiamata è corretta?

A. calcola(2,3) · B. def calcola(2,3) · C. return calcola · D. input calcola

**Corretta:** A.  
**Spiegazione:** La chiamata usa il nome e gli argomenti tra parentesi.

### Domanda 3 — In def doppio(numero), quale è il parametro?

A. doppio · B. numero · C. def · D. nessuno

**Corretta:** B.  
**Spiegazione:** numero è il parametro dichiarato.

### Domanda 4 — In doppio(5), quale è l'argomento?

A. doppio · B. 5 · C. numero · D. def

**Corretta:** B.  
**Spiegazione:** 5 è il valore passato alla funzione.

### Domanda 5 — Quale istruzione consegna il totale al chiamante?

A. print(totale) · B. return totale · C. input(totale) · D. type(totale)

**Corretta:** B.  
**Spiegazione:** return restituisce il valore.

### Domanda 6 — Se una funzione esegue solo print(6), che cosa restituisce implicitamente?

A. 6 · B. None · C. True · D. "6"

**Corretta:** B.  
**Spiegazione:** Senza return esplicito, il risultato della chiamata è None.

### Domanda 7 — Quando viene eseguito il corpo della funzione?

A. Quando viene definita · B. Quando viene chiamata · C. Quando viene commentata · D. Mai

**Corretta:** B.  
**Spiegazione:** La chiamata avvia l'esecuzione.

### Domanda 8 — Quanti parametri ha def prezzo(a,b,c)?

A. 1 · B. 2 · C. 3 · D. 0

**Corretta:** C.  
**Spiegazione:** La definizione elenca tre parametri.

### Domanda 9 — Quale vantaggio offre una funzione?

A. Riutilizzo del codice · B. Evita ogni errore · C. Sostituisce Python · D. Trasforma tutto in testo

**Corretta:** A.  
**Spiegazione:** La stessa procedura può essere richiamata con valori differenti.

### Domanda 10 — Quale funzione restituisce il prodotto di prezzo e quantità?

A. def totale(p,q): return p*q · B. def totale(p,q): print(p*q) · C. print(p*q) · D. input(p*q)

**Corretta:** A.  
**Spiegazione:** La versione con return restituisce il risultato.

## 8. Mini-Boss — Il Confezionatore Difettoso

**Sblocco:** soltanto dopo il superamento del mini-test con almeno 9/10 e l'acquisizione dell'oggetto-conoscenza **Modulo Riutilizzabile**.

### Situazione

La macchina confezionatrice calcola il totale ma lo stampa soltanto a video. Il reparto successivo deve poter riutilizzare quel valore, ma la funzione non lo restituisce.

### Codice difettoso

```python
def calcola_totale(prezzo, quantita):
    print(prezzo * quantita)

totale_pane = calcola_totale(1.50, 3)
totale_latte = calcola_totale(1.20, 5)

print("Riepilogo")
print(totale_pane)
print(totale_latte)
```

### Consegna

Correggi la funzione affinché restituisca il totale con return. Mantieni le due chiamate con dati differenti e mostra i risultati nel riepilogo. Non assegnare direttamente i totali alle variabili.

### Output atteso

```text
Riepilogo
4.5
6.0
```

### Casi di prova

| Caso | Prezzo | Quantità | Risultato atteso |
|---|---:|---:|---:|
| A | 1.50 | 3 | 4.5 |
| B | 1.20 | 5 | 6.0 |
| C | 2.25 | 4 | 9.0 |

Il runner deve invocare la funzione con tutti e tre i casi e controllare il valore restituito. Il controllo non deve basarsi soltanto sulla presenza della parola return.

### Valutazione deterministica

La vittoria richiede tutti i criteri:
- la funzione riceve prezzo e quantità tramite parametri;
- restituisce il risultato al chiamante;
- le chiamate con dati differenti producono i valori corretti;
- il riepilogo mostra i risultati restituiti;
- la soluzione non contiene totali codificati al posto del calcolo.

Per i valori decimali il runner confronta numeri con una tolleranza definita.

### Recupero

- Le variabili ricevono None: indizio sulla differenza tra print() e return.
- La funzione calcola un solo caso: suggerimento sul riutilizzo con argomenti differenti.
- Il risultato è fisso: chiedere di seguire il flusso dal parametro al valore restituito.

Dopo la spiegazione, proporre nuovi prezzi e quantità. Nessuna perdita di XP, oggetti o progressi.

**Ricompensa:** oggetto-conoscenza **Modulo Riutilizzabile**; XP da definire nel bilanciamento generale; sblocco del Boss finale del Livello 1.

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
