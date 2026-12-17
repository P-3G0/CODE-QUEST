# CODE QUEST 2.0 — Tappa 7: Le porte automatiche del reparto

**Stato:** proposta didattica dettagliata, da validare  
**Percorso:** Python — Livello 1 — Nerd — Supermercato  
**Prerequisiti:** tappe 1–6  
**Syllabus di riferimento:** `docs/SYLLABUS_PYTHON_LIVELLO_1.md`

> Documento di progettazione. Non modifica la Project Bible, la grafica, gli asset o il codice del gioco.

## 1. Obiettivi didattici

Al termine il giocatore deve saper:
- scrivere una condizione con if.
- aggiungere alternative con elif e else.
- prevedere quale ramo viene eseguito.
- rispettare i blocchi e l'indentazione.
- gestire soglie e casi limite semplici.

**Fuori ambito:** argomenti successivi non ancora spiegati. Nessun esercizio deve richiedere sintassi futura.

## 2. Scenario narrativo

Le porte del magazzino si aprono e chiudono senza criterio. Il sistema deve decidere quale messaggio mostrare in base alla quantità e al prezzo.

**Dialogo iniziale:**
- Addetto: «Il reparto non funziona più come dovrebbe!»
- Nerd: «Prima capiamo la regola, poi proviamo il programma con dati controllati.»
- Mentore Nerd: «Ogni soluzione deve produrre un risultato verificabile, non soltanto sembrare corretta.»

## 3. Lezione interattiva

### 3.1 La prima decisione

~~~python
scorta = 8
if scorta > 0:
    print("Prodotto disponibile")
~~~

**Output atteso:**

~~~text
Prodotto disponibile
~~~

if esegue il blocco indentato soltanto quando la condizione è True. Se è False, il blocco viene saltato.

### 3.2 Il ramo alternativo else

~~~python
scorta = 0
if scorta > 0:
    print("Disponibile")
else:
    print("Esaurito")
~~~

**Output atteso:**

~~~text
Esaurito
~~~

else gestisce il caso in cui la condizione dell'if è falsa. Non richiede una condizione dopo la parola else.

### 3.3 Più alternative con elif

~~~python
quantita = 2
if quantita == 0:
    print("Esaurito")
elif quantita < 5:
    print("Scorta bassa")
else:
    print("Scorta regolare")
~~~

**Output atteso:**

~~~text
Scorta bassa
~~~

Python controlla le condizioni dall'alto verso il basso. Esegue il primo ramo vero e salta gli altri.

### 3.4 Indentazione e casi limite

~~~python
prezzo = 5.00
if prezzo <= 5.00:
    print("Prezzo entro soglia")
else:
    print("Prezzo oltre soglia")
~~~

**Output atteso:**

~~~text
Prezzo entro soglia
~~~

Le istruzioni appartenenti a un blocco devono avere la stessa indentazione. <= include esattamente il valore 5.00.

## 4. Laboratorio

### Laboratorio A — Guidato: Guidato — Porta del magazzino

**Consegna:** Se la quantità è maggiore di zero stampa Disponibile.

**Soluzione di riferimento:**

~~~python
quantita = 6
if quantita > 0:
    print("Disponibile")
~~~

**Output atteso:**

~~~text
Disponibile
~~~

### Laboratorio B — Semi-guidato: Semi-guidato — Scorta esaurita

**Consegna:** Completa if/else: con quantità zero stampa Esaurito, altrimenti Disponibile.

**Soluzione di riferimento:**

~~~python
quantita = 0
if quantita == 0:
    print("Esaurito")
else:
    print("Disponibile")
~~~

**Output atteso:**

~~~text
Esaurito
~~~

### Laboratorio C — Autonomo: Autonomo — Fasce di scorta

**Consegna:** Usa if/elif/else: 0 = Esaurito; da 1 a 4 = Scorta bassa; oltre 4 = Scorta regolare. Prova con quantità 3.

**Soluzione di riferimento:**

~~~python
quantita = 3
if quantita == 0:
    print("Esaurito")
elif quantita < 5:
    print("Scorta bassa")
else:
    print("Scorta regolare")
~~~

**Output atteso:**

~~~text
Scorta bassa
~~~

**Criteri di verifica:** esecuzione senza errori, risultato atteso, uso effettivo del concetto studiato e verifica con dati diversi da quelli dell'esempio quando previsto.

## 5. Debugging guidato

### Errore 1 — Manca il simbolo dei due punti

Codice difettoso:

~~~python
if prezzo > 2.00
    print("Caro")
~~~

- **Indizio:** Dopo la condizione di if serve :.
- **Correzione:**

~~~python
if prezzo > 2.00:
    print("Caro")
~~~

### Errore 2 — Indentazione assente

Codice difettoso:

~~~python
if scorta > 0:
print("Disponibile")
~~~

- **Indizio:** Il print deve essere indentato perché appartiene al blocco if.
- **Correzione:**

~~~python
if scorta > 0:
    print("Disponibile")
~~~

### Errore 3 — Usato else con condizione

Codice difettoso:

~~~python
if scorta > 0:
    print("Disponibile")
else scorta == 0:
    print("Esaurito")
~~~

- **Indizio:** else non porta una condizione. Se serve un'altra condizione si usa elif.
- **Correzione:**

~~~python
if scorta > 0:
    print("Disponibile")
else:
    print("Esaurito")
~~~

### Errore 4 — Ordine delle soglie sbagliato

Codice difettoso:

~~~python
voto = 8
if voto >= 5:
    print("Sufficiente")
elif voto >= 8:
    print("Ottimo")
~~~

- **Indizio:** Il ramo voto >= 5 intercetta anche 8. Metti prima la condizione più specifica.
- **Correzione:**

~~~python
if voto >= 8:
    print("Ottimo")
elif voto >= 5:
    print("Sufficiente")
~~~

Dopo la spiegazione, proporre un caso equivalente con dati diversi. Il giocatore deve correggerlo senza limitarsi a copiare.

## 6. Mini-test — versione A

**10 domande, 1 punto ciascuna. Soglia: 9/10.** Una domanda alla volta, con spiegazione dopo ogni risposta.

### Domanda 1 — Quale parola avvia una condizione?

A. for · B. if · C. def · D. print

**Corretta:** B.  
**Spiegazione:** if avvia una decisione condizionale.

### Domanda 2 — Quando viene eseguito il blocco if?

A. Sempre · B. Quando la condizione è True · C. Quando è False · D. Mai

**Corretta:** B.  
**Spiegazione:** Il blocco if viene eseguito se la condizione è vera.

### Domanda 3 — A cosa serve else?

A. A ripetere · B. A gestire il caso alternativo · C. A definire una funzione · D. A creare una lista

**Corretta:** B.  
**Spiegazione:** else gestisce il caso in cui i controlli precedenti non sono veri.

### Domanda 4 — A cosa serve elif?

A. A controllare un'altra condizione · B. A stampare · C. A terminare Python · D. A convertire testo

**Corretta:** A.  
**Spiegazione:** elif aggiunge un controllo alternativo.

### Domanda 5 — Che cosa manca dopo if prezzo > 2?

A. Una virgola · B. Due punti · C. Una parentesi quadra · D. Un punto

**Corretta:** B.  
**Spiegazione:** La riga che apre il blocco termina con due punti.

### Domanda 6 — Perché si usa l'indentazione?

A. Per decorazione · B. Per delimitare il blocco · C. Per convertire valori · D. Per commentare

**Corretta:** B.  
**Spiegazione:** L'indentazione indica quali istruzioni appartengono al blocco.

### Domanda 7 — Con x=0, quale ramo viene eseguito? if x>0: A else: B

A. A · B. B · C. entrambi · D. nessuno

**Corretta:** B.  
**Spiegazione:** La condizione è falsa, quindi viene eseguito else.

### Domanda 8 — Quale simbolo include l'uguaglianza in una soglia massima?

A. < · B. <= · C. != · D. >

**Corretta:** B.  
**Spiegazione:** <= significa minore o uguale.

### Domanda 9 — Quale ramo viene controllato per primo?

A. else · B. l'ultimo elif · C. if · D. tutti insieme

**Corretta:** C.  
**Spiegazione:** Python valuta dall'alto verso il basso.

### Domanda 10 — Che cosa succede dopo il primo ramo vero?

A. Esegue anche gli altri · B. Salta gli altri rami della stessa struttura · C. Ricomincia · D. Errore

**Corretta:** B.  
**Spiegazione:** Viene eseguito un solo ramo della catena if/elif/else.

## 7. Mini-test — versione B per il recupero

La versione B è un set alternativo, da usare dopo un ripasso mirato e non nello stesso tentativo della versione A.

### Domanda 1 — Quale parola introduce un'alternativa condizionale?

A. elif · B. input · C. return · D. while

