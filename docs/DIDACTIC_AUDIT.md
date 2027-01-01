# Audit didattico — Python e SQL
Data: 31/12/2026. Baseline: ramo reboot/clean-foundation, pubblicazione successiva alla PR #9.

## Metodo e risultati
- 31 missioni Python e 12 missioni SQL, sei tentativi per missione, run Python 0 e sei tentativi dell'esame finale SQL da 30 domande. Totale 5.340 esercizi campionati (non tutti i seed possibili).
- Si confronta consegna + codice + soluzione puzzle normalizzando gli spazi; non solo testo generico o ordine delle opzioni. Una ripetizione può essere utile nel ripasso: qui è un indicatore di varietà, non una misura pedagogica assoluta.
- Nessuna anomalia strutturale nelle opzioni o nei riferimenti alle risposte; ogni verifica da 20 ha quattro ricomposizioni e Python conserva le fasce 5+5+5+5. Riproducibilità verificata nello script aggiunto.
- 1.155 coppie distinte codice/risposta dei quiz Python eseguite localmente in directory temporanee: 1.144 confronti stdout e 11 valutazioni dello stato delle variabili o della regola esplicita nella consegna. Nessuna discordanza nel campione. Non equivale alla verifica semantica di tutte le domande teoriche.
- 29 esempi SQL eseguiti con sqlite3, colonne e dati finali corretti. Un esempio PARTITION BY rendeva visibile l'ordine per id senza ORDER BY esterno; correzione: ORDER BY id ASC e chiarimento nel passo finale, senza incrementare il numero di passi. Gli esempi non ordinati sono confrontati come multinsieme.
- 17 duplicazioni esatte intra-verifica distribuite su 8 missioni Python. SQL: 14–17 ripetizioni medie su 20 tra tentativi consecutivi in 11 missioni; SELECT è meno ripetitivo (7/20). Python avanzato: fino a 12 formulazioni identiche nella stessa verifica, anche quando il frammento di codice cambia.
- Le lezioni SQL presentano 2–3 demo interattive; Python presenta componenti didattici statici, con esempi e output ma senza il flusso di esecuzione passo-passo di SQL. Per 16 moduli avanzati sono presenti solo due blocchi teorici ciascuno. La lunghezza mediana delle spiegazioni è un indicatore, non prova di scarsa qualità.

## Risultati per missione
Le colonne riportano gli esercizi distinti nei sei tentativi, le duplicazioni **all'interno** delle verifiche (somma su sei), la sovrapposizione media rispetto al tentativo precedente e il massimo numero di consegne testualmente identiche in un tentativo (anche se il codice differisce). L'esame ha 180 esercizi campionati; le missioni 120 ciascuna.

