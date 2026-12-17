# CODE QUEST 2.0 — Boss finale Python Livello 1: Il Direttore del Supermercato

**Stato:** proposta didattica e tecnica da validare  
**Prerequisiti:** completamento delle tappe 1–10 e dei relativi mini-Boss  
**Syllabus:** `docs/SYLLABUS_PYTHON_LIVELLO_1.md`

> Questa prova completa la progettazione del Livello 1. Non modifica la Project Bible, gli asset o il codice del gioco. Non è ancora implementata nell'interprete integrato.

## 1. Scenario

Il Direttore del Supermercato ha trovato il gestionale in disordine: i prodotti non vengono registrati correttamente, le quantità non sono controllate e la cassa produce totali errati. Il Nerd deve ricostruire un piccolo programma funzionante, utilizzando le competenze accumulate nelle dieci tappe.

**Dialogo:**
- Direttore: «Se il sistema sbaglia ancora un ordine, chiudo il supermercato!»
- Nerd: «Abbiamo imparato a stampare, memorizzare, convertire, calcolare e organizzare i dati. Ora mettiamo tutto insieme.»
- Mentore Nerd: «Non cercare di copiare un programma già pronto. Procedi per parti, esegui spesso e verifica ogni risultato.»

## 2. Competenze verificate

La prova deve richiedere realmente:
1. `print()` per messaggi e riepilogo;
2. variabili per memorizzare dati;
3. tipi `str`, `int`, `float` e conversioni;
4. `input()` per acquisire la richiesta del cliente;
5. operatori aritmetici per calcolare i subtotali e il totale;
6. confronti per verificare la disponibilità;
7. `if/else` per decidere se l'ordine può essere evaso;
8. una lista per rappresentare più prodotti;
9. un ciclo per scorrere i prodotti;
10. almeno una funzione con parametri e `return`.

La prova non deve richiedere dizionari, tuple, classi, gestione delle eccezioni o librerie esterne: non fanno parte del syllabus di questo livello.

## 3. Dati del supermercato

Il programma parte da questo inventario controllato:

| Prodotto | Prezzo unitario | Quantità disponibile |
|---|---:|---:|
| Pane | 1.50 | 8 |
| Latte | 1.20 | 5 |
| Mele | 2.00 | 10 |

Per mantenere la prova coerente con le competenze introdotte, i dati possono essere rappresentati con tre liste parallele: nomi, prezzi e quantità. L'indice collega i dati dello stesso prodotto.

## 4. Consegna al giocatore

Costruisci un programma che:

1. mostri il messaggio iniziale del supermercato;
2. memorizzi i nomi, i prezzi e le quantità disponibili;
3. chieda al cliente il numero del prodotto da ordinare, secondo una scelta guidata dal gioco;
4. chieda la quantità desiderata e la converta in intero;
5. identifichi il prodotto scelto usando gli indici delle liste;
6. verifichi con una condizione se la quantità richiesta è disponibile;
7. se la quantità è disponibile, calcoli il totale e mostri il riepilogo;
8. se non è disponibile, mostri un messaggio di indisponibilità senza calcolare un ordine valido;
9. utilizzi un ciclo per mostrare l'inventario;
10. utilizzi una funzione che riceva prezzo e quantità e restituisca il totale.

La selezione numerica deve essere definita in modo esplicito dall'interfaccia del gioco. La prima versione della prova assume che il giocatore inserisca un indice valido tra 0 e 2; la validazione di input arbitrari è rinviata a un livello successivo e non deve essere valutata qui.

## 5. Esempio di soluzione di riferimento

~~~python
# Inventario del supermercato
prodotti = ["Pane", "Latte", "Mele"]
prezzi = [1.50, 1.20, 2.00]
quantita_disponibili = [8, 5, 10]

def calcola_totale(prezzo, quantita):
    return prezzo * quantita

print("SUPERMERCATO DEL NERD")
print("Inventario disponibile:")

for indice in range(len(prodotti)):
    print(indice, prodotti[indice], prezzi[indice], quantita_disponibili[indice])

scelta = int(input("Inserisci il numero del prodotto: "))
quantita_richiesta = int(input("Quante unita desideri? "))

prodotto = prodotti[scelta]
prezzo = prezzi[scelta]
disponibile = quantita_disponibili[scelta]

if quantita_richiesta > 0:
    if quantita_richiesta <= disponibile:
        totale = calcola_totale(prezzo, quantita_richiesta)
        print("ORDINE CONFERMATO")
        print(prodotto)
        print(quantita_richiesta)
        print(totale)
    else:
        print("QUANTITA NON DISPONIBILE")
else:
    print("QUANTITA NON VALIDA")
~~~

Questa è una soluzione di riferimento, non l'unica soluzione accettabile. Il validatore deve controllare requisiti e comportamento, non imporre identici nomi o identica disposizione del codice, salvo i punti che il compito dichiara obbligatori.