**Corretta:** A.  
**Spiegazione:** elif controlla una condizione alternativa.

### Domanda 2 — Quando viene eseguito else?

A. Quando tutti i controlli precedenti sono falsi · B. Sempre · C. Prima di if · D. Solo con numeri

**Corretta:** A.  
**Spiegazione:** else è il ramo finale alternativo.

### Domanda 3 — Qual è il risultato se n=4 e si verifica n<5?

A. False · B. True · C. 5 · D. Errore

**Corretta:** B.  
**Spiegazione:** Quattro è minore di cinque.

### Domanda 4 — Quale riga è scritta correttamente?

A. if x > 2: · B. if x > 2 · C. if: x > 2 · D. if (x > 2) then

**Corretta:** A.  
**Spiegazione:** La sintassi Python usa i due punti.

### Domanda 5 — Dove va il print del blocco if?

A. A caso · B. Indentato sotto if · C. Prima di if · D. Tra le parentesi

**Corretta:** B.  
**Spiegazione:** L'indentazione lo collega al blocco.

### Domanda 6 — Se la condizione if è falsa e non c'è else?

A. Il blocco viene saltato · B. Il programma si chiude sempre · C. La condizione diventa vera · D. Parte un ciclo

**Corretta:** A.  
**Spiegazione:** Senza else non viene eseguito alcun ramo alternativo.

### Domanda 7 — Quale struttura gestisce tre fasce?

A. if/elif/else · B. print/input · C. def/return · D. try/except

**Corretta:** A.  
**Spiegazione:** La catena può controllare più condizioni.

### Domanda 8 — Se prezzo=5, quanto vale prezzo <= 5?

A. False · B. True · C. 0 · D. 5

**Corretta:** B.  
**Spiegazione:** Il simbolo <= include l'uguaglianza.

### Domanda 9 — Quale condizione deve stare prima per distinguere voto >= 8 da voto >= 5?

A. >=5 · B. >=8 · C. ==0 · D. !=5

**Corretta:** B.  
**Spiegazione:** La soglia più alta deve essere verificata prima.

### Domanda 10 — Quanti rami di una catena if/elif/else vengono eseguiti al massimo?

A. Tutti · B. Due · C. Uno · D. Nessuno sempre

**Corretta:** C.  
**Spiegazione:** Viene eseguito il primo ramo la cui condizione è vera, oppure else.

## 8. Mini-Boss — Il Direttore dei Reparti

**Sblocco:** soltanto dopo il superamento del mini-test con almeno 9/10 e l'acquisizione dell'oggetto-conoscenza **Chiave Condizionale**.

### Situazione

Le porte automatiche classificano male le scorte. Il ramo generico viene controllato prima di quello specifico: di conseguenza, le scorte basse vengono etichettate come regolari.

### Codice difettoso

```python
quantita = 3

if quantita == 0:
    print("Esaurito")
elif quantita > 0:
    print("Scorta regolare")
elif quantita < 5:
    print("Scorta bassa")
else:
    print("Valore non previsto")
```

### Consegna

Riordina e correggi le condizioni affinché:
- quantità uguale a zero → Esaurito;
- quantità da 1 a 4 → Scorta bassa;
- quantità pari o superiore a 5 → Scorta regolare.

Non eliminare la distinzione tra i tre casi.

### Risultato atteso per i dati iniziali

```text
Scorta bassa
```

### Casi di prova

| Caso | Quantità | Output atteso |
|---|---:|---|
| A — esaurito | 0 | Esaurito |
| B — scorta bassa | 3 | Scorta bassa |
| C — scorta regolare | 5 | Scorta regolare |

### Valutazione deterministica

La vittoria richiede tutti i criteri:
- il programma termina senza errori;
- i tre casi raggiungono il ramo corretto;
- le condizioni sono ordinate in modo da non rendere irraggiungibile un ramo;
- il programma usa i valori di prova e non messaggi fissi.

### Recupero

- Il caso 3 viene classificato come regolare: suggerimento sull'ordine dei rami.
- Il caso 0 è errato: suggerimento sulla condizione di uguaglianza.
- Un ramo non viene mai eseguito: mostrare quale condizione precedente lo intercetta.

Dopo la spiegazione, proporre nuovi valori per ciascuna fascia. Nessuna perdita di XP, oggetti o progressi.

**Ricompensa:** oggetto-conoscenza **Chiave Condizionale**; XP da definire nel bilanciamento generale; sblocco della tappa successiva.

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
