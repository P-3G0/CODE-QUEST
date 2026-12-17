# CODE QUEST 2.0 — Tappa 9: Gli scaffali organizzati

**Stato:** proposta didattica dettagliata, da validare  
**Percorso:** Python — Livello 1 — Nerd — Supermercato  
**Prerequisiti:** tappe 1–8  
**Syllabus di riferimento:** `docs/SYLLABUS_PYTHON_LIVELLO_1.md`

> Documento di progettazione. Non modifica la Project Bible, la grafica, gli asset o il codice del gioco.

## 1. Obiettivi didattici

Al termine il giocatore deve saper:
- creare una lista.
- leggere elementi tramite indice.
- riconoscere che gli indici partono da zero.
- modificare e aggiungere elementi con append.
- usare len e scorrere una lista con for.

**Fuori ambito:** argomenti successivi non ancora spiegati. Nessun esercizio deve richiedere sintassi futura.

## 2. Scenario narrativo

I prodotti sono sparsi in cartellini separati. Il magazzino ha bisogno di un inventario unico, aggiornabile e consultabile.

**Dialogo iniziale:**
- Addetto: «Il reparto non funziona più come dovrebbe!»
- Nerd: «Prima capiamo la regola, poi proviamo il programma con dati controllati.»
- Mentore Nerd: «Ogni soluzione deve produrre un risultato verificabile, non soltanto sembrare corretta.»

## 3. Lezione interattiva

### 3.1 Creare una lista

~~~python
prodotti = ["Pane", "Latte", "Mele"]
print(prodotti)
~~~

**Output atteso:**

~~~text
['Pane', 'Latte', 'Mele']
~~~

Una lista raccoglie più elementi in un unico contenitore. Gli elementi sono separati da virgole e racchiusi tra parentesi quadre.

### 3.2 Leggere gli elementi con gli indici

~~~python
prodotti = ["Pane", "Latte", "Mele"]
print(prodotti[0])
print(prodotti[2])
~~~

**Output atteso:**

~~~text
Pane
Mele
~~~

Gli indici partono da zero: il primo elemento è in posizione 0, il secondo in posizione 1.

### 3.3 Modificare e aggiungere

~~~python
prodotti = ["Pane", "Latte"]
prodotti[1] = "Yogurt"
prodotti.append("Mele")
print(prodotti)
~~~

**Output atteso:**

~~~text
['Pane', 'Yogurt', 'Mele']
~~~

L'assegnazione a un indice modifica un elemento esistente. append() aggiunge un nuovo elemento in fondo.

### 3.4 Lunghezza e ciclo for

~~~python
prodotti = ["Pane", "Latte", "Mele"]
print(len(prodotti))
for prodotto in prodotti:
    print(prodotto)
~~~

**Output atteso:**

~~~text
3
Pane
Latte
Mele
~~~

len() restituisce quanti elementi contiene la lista. for può attraversare direttamente gli elementi, uno alla volta.

## 4. Laboratorio

### Laboratorio A — Guidato: Guidato — Crea l'inventario

**Consegna:** Crea una lista con Pane, Latte e Mele e stampa il secondo elemento.

**Soluzione di riferimento:**

~~~python
prodotti = ["Pane", "Latte", "Mele"]
print(prodotti[1])
~~~

**Output atteso:**

~~~text
Latte
~~~

### Laboratorio B — Semi-guidato: Semi-guidato — Aggiorna lo scaffale

**Consegna:** Sostituisci Latte con Yogurt usando indice 1 e aggiungi Pere con append.

**Soluzione di riferimento:**

~~~python
prodotti = ["Pane", "Latte", "Mele"]
prodotti[1] = "Yogurt"
prodotti.append("Pere")
print(prodotti)
~~~

**Output atteso:**

~~~text
['Pane', 'Yogurt', 'Mele', 'Pere']
~~~

### Laboratorio C — Autonomo: Autonomo — Conteggio prodotti

**Consegna:** Crea una lista di quattro prodotti, stampa len(lista) e poi stampa ogni prodotto con for.

**Soluzione di riferimento:**

~~~python
prodotti = ["Pane", "Latte", "Mele", "Pere"]
print(len(prodotti))
for prodotto in prodotti:
    print(prodotto)
~~~

**Output atteso:**

~~~text
4
Pane
Latte
Mele
Pere
~~~

**Criteri di verifica:** esecuzione senza errori, risultato atteso, uso effettivo del concetto studiato e verifica con dati diversi da quelli dell'esempio quando previsto.

## 5. Debugging guidato

### Errore 1 — Indice errato

Codice difettoso:

~~~python
prodotti = ["Pane", "Latte"]
print(prodotti[2])
~~~

- **Indizio:** Con due elementi gli indici validi sono 0 e 1. Il terzo elemento non esiste.
- **Correzione:**

~~~python
print(prodotti[1])
~~~

### Errore 2 — Indice parte da zero

Codice difettoso:

~~~python
prodotti = ["Pane", "Latte", "Mele"]
print(prodotti[1])
~~~

- **Indizio:** L'indice 1 indica il secondo elemento, non il primo.
- **Correzione:**

~~~python
print(prodotti[0])
~~~

### Errore 3 — Append scritto senza parentesi

Codice difettoso:

~~~python
prodotti.append "Mele"
~~~

- **Indizio:** append è un metodo e la chiamata richiede le parentesi.
- **Correzione:**

~~~python
prodotti.append("Mele")
~~~

### Errore 4 — Modifica invece di aggiunta

Codice difettoso:

~~~python
prodotti = ["Pane", "Latte"]
prodotti[2] = "Mele"
~~~

- **Indizio:** L'indice 2 non esiste ancora. Per aggiungere in fondo usa append.
- **Correzione:**

~~~python
prodotti.append("Mele")
~~~

Dopo la spiegazione, proporre un caso equivalente con dati diversi. Il giocatore deve correggerlo senza limitarsi a copiare.

## 6. Mini-test — versione A

**10 domande, 1 punto ciascuna. Soglia: 9/10.** Una domanda alla volta, con spiegazione dopo ogni risposta.

### Domanda 1 — Come si scrive una lista?

A. {1,2} · B. [1,2] · C. (1,2) · D. <1,2>

**Corretta:** B.  
**Spiegazione:** Le liste Python usano parentesi quadre.

### Domanda 2 — Da quale indice parte una lista?

A. 1 · B. 0 · C. -1 · D. 2

**Corretta:** B.  
**Spiegazione:** Il primo elemento ha indice zero.

### Domanda 3 — Quale elemento è prodotti[1]?

A. Il primo · B. Il secondo · C. Il terzo · D. Nessuno

**Corretta:** B.  
**Spiegazione:** L'indice 1 individua il secondo elemento.

### Domanda 4 — A cosa serve append()?

A. A cancellare · B. Ad aggiungere in fondo · C. A ordinare · D. A contare

**Corretta:** B.  
**Spiegazione:** append aggiunge un elemento alla fine della lista.

### Domanda 5 — Che cosa restituisce len(prodotti)?

A. Il primo prodotto · B. Il numero di elementi · C. L'ultimo prodotto · D. Il tipo

**Corretta:** B.  
**Spiegazione:** len restituisce la lunghezza della lista.

### Domanda 6 — Come si modifica il secondo elemento?

A. lista[1] = valore · B. lista[2] = valore · C. lista.append[1] · D. len(lista)=valore

**Corretta:** A.  
**Spiegazione:** Il secondo elemento ha indice 1.

### Domanda 7 — Quale indice è valido per una lista di 3 elementi?

A. 3 · B. 0 · C. 4 · D. 5

**Corretta:** B.  
**Spiegazione:** Gli indici sono 0, 1 e 2.

### Domanda 8 — Quale ciclo attraversa direttamente una lista?

A. for elemento in lista · B. if lista · C. def lista · D. input lista

**Corretta:** A.  
**Spiegazione:** for può assegnare a una variabile ciascun elemento.

### Domanda 9 — Quanti elementi ha ["A", "B", "C"]?

A. 2 · B. 3 · C. 4 · D. 1

**Corretta:** B.  
**Spiegazione:** La lista contiene tre elementi.

### Domanda 10 — Quale istruzione aggiunge Pere alla lista prodotti?

A. prodotti.len("Pere") · B. prodotti.append("Pere") · C. append.prodotti · D. prodotti[3] senza assegnazione

**Corretta:** B.  
**Spiegazione:** append inserisce il nuovo elemento in fondo.

## 7. Mini-test — versione B per il recupero

La versione B è un set alternativo, da usare dopo un ripasso mirato e non nello stesso tentativo della versione A.

### Domanda 1 — Quali parentesi delimitano una lista?

A. tonde · B. quadre · C. graffe · D. angolari

**Corretta:** B.  
**Spiegazione:** Le liste si scrivono tra parentesi quadre.

### Domanda 2 — Qual è l'indice del primo elemento?

A. 0 · B. 1 · C. 2 · D. -2

**Corretta:** A.  
**Spiegazione:** Gli indici iniziano da zero.