| Corso | Missione | Distinti | Duplicati interni | Ripetuti al tentativo successivo (media) | Stessa consegna (max) | Mediana parole spiegazione |
|---|---|---:|---:|---:|---:|---:|
| Python | variables | 77 | 0 | 3 | 3 | 11 |
| Python | conditions | 64 | 0 | 4,8 | 4 | 11 |
| Python | cycles | 64 | 0 | 4 | 4 | 11 |
| Python | io | 59 | 2 | 5,6 | 9 | 8 |
| Python | arithmetic | 67 | 0 | 5,2 | 9 | 7 |
| Python | while-loops | 66 | 0 | 5,6 | 9 | 8 |
| Python | strings | 65 | 2 | 5,8 | 8 | 8 |
| Python | lists | 64 | 0 | 6,4 | 8 | 6 |
| Python | collections | 64 | 3 | 5,6 | 8 | 6 |
| Python | functions | 63 | 0 | 6,8 | 8 | 7 |
| Python | exceptions | 58 | 1 | 7,8 | 8 | 7 |
| Python | files | 57 | 3 | 7,2 | 7 | 7 |
| Python | modules | 62 | 2 | 7,2 | 8 | 6 |
| Python | objects | 65 | 1 | 6,4 | 8 | 7 |
| Python | project | 57 | 3 | 7,8 | 8 | 7 |
| Python | comprehensions | 63 | 0 | 7,8 | 12 | 18 |
| Python | functional | 63 | 0 | 7,8 | 12 | 19 |
| Python | json | 63 | 0 | 7,8 | 12 | 16 |
| Python | regex | 57 | 0 | 9,2 | 12 | 17 |
| Python | datetime | 80 | 0 | 5,8 | 12 | 17 |
| Python | oop-advanced | 63 | 0 | 7,8 | 12 | 22 |
| Python | inheritance | 63 | 0 | 7,8 | 12 | 20 |
| Python | logging | 56 | 0 | 9,4 | 12 | 21 |
| Python | testing | 70 | 0 | 6,4 | 12 | 20 |
| Python | http-api | 74 | 0 | 6,2 | 12 | 16 |
| Python | sqlite | 78 | 0 | 5,6 | 12 | 23 |
| Python | environments | 52 | 0 | 10,4 | 12 | 20 |
| Python | iterators | 63 | 0 | 7,8 | 12 | 18 |
| Python | decorators | 67 | 0 | 7,2 | 12 | 21 |
| Python | typing | 63 | 0 | 7,8 | 12 | 20 |
| Python | async | 63 | 0 | 7,8 | 12 | 24 |
| SQL | select | 52 | 0 | 7 | 1 | 8 |
| SQL | where | 32 | 0 | 15 | 1 | 10 |
| SQL | order | 29 | 0 | 16 | 1 | 8 |
| SQL | functions | 26 | 0 | 17 | 1 | 8 |
| SQL | groups | 26 | 0 | 17 | 1 | 7 |
| SQL | having | 35 | 0 | 14 | 1 | 7 |
| SQL | inner | 29 | 0 | 16 | 1 | 6 |
| SQL | left | 26 | 0 | 17 | 1 | 10 |
| SQL | case | 29 | 0 | 16 | 1 | 10 |
| SQL | subquery | 26 | 0 | 17 | 1 | 8 |
| SQL | cte | 32 | 0 | 15 | 1 | 8 |
| SQL | window | 26 | 0 | 17 | 1 | 8 |
| SQL | final-exam | 141 | 0 | 0 | 1 | 7 |


## Piano di correzione prioritario
1. SQL: nuova banca versionata con più quesiti realmente distinti per missione (progettare query, interpretare risultati, individuare errori, scegliere strategia, ricomporre). Ridurre sovrapposizione senza limitarsi a cambiare numeri o rimescolare opzioni. Conservare quattro puzzle/20 e le vecchie versioni per i tentativi in corso; mirare a non oltre 8/20 ripetuti in media su sei tentativi, verificando anche le tipologie.
2. Python: eliminare ripetizioni esatte in una verifica, sostituire parte dei quesiti avanzati di sola lettura con completamento, debug, scelta dell'istruzione e ragionamento sui casi limite. Nuova banca versionata; non modificare indici di risposte già salvate. Obiettivo zero duplicati interni.
3. Lezioni Python: introdurre percorso guidato a passaggi, variabili e output evidenziati, comando manuale avanti/indietro e riproduzione facoltativa; una schermata didattica chiara alla volta. Non modificare la progressione o le soglie. Estendere esempi per coprire prerequisiti, casi normali e limite.
4. Spiegazioni e prove: revisione semantica manuale missione per missione; spiegare perché la risposta è corretta e quali errori tipici evitare, senza fornire soluzione completa delle prove autonome. Verificare anche la visibilità su PC/smartphone, ripasso e possibilità di ritentare.
5. Convalidare tutte le modifiche con CI completa, prove reali del runtime e collaudo umano. Solo allora usare Python e SQL come riferimento per altri corsi.

