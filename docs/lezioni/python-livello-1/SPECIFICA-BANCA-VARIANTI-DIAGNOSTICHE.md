# CODE QUEST 2.0 — Specifica della banca varianti diagnostiche Python

**Stato:** specifica proposta; non approvata per produzione  
**Ambito:** 10 diagnostiche di ingresso, Python Livello 1

## 1. Obiettivo e dimensionamento

- Nucleo: 10 quesiti per tappa, 100 quesiti.
- Prima espansione proposta: almeno 3 forme equivalenti per ciascun quesito del nucleo.
- Dimensione iniziale: 30 item per tappa, 300 item complessivi.
- Ogni tentativo contiene 10 slot, uno per ciascun quesito/obiettivo essenziale del nucleo; non si estraggono 10 quesiti liberamente da un unico insieme.
- La soglia resta 9/10 e la prova pratica resta una condizione separata e obbligatoria.
- Tre varianti sono un primo lotto, non una garanzia di assenza di ripetizioni illimitata.

## 2. Identità e metadati obbligatori

Ogni item deve avere: ID stabile (es. P01-Q01-V01), riferimento al quesito nucleo, obiettivi misurati, prerequisiti, testo, formato, quattro alternative, indice della sola risposta corretta, spiegazione della risposta corretta, spiegazione diagnostica di ciascun distrattore, misconcezione rappresentata, difficoltà cognitiva, tempo atteso, versione, stato di revisione e test automatici della chiave.

Non pubblicare un item se manca uno di questi campi o se la chiave non è verificata.

## 3. Equivalenza delle varianti

Una variante può cambiare scenario, nomi, valori, ordine delle alternative e formulazione. Deve mantenere lo stesso obiettivo, la stessa operazione cognitiva, prerequisiti identici, difficoltà equivalente, una sola risposta inequivocabilmente corretta e distrattori plausibili legati a errori reali.

Cambiare soltanto il nome del prodotto o una cifra non basta per considerare una variante didatticamente indipendente. I valori devono cambiare il risultato senza cambiare il procedimento richiesto. Gli esempi devono essere sintatticamente validi quando la domanda misura il comportamento; se si misura un errore sintattico, il difetto deve essere intenzionale e isolato.

## 4. Composizione del tentativo

- Ogni tentativo contiene 10 slot, uno per ciascun quesito/obiettivo essenziale.
- Per ogni slot viene selezionata una variante non già vista di recente, se disponibile.
- Non selezionare due varianti dello stesso slot nello stesso tentativo.
- Evitare la ripetizione dell'item nei due tentativi precedenti dello stesso profilo, quando esistono alternative valide.
- Bilanciare la posizione della risposta corretta; non usare pattern prevedibili.
- Non rimuovere uno slot perché il giocatore ha già dimostrato un altro obiettivo.
- Se non esistono varianti equivalenti non viste, riutilizzare l'item registrando la ripetizione; non sostituirlo con un quesito di un altro obiettivo.

## 5. Scoring e progressione

- Un punto per risposta corretta; nessun punto parziale.
- Risposta vuota o non valida: errata.
- Quiz superato solo con almeno 9/10.
- Prova pratica superata solo se tutti i criteri essenziali sono rispettati sui casi previsti.
- I prerequisiti precedenti devono risultare dimostrati.
- Solo quiz superato + pratica superata + prerequisiti validi consentono di saltare la lezione ordinaria.
- Il mini-Boss resta obbligatorio.
- Fallimento: ripasso mirato e nuovo tentativo con item e dati differenti quando disponibili.
- Nessuna perdita di XP, oggetti o progressi.

## 6. Validazione automatica della banca

Prima che un item entri nella banca attiva, verificare schema e campi obbligatori, ID univoco, riferimento a obiettivo esistente, quattro alternative non duplicate, una sola risposta corretta, chiave verificata, sintassi valida degli esempi, assenza di concetti futuri, equivalenza con il quesito nucleo, spiegazioni coerenti e assenza di indizi involontari.

La validazione automatica non sostituisce la revisione didattica umana.

## 7. Validazione delle prove pratiche

Le prove pratiche mantengono un contratto separato: input controllati e iniettati dal runner, casi pubblici e nascosti, confronto deterministico, tolleranza numerica esplicita dove necessaria, test su dati differenti e casi limite, timeout per i cicli e accettazione di soluzioni equivalenti senza imporre nomi o formattazioni non richiesti.

L'esecuzione di codice non attendibile richiede sandbox verificata separatamente, rete disabilitata, filesystem isolato e limiti di risorse. Non è sufficiente intercettare funzioni Python.

## 8. Versionamento e storico

Ogni rilascio della banca deve avere una versione immutabile. Per ogni tentativo registrare versione banca e prova pratica, ID item somministrati, risposte, risultato, obiettivi dimostrati, lacune, versione runner e casi di test.

Una correzione crea una nuova versione. Non sovrascrivere retroattivamente prove già sostenute e non invalidare automaticamente progressi validamente acquisiti.

## 9. Gate prima dell'implementazione

- [ ] Approvazione del syllabus e degli obiettivi delle dieci tappe.
- [ ] Approvazione della matrice domanda-obiettivo.
- [ ] 300 item iniziali prodotti e revisionati, oppure piano alternativo approvato.
- [ ] Test automatici di schema, ID, chiavi e unicità superati.
- [ ] Revisione didattica di varianti e distrattori.
- [ ] Prove pratiche eseguite nel runner reale con casi nascosti.
- [ ] Contratto runner e sandbox verificati.
- [ ] Versionamento e persistenza definiti.
- [ ] Equivalenza italiana/inglese verificata.
- [ ] Accessibilità e regressione pianificate e superate.

**Limite attuale:** questo documento definisce il contratto della banca; non contiene i 300 item, non implementa il selettore, non prova il runner e non autorizza l'implementazione nel gioco.