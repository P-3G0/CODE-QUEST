# Revisione didattica — Python Livello 1

**Stato:** revisione documentale completata con correzioni applicate; syllabus e lezioni restano da approvare.
**Branch:** `reboot/clean-foundation`
**Ambito:** syllabus, dieci tappe, mini-test, mini-Boss e Boss finale.
**Esclusioni:** nessuna modifica a `main`, Project Bible, asset, codice di gioco o interprete.

## 1. Esito sintetico

La struttura delle dieci tappe è coerente con una progressione introduttiva: output e testo, variabili, tipi, input, operatori, confronti, condizioni, cicli, liste e funzioni. I prerequisiti dichiarati sono progressivi e il Boss finale riutilizza le competenze introdotte.

La documentazione non è però ancora pronta per essere trasformata automaticamente in contenuti giocabili: servono l'approvazione del syllabus, la risoluzione di un conflitto sulla progressione adattiva, la validazione didattica finale e test nel runner reale.

## 2. Controlli eseguiti

- Syllabus e dieci file delle tappe riletti dal branch.
- Boss finale riletto dal branch.
- Tutte le dieci tappe contengono una versione A e una versione B da dieci domande ciascuna.
- Per ciascuna tappa risultano 20 indicazioni di risposta corretta complessive, dieci per set.
- Le tappe 1–4 avevano mini-Boss con situazione, codice/consegna e criteri specifici.
- I mini-Boss delle tappe 5–10 erano invece modelli generici: mancavano codice difettoso, risultati attesi e casi di prova. Sono stati sostituiti con sfide concrete e verificabili.
- Gli esempi numerici e logici aggiunti ai mini-Boss sono stati eseguiti con casi di prova indipendenti: esito positivo.
- Non è stato eseguito il codice nel runner integrato di CODE QUEST.

## 3. Correzioni applicate

### Mini-Boss delle tappe 5–10

- **Tappa 5 — Il Totale Fantasma:** codice errato con somma al posto della moltiplicazione e modulo al posto della sottrazione; tre casi numerici.
- **Tappa 6 — L'Ispettore dei Prezzi:** confronto stretto corretto per includere il valore esattamente uguale alla soglia; casi inferiore, uguale e superiore.
- **Tappa 7 — Il Direttore dei Reparti:** ramo generico anticipato che rendeva irraggiungibile quello della scorta bassa; tre fasce di prova.
- **Tappa 8 — Il Nastro Senza Fine:** errore di limite in `range()` e contatore `while` non aggiornato; casi con limiti differenti, timeout obbligatorio e output esplicito. È stato inoltre corretto l'output del laboratorio, che prima indicava soltanto “Etichetta (3 righe)” invece di mostrare le tre righe.
- **Tappa 9 — Il Riordinatore di Scaffali:** indice errato e uso di `append` senza chiamata; tre inventari di prova.
- **Tappa 10 — Il Confezionatore Difettoso:** `print()` usato al posto di `return`; tre coppie prezzo/quantità.

### Tappa 4 e syllabus

La narrazione del Cliente Impaziente è stata precisata: il problema didattico è che `input()` restituisce testo e il giocatore deve convertire correttamente quantità e prezzo. Non viene promesso il trattamento di formati arbitrari, perché la gestione delle eccezioni non fa parte di questo livello.

### Boss finale

Aggiunti due casi limite per quantità zero e negativa. La soluzione di riferimento ora distingue:
- quantità positiva e disponibile;
- quantità positiva ma superiore alla disponibilità;
- quantità nulla o negativa, non valida.

Il controllo usa condizioni annidate, senza introdurre operatori booleani composti non ancora spiegati.

## 4. Punti ancora aperti

### A. Progressione obbligatoria contro tutor adattivo

Il syllabus definisce dieci tappe obbligatorie in ordine sequenziale. La Project Bible, nella sezione sulle materie e modalità, richiede invece prerequisiti intelligenti, valutazione delle competenze, percorsi alternativi ed evitamento delle lezioni già padroneggiate.

Queste due regole devono essere conciliate prima dell'implementazione. Una soluzione possibile da valutare è mantenere obbligatorio il superamento degli obiettivi del livello, consentendo però una verifica diagnostica che riconosca competenze già dimostrate e proponga recuperi mirati invece di imporre lezioni già padroneggiate. Non è stata applicata perché richiede una decisione del committente.

### B. Dimensione del livello

Resta aperta la decisione se dieci tappe costituiscano un unico livello o debbano essere suddivise. Il carico complessivo non è stato validato con una sessione didattica reale.

### C. Mini-test

Il controllo strutturale conferma il numero di domande e le risposte marcate nei documenti. Non equivale ancora a una revisione semantica indipendente di ogni distrattore né a un test automatico che dimostri l'unicità della risposta corretta. Questo controllo va implementato e ripetuto sui dati strutturati prima della pubblicazione.

### D. Boss finale

La selezione del prodotto assume un indice valido tra 0 e 2 fornito dall'interfaccia. La validazione di indici arbitrari resta fuori ambito ed è dichiarata nella specifica. Il runner dovrà impedire input non validi o gestirli in un livello successivo.

### E. Localizzazione

I documenti sono in italiano. La localizzazione inglese e la verifica di equivalenza didattica non sono state eseguite.

## 5. Verifiche tecniche non eseguite

- Nessuna integrazione nel gioco.
- Nessuna esecuzione nel runner Python integrato.
- Nessun playtest.
- Nessun test responsive o di accessibilità relativo a queste lezioni.
- Nessuna verifica della persistenza e dello sblocco dei mini-Boss nel gioco.
- Nessuna CI rilevata sul commit più recente della revisione al momento del controllo: il controllo GitHub ha restituito zero workflow run e zero status associati. Non significa che i test siano passati.

## 6. Decisione richiesta prima della produzione

Prima di implementare il livello occorre approvare:
1. il syllabus e la sequenza dei dieci argomenti;
2. la regola di conciliazione tra tappe sequenziali e tutor adattivo;
3. il carico didattico complessivo;
4. il formato della prova finale e il trattamento degli input non validi.

**Conclusione:** la qualità documentale dei mini-Boss 5–10 e della prova finale è stata migliorata. Il Livello 1 resta una proposta da validare, non una funzionalità pronta né una build testata.