### Domanda 3 — In ["Riso", "Pasta"], cosa restituisce lista[0]?

A. Pasta · B. Riso · C. 0 · D. Errore

**Corretta:** B.  
**Spiegazione:** Il primo elemento si trova all'indice zero.

### Domanda 4 — Quale metodo aggiunge un elemento in fondo?

A. len · B. type · C. append · D. input

**Corretta:** C.  
**Spiegazione:** append aggiunge un elemento.

### Domanda 5 — Se una lista ha 5 elementi, quanto vale len(lista)?

A. 0 · B. 4 · C. 5 · D. 6

**Corretta:** C.  
**Spiegazione:** len conta gli elementi, non l'indice finale.

### Domanda 6 — Quale istruzione cambia il terzo elemento?

A. lista[2] = nuovo · B. lista[3] = nuovo · C. lista.append[2] · D. len(lista)

**Corretta:** A.  
**Spiegazione:** Il terzo elemento ha indice 2.

### Domanda 7 — Qual è l'ultimo indice di una lista con 4 elementi?

A. 4 · B. 3 · C. 2 · D. 5

**Corretta:** B.  
**Spiegazione:** Gli indici vanno da 0 a 3.

### Domanda 8 — Che cosa stampa for x in [2,4]: print(x)?

A. 2 e 4 · B. solo 2 · C. 0 e 1 · D. la lista come testo

**Corretta:** A.  
**Spiegazione:** Il ciclo visita ogni elemento.

### Domanda 9 — Quale operazione aggiunge Latte a prodotti?

A. prodotti.append("Latte") · B. len(prodotti) · C. prodotti[0] · D. type(prodotti)

**Corretta:** A.  
**Spiegazione:** append inserisce Latte in coda.

### Domanda 10 — Quale affermazione è corretta?

A. len restituisce l'ultimo indice · B. gli indici partono da 1 · C. append aggiunge in fondo · D. una lista contiene un solo valore

**Corretta:** C.  
**Spiegazione:** append aggiunge un elemento alla fine.

## 8. Mini-Boss — Il Riordinatore di Scaffali

**Sblocco:** soltanto dopo il superamento del mini-test con almeno 9/10 e l'acquisizione dell'oggetto-conoscenza **Inventario Tascabile**.

### Situazione

L'inventario ha due guasti: il secondo prodotto viene modificato nella posizione sbagliata e il nuovo prodotto viene scritto sul cartellino senza essere aggiunto alla lista.

### Codice difettoso

```python
prodotti = ["Pane", "Latte", "Mele"]

# Il Latte deve diventare Yogurt
prodotti[2] = "Yogurt"

# Aggiungi Pere in fondo alla lista
prodotti.append = "Pere"

print(prodotti)
print(len(prodotti))
for prodotto in prodotti:
    print(prodotto)
```

### Consegna

Correggi il programma in modo che:
1. Latte venga sostituito da Yogurt;
2. Pere venga aggiunto in fondo con append();
3. la lista contenga quattro prodotti;
4. il ciclo mostri tutti i prodotti nell'ordine corretto.

### Output atteso

```text
['Pane', 'Yogurt', 'Mele', 'Pere']
4
Pane
Yogurt
Mele
Pere
```

### Casi di prova

| Caso | Lista iniziale | Modifica richiesta | Risultato |
|---|---|---|---|
| A | Pane, Latte, Mele | sostituisci indice 1 con Yogurt; aggiungi Pere | Pane, Yogurt, Mele, Pere |
| B | Riso, Pasta, Uova | sostituisci indice 1 con Farro; aggiungi Latte | Riso, Farro, Uova, Latte |
| C | Acqua, Succo | sostituisci indice 0 con Tè; aggiungi Caffè | Tè, Succo, Caffè |

### Valutazione deterministica

La vittoria richiede tutti i criteri:
- la modifica usa l'indice corretto;
- l'aggiunta usa una chiamata valida a append();
- la lunghezza finale è corretta;
- il ciclo visita tutti gli elementi nell'ordine atteso;
- i risultati cambiano correttamente quando cambia la lista iniziale.

### Recupero

- Viene modificato il prodotto sbagliato: richiamare gli indici a partire da zero.
- La lista non cresce: ricordare che append() è un metodo da chiamare con parentesi.
- Il ciclo salta un elemento: verificare che iteri direttamente sulla lista.

Dopo la spiegazione, proporre una nuova lista. Nessuna perdita di XP, oggetti o progressi.

**Ricompensa:** oggetto-conoscenza **Inventario Tascabile**; XP da definire nel bilanciamento generale; sblocco della tappa successiva.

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