## 6. Casi di prova automatici

Il runner deve simulare gli input. Non deve lasciare il programma in attesa di una tastiera reale.

### Caso A — Ordine disponibile

**Input simulati:** `0`, poi `3`.

**Risultato atteso:**
- inventario mostrato con tre prodotti;
- ordine confermato;
- prodotto Pane;
- quantità 3;
- totale 4.5.

### Caso B — Quantità superiore alla disponibilità

**Input simulati:** `1`, poi `7`.

**Risultato atteso:**
- prodotto Latte;
- quantità richiesta 7;
- messaggio QUANTITA NON DISPONIBILE;
- nessun messaggio ORDINE CONFERMATO.

### Caso C — Prodotto differente

**Input simulati:** `2`, poi `4`.

**Risultato atteso:**
- prodotto Mele;
- ordine confermato;
- totale 8.0.

### Caso D — Quantità esattamente disponibile

**Input simulati:** `1`, poi `5`.

**Risultato atteso:**
- ordine confermato;
- totale 6.0;
- il confronto deve accettare la quantità uguale alla disponibilità.

### Caso E — Quantità pari a zero

**Input simulati:** `0`, poi `0`.

**Risultato atteso:**
- messaggio QUANTITA NON VALIDA;
- nessun messaggio ORDINE CONFERMATO;
- nessun totale d'ordine.

### Caso F — Quantità negativa

**Input simulati:** `2`, poi `-1`.

**Risultato atteso:**
- messaggio QUANTITA NON VALIDA;
- nessun messaggio ORDINE CONFERMATO;
- nessun totale d'ordine.

## 7. Valutazione deterministica

La prova è superata soltanto se tutti i requisiti obbligatori sono verificati:

| Requisito | Verifica |
|---|---|
| Output iniziale | Messaggio presente |
| Variabili e tipi | Dati coerenti con il ruolo |
| Input | Due risposte acquisite durante l'esecuzione |
| Conversione | Quantità e scelta convertite in interi |
| Lista | Inventario con almeno tre prodotti |
| Ciclo | Tutti i prodotti mostrati |
| Confronto | Quantità richiesta confrontata con disponibilità |
| Condizione | Ramo corretto per quantità valida, non disponibile o non valida |
| Funzione | Funzione con parametri e return |
| Calcolo | Totale corretto |
| Casi di prova | A, B, C, D, E e F superati |

Non è sufficiente che il programma contenga parole chiave come `for`, `if` o `def`: deve eseguire il comportamento previsto.

## 8. Sistema di aiuto

Gli aiuti sono progressivi e contestuali:
1. **Indizio:** indica l'area del problema senza fornire la soluzione.
2. **Suggerimento:** restringe il problema e ricorda la regola pertinente.
3. **Spiegazione:** mostra un esempio minimo isolato.
4. **Soluzione guidata:** mostra come correggere quel passaggio, poi propone un caso analogo con dati differenti.

Il giocatore può riprovare senza perdere XP, oggetti o progressi. Il sistema registra quali competenze hanno richiesto aiuto per suggerire un ripasso mirato.

## 9. Criteri di completamento del livello

Il Boss finale è superato quando:
- tutti i casi automatici obbligatori passano;
- il programma rispetta i requisiti funzionali;
- il giocatore sa spiegare almeno tre scelte del proprio codice;
- non ci sono errori bloccanti nell'esecuzione;
- il risultato è ripetibile con gli stessi input.

**Ricompensa:** completamento di Python Livello 1, riconoscimento del Nerd, XP e sblocco del livello successivo. Quantità XP e animazioni restano da bilanciare.

## 10. Requisiti tecnici del runner

- Esecuzione isolata per ogni caso di test.
- Input simulati in sequenza.
- Timeout obbligatorio per proteggere da cicli infiniti.
- Cattura separata di output standard ed errori.
- Distinzione tra errore del codice del giocatore e problema del runner.
- Confronto di valori e comportamento, evitando controlli fragili basati solo su testo identico quando sono ammesse soluzioni equivalenti.
- Nessun accesso a rete, file locali o moduli non autorizzati nella sandbox didattica.
- Test ripetibili e risultati registrati per ogni tentativo.

## 11. Stato e decisioni aperte

Questa specifica definisce la prova finale a livello didattico. Prima dell'implementazione occorre validare:
- la selezione del prodotto tramite interfaccia o input numerico;
- la rappresentazione delle liste parallele nel runtime;
- la politica di valutazione della spiegazione orale/testuale del codice;
- il bilanciamento della ricompensa;
- l'approvazione finale dell'intero syllabus.

**Non dichiarato completato:** implementazione del Boss nel gioco, test nell'interprete integrato, localizzazione inglese e playtest con utenti.