## Controllo ripetibile
Run: `node scripts/audit-didactic.mjs` (richiede dipendenze del progetto e Python 3 con sqlite3). La CI verifica l'integrità strutturale, il numero di puzzle, le risposte, la riproducibilità, le fasce Python e i risultati finali SQL. Le duplicazioni esistenti sono debito esplicito, non un test didattico superato: il gate impedisce di peggiorare oltre 17 occorrenze aggregate; ridurre il limite a zero quando i banchi saranno corretti. Il campione non sostituisce la revisione pedagogica o l'usabilità reale.

## Aggiornamento SQL — banca v5
- Tutte le 12 missioni: 4 concetti, 4 letture di risultati, 4 completamenti, 4 correzioni di query e 4 ricomposizioni, alternate in quattro gruppi di cinque. Soglia e progressione invariate.
- 96 scenari di completamento/correzione; 48 letture per tentativo con dati visibili e risultati calcolati. 672 letture su 14 tentativi e 96 query corrette eseguite con SQLite, oltre ai 29 esempi delle lezioni.
- Nel campione a sei tentativi la sovrapposizione media per missione scende da 7–17 a 6–8 su 20; zero duplicati esatti interni SQL. Il gate CI richiede ora entrambi i risultati. Le 17 duplicazioni Python e il lavoro semantico rimangono aperti.
- Le versioni v1–v4 restano disponibili per verifiche iniziate; il nuovo tentativo/riavvio utilizza v5. L'esame finale SQL mantiene il comportamento precedente. Nessuna modifica a Firebase, salvataggi cloud o premi.

## Aggiornamento Python — banca v4
- Tutte le 31 missioni hanno quattro quesiti concettuali, quattro letture di codice, quattro completamenti, quattro correzioni e quattro ricomposizioni. Restano cinque esercizi per ciascuna fascia di difficoltà, soglia 18/20.
- 124 scenari mirati, ciascuno con due obiettivi distinti; 248 soluzioni Python sottoposte all'interprete e 32 ulteriori domande teoriche sui moduli avanzati.
- Nel campione di sei tentativi: zero duplicati esatti interni, sovrapposizione media tra tentativi 1,4–5,6/20. Il gate richiede zero duplicati e massimo 8/20 per entrambi i corsi. Gli esami finali non cambiano.
- Versioni precedenti disponibili per i tentativi avviati; nuova banca solo al prossimo avvio o riavvio della verifica. Le lezioni interattive Python e revisione semantica completa restano da realizzare/testare.


## Lezioni Python interattive
- 84 esempi eseguiti con Python 3.12, 625 snapshot di righe, variabili semplici e output, in 31 missioni. La CI confronta gli snapshot rigenerati e l'output finale con il materiale approvato. Le animazioni usano snapshot deterministici, non eseguono codice utente. La verifica visiva desktop/mobile e il collaudo umano rimangono necessari.

## Potenziamento Accademia — fase 1 (01/01/2027)
- 34 nuovi esempi Python con consegne di sperimentazione, 118 totali e 942 snapshot dall'interprete Python 3.12. I nuovi esempi sono accodati per mantenere le posizioni di ripresa. Esempi di contrasto: testo/numero, condizioni ai confini, mutabilità delle liste, print/return e più moduli avanzati.
- 12 laboratori SQL nuovi con concetto, errore comune, query di partenza e modifiche da provare; usano gli stessi cinque record delle animazioni. Test SQLite: esito delle 12 query, dati dimostrativi esatti, errore di sintassi/colonna e blocco scrittura. Il laboratorio libero Python e SQL usa un worker separato, reset e timeout, senza XP o salvataggi.
- Test browser aggiunti per esecuzione, errore e ripetizione su PC e smartphone; attendere CI completa. Il banco quiz e la valutazione restano invariati. Questa fase non sostituisce la revisione pedagogica integrale, i ripassi cumulativi, manuale delle competenze o progetti integrati.
