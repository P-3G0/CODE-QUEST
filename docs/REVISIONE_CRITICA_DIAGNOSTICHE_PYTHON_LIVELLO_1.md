# Revisione critica delle diagnostiche — Python Livello 1

**Stato:** revisione documentale eseguita; proposta ancora da validare  
**Branch:** `reboot/clean-foundation`  
**Documento revisionato:** `docs/lezioni/python-livello-1/DIAGNOSTICHE-INGRESSO-TAPPE.md`  
**Ambito:** 100 quesiti, 10 prove pratiche, regole di progressione e prerequisiti.

## 1. Esito

La revisione ha individuato ambiguità reali in alcune domande e consegne pratiche non sufficientemente determinate. Le correzioni sono state applicate direttamente al documento delle diagnostiche.

**Esito complessivo: idoneo a proseguire la progettazione, non ancora idoneo alla produzione o all'implementazione nel gioco.**

La verifica è stata una revisione documentale e logica. Non è una validazione indipendente da parte di un docente esterno, non è un test del runner e non dimostra la sicurezza di una sandbox.

## 2. Correzioni applicate

| Tappa | Problema rilevato | Correzione |
|---|---|---|
| 1 — Terminale | La domanda chiedeva quale riga fosse sintatticamente corretta. Anche `Print("Riso")` è sintatticamente analizzabile, pur non richiamando la funzione incorporata. | Formulazione cambiata per verificare il richiamo corretto di `print`; aggiunta nota tecnica. |
| 3 — Tipi | La prova chiedeva di riconoscere `bool`, ma non garantiva la verifica di entrambi i valori booleani. | Richiesti test sia con `True` sia con `False` e controllo del tipo. |
| 5 — Aritmetica | “Resto del budget” e divisione intera potevano riferirsi a calcoli differenti. | Definite esplicitamente le quattro operazioni: totale, budget residuo, unità acquistabili e resto della divisione. Prezzo vincolato a valore positivo. |
| 7 — Condizioni | Le fasce “esaurito”, “basso” e “sufficiente” dipendevano da soglie non dichiarate. | Fissate le fasce: 0; da 1 a 4; da 5 in su. Casi di test espliciti. |
| 7 — Condizioni | Una domanda confondeva errore di indentazione e possibile comportamento logico inatteso. | La domanda verifica ora soltanto l'errore sintattico di indentazione. |
| 9 — Liste | La consegna poteva indurre il validatore a imporre un nome variabile non didatticamente necessario. | Nome della variabile lista libero; resta obbligatorio usare `append()`, che è l'abilità oggetto della tappa. |
| 4 — Input | Tre domande insistevano quasi sullo stesso fatto: `input()` restituisce testo e va convertito. | Sostituite due domande ridondanti con verifica del prompt e valutazione di conversioni effettive a `int` e `float`. |

## 3. Controllo della copertura

| Tappa | Nucleo misurato | Prova pratica |
|---|---|---|
| 1 | Output, stringhe, commenti, sintassi e sensibilità alle maiuscole | Produzione di output e commento |
| 2 | Variabili, assegnazione, lettura, aggiornamento e ordine | Aggiornamento di un cartellino |
| 3 | `str`, `int`, `float`, `bool`, `type()` e conversioni | Classificazione e conversione di dati |
| 4 | `input()`, prompt, valore testuale e conversioni | Acquisizione simulata e riepilogo |
| 5 | Operatori aritmetici, precedenza, divisione intera e resto | Calcolo di cassa con più risultati |
| 6 | Sei operatori di confronto e valori booleani | Verifica sotto/sulla/sopra soglia |
| 7 | `if`, `elif`, `else`, indentazione e casi limite | Classificazione deterministica delle scorte |
| 8 | `for`, `range()`, `while`, contatore e terminazione | Due cicli con output equivalente |
| 9 | Liste, indici, modifica, `append()`, `len()` e iterazione | Modifica e attraversamento di una lista |
| 10 | Funzioni, chiamate, parametri, argomenti e `return` | Funzione riutilizzabile verificata su più input |

La copertura appare coerente con gli obiettivi generali dichiarati nel syllabus. Non è ancora una matrice formale domanda-obiettivo: per la produzione occorre associare ogni singolo quesito e ogni caso pratico a uno o più identificativi di obiettivo, così da dimostrare che nessuna competenza essenziale viene saltata.

## 4. Controlli di coerenza delle risposte

È stata effettuata una verifica logica delle risposte dichiarate, con particolare attenzione a:
- sintassi Python rispetto a errori di esecuzione;
- comportamento di `input()` e conversioni;
- precedenza aritmetica e significato di `//` e `%`;
- differenza tra assegnazione e confronto;
- inclusività delle soglie;
- estremi di `range()` e terminazione di `while`;
- indici e lunghezza delle liste;
- differenza tra `print()`, `return` e valore implicito `None`.

Non sono emerse altre risposte marcate come corrette che risultino palesemente errate nel controllo logico documentale. Questo non sostituisce l'esecuzione automatica delle domande in un validatore.

## 5. Rischi e limiti ancora aperti

### 5.1 Banca delle domande

Il documento contiene esattamente 10 domande per tappa: un set completo iniziale, non una banca con varianti. Non si può ancora promettere un nuovo tentativo senza ripetizioni. Prima della produzione servono più varianti per obiettivo, con equivalenza di difficoltà e copertura.

### 5.2 Domande a scelta multipla

Per ogni quesito occorre un test automatico che verifichi:
- una sola risposta corretta;
- distrattori plausibili ma inequivocabilmente errati;
- nessuna dipendenza da conoscenze non ancora insegnate;
- linguaggio comprensibile al livello previsto;
- spiegazione didattica per ogni alternativa errata.

### 5.3 Prove pratiche e validatore

Le prove sono specificate a livello didattico, non implementate. Il validatore deve eseguire il codice su più input nascosti e verificare il comportamento. Non deve imporre nomi o formattazioni non richieste, né accettare una soluzione solo perché contiene parole chiave come `if`, `append` o `return`.

Per alcune prove occorre completare il contratto tecnico del runner: modalità di iniezione degli input, disponibilità dei dati iniziali, cattura dell'output, confronto numerico dei float e gestione del timeout.

### 5.4 Sicurezza dell'esecuzione

Il codice scritto dal giocatore è input non attendibile. L'esecuzione deve avvenire in una sandbox con isolamento di processo e filesystem, rete disabilitata, limiti di CPU/memoria/tempo e nessun accesso a credenziali o dati host. Una semplice intercettazione delle funzioni Python non costituisce una sandbox.

### 5.5 Progressione e versionamento

Le evidenze di padronanza e la versione della diagnostica devono essere persistenti. Una modifica futura a una domanda o a un test non deve invalidare automaticamente progressi ottenuti con una versione precedente valida. Va definita una politica di migrazione delle versioni.

### 5.6 Localizzazione e accessibilità

La versione inglese e l'equivalenza didattica non sono state prodotte. Mancano anche verifiche di accessibilità, leggibilità su schermi piccoli e fruibilità con tecnologie assistive.

## 6. Gate prima dell'implementazione

L'implementazione nel gioco deve restare bloccata finché non sono soddisfatti tutti questi punti:

- [ ] Approvazione del syllabus e delle dieci tappe.
- [ ] Matrice completa domanda-obiettivo.
- [ ] Banca di varianti sufficiente per più tentativi senza ripetizioni immediate.
- [ ] Verifica automatica dell'unicità della risposta corretta per ogni domanda.
- [ ] Casi di test eseguibili per tutte le dieci prove pratiche.
- [ ] Contratto tecnico del runner definito.
- [ ] Sandbox di esecuzione progettata e verificata separatamente.
- [ ] Regole di versionamento e persistenza delle evidenze definite.
- [ ] Equivalenza IT/EN verificata.
- [ ] Test di regressione e accessibilità pianificati.

## 7. Modifiche al repository e perimetro

Questa revisione modifica esclusivamente la documentazione delle diagnostiche e aggiunge questo rapporto. Non modifica:
- Project Bible;
- syllabus o lezioni;
- codice di gioco o runner Python;
- grafica, sprite, loghi o fondali;
- branch `main`.

**Conclusione:** le ambiguità individuate sono state corrette e la progettazione è più precisa. Non si dichiara il sistema diagnostico pronto, non si dichiara pronto il Livello 1 e non si avvia l'implementazione. La prossima fase è completare la matrice domanda-obiettivo e ampliare/validare la banca, quindi definire il contratto del runner prima di programmare.
