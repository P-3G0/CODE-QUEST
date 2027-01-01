# CODE QUEST 2.0 — Bibbia del progetto
**Documento fondativo, funzionale e vincolante**

- **Progetto:** CODE QUEST 2.0
- **Repository:** [P-3G0/CODE-QUEST](https://github.com/P-3G0/CODE-QUEST)
- **Stato:** specifiche fondative consolidate dopo l'intervista progettuale
- **Ruolo del documento:** fonte di verità del progetto (*Project Bible*)
- **Lingue del prodotto:** italiano e inglese
- **Prima vertical slice:** Python — Nerd — supermercato pixel art 16-bit

> Questo documento raccoglie le decisioni espresse e confermate dal committente durante l'intervista di riprogettazione. Ogni futura scelta di prodotto, didattica, grafica, architettura e implementazione deve rispettarlo. Se una proposta o una soluzione tecnica entra in conflitto con queste specifiche, prevale questo documento. Le modifiche alla Bibbia richiedono una decisione esplicita del committente.

---

## 1. Visione e scopo

CODE QUEST è un videogioco didattico RPG nel quale si imparano programmazione, analisi dei dati e competenze digitali affrontando missioni, problemi pratici e avventure in ambientazioni surreali.

Non deve essere una piattaforma di corsi con una grafica da gioco aggiunta in seguito: **deve essere da subito un videogioco didattico**, nel quale apprendimento, codice, mondo di gioco, personaggi, progressione e narrazione costituiscono un'unica esperienza.

Il giocatore deve comprendere e saper applicare ciò che studia. Non è sufficiente memorizzare risposte o superare quiz casuali.

### Obiettivo del primo rilascio funzionante

La prima versione deve già dimostrare il ciclo completo di gioco e apprendimento, anche se limitata a:
- un protagonista: il Nerd;
- un'ambientazione: il supermercato pixel art rétro 16-bit;
- una materia: Python;
- un primo livello completo, con tappe didattiche, esercizi, mini-test, mini-Boss, Boss finale, ricompense, salvataggio e avanzamento.

Questa prima esperienza è il banco di prova dell'intero sistema. La produzione preliminare di concept e asset per i protagonisti e le ambientazioni future può procedere in parallelo quando approvata, ma la loro integrazione come contenuti giocabili e l'estensione delle materie restano subordinate alla validazione della prima vertical slice.

## 2. Principi non negoziabili

1. **Apprendimento reale:** ogni avanzamento deve corrispondere a competenze dimostrate.
2. **Gioco integrato:** lezioni, esercizi e verifiche avvengono dentro il mondo e la logica del videogioco.
3. **Progressione meritata:** non si sbloccano argomenti o livelli senza aver dimostrato di aver acquisito i prerequisiti.
4. **Nessuna punizione per l'errore:** si può sbagliare e riprovare senza perdere XP, oggetti o progressi.
5. **IA sotto controllo:** l'IA assiste, ma non è l'unico giudice e non assegna autonomamente competenze o promozioni.
6. **Accessibilità multipiattaforma:** PC, tablet e smartphone fin dalla prima versione.
7. **Bilinguismo reale:** italiano e inglese fin dall'inizio, con equivalenza didattica.
8. **Modularità:** il progetto deve poter crescere senza dover essere ricostruito.
9. **Sostenibilità:** solo componenti e servizi gratuiti e open source; nessuna API a pagamento obbligatoria.
10. **Qualità verificata:** un solo test obbligatorio fallito blocca la pubblicazione.
11. **Trasparenza:** non dichiarare completato ciò che non è stato effettivamente verificato.
12. **Conservazione degli asset:** sprite e loghi approvati sono patrimonio del progetto e non vanno persi durante la ripartenza.

## 3. Identità visiva e direzione artistica

- Grafica **pixel art rétro 16-bit** per tutto il gioco.
- Visuale **2D laterale**, in formato platform a schermate, con percorsi guidati e progressione didattica controllata. La vecchia impostazione top-down è superata.
- Ambientazioni, personaggi, oggetti, interfacce e animazioni devono appartenere allo stesso universo visivo.
- Palette di riferimento:
  - ciano `#00E5F5`
  - blu `#087BFA`
  - viola `#5427E8`
  - magenta `#D000E8`
- Le ambientazioni sono assurde, surreali e comiche, ma coerenti con il livello didattico e con gli argomenti affrontati.
- Le immagini di riferimento non vanno confuse con asset di produzione: sprite sheet, animazioni, trasparenze, ritagli e dimensioni devono essere verificati prima dell'integrazione.

### Asset da preservare nella ripartenza

La riprogettazione parte da zero sul piano del software e dell'architettura, ma conserva:
- sprite e loghi;
- riferimenti grafici approvati;
- ordine di progettazione;
- obiettivi e decisioni raccolti in questa Bibbia.

Gli asset esistenti devono essere inventariati e messi al sicuro prima di qualsiasi pulizia. Un concept o un'immagine di riferimento non va considerato automaticamente uno sprite pronto per il gioco.

## 4. Personaggi

### Primo protagonista: il Nerd

Il primo vertical slice utilizza il Nerd. La sua identità originale deve rimanere riconoscibile durante tutta l'evoluzione.

A ogni livello superato il personaggio evolve visivamente e nel comportamento:
- aspetto e abbigliamento cambiano progressivamente;
- postura e animazioni comunicano maggiore sicurezza;
- la crescita rappresenta le competenze conquistate;
- non deve diventare un personaggio completamente diverso.

### Roster futuro

I protagonisti selezionabili previsti sono quattro:
1. **Il Nerd**
2. **La Secchiona**
3. **L'Impiegato** — camicia bianca a maniche corte, cravatta e occhiali spessi.
4. **La Hacker** — ex Ragazza Ribelle; protagonista anticonformista con identità e competenze legate alla cultura hacker.

Il roster completo non è necessario nel primo prototipo. Ogni profilo di gioco sceglie un solo protagonista; non è possibile cambiare personaggio a metà avventura. Per giocare con un altro protagonista si crea un nuovo profilo.

## 5. Ambientazioni e universo narrativo

Le ambientazioni devono essere surreali, comiche e memorabili. La loro scelta non è casuale: deve essere coerente con la difficoltà e con gli argomenti del percorso didattico.

**Catalogo ufficiale sostitutivo – 20/12/2026 (37 ambientazioni)**

Il committente sostituisce integralmente l'elenco precedente con questa lista, nell'ordine indicato. È la fonte di verità per la produzione delle future ambientazioni. La sequenza didattica e le associazioni agli argomenti saranno definite in base alle competenze da insegnare.

1. Acconciatore Di Parrucche E Toupet
2. Allevamento Di Lumache E Lombrichi
3. Banca
4. Barbiere X Pelati
5. Base Militare
6. Boutique Di Arredamento Sacro
7. Cantiere
8. Cantina Di Invecchiamento Bibite Gassate
9. Centro Di Collaudo Di Materassi E Divani
10. Centro Estetico X Manichini
11. Centro Raccolta Rifiuti Con Oggetti Impossibili
12. Clinica Per La Riparazione Di Bambole
13. Coffee Shop Marijuana
14. Deposito Bagagli Di Una Stazione Ferroviaria
15. Deposito Di Giostre E Autoscontri Smontati
16. Distributore Automatico Bambole Gonfiabili
17. Fabbrica Buchi Di Ciambelle
18. Filatura Lanuggine Ombelico
19. Galleria D'Arte Per Quadri Bianchi
20. Gelateria In Antartide
21. Hotel In Un'Isola Deserta
22. Laboratorio Di Dentiere
23. Lavanderia Carta Igienica Usata
24. Museo Sex Toys Divertenti
25. Negozio Estintori Scarichi
26. Outlet Natale Estivo
27. Ristorante Sushi Sotto Il Mare
28. Serra Piante Carnivore
29. Showroom Wc
30. Supermercato
31. Ufficio
32. Vendita Noleggio Bare
33. Vivaio Piante Finte
34. Officina Giostre Luna Park
35. Magazzino Di Magazzini
36. Distilleria Analcolici
37. Mercatino Auto Scassate

Il Supermercato esistente è confermato. I precedenti mondi non presenti in questa lista sono esclusi dal catalogo ufficiale. Gli asset già creati sono conservati nel repository per evitare perdita di lavoro. Le missioni Condizioni (magazzino di manichini) e Cicli (fabbrica di occhi di vetro) restano temporaneamente compatibili con i salvataggi e i contenuti precedenti, fino a migrazione verso ambienti della nuova lista. Non presentare i vecchi fondali come nuove ambientazioni: ogni nuovo ambiente richiede cinque reparti, briefing, missioni, NPC, Mini-Boss e ricompensa coerenti. I riferimenti storici alle ambientazioni precedenti nelle altre sezioni descrivono lo stato di implementazione, non nuove approvazioni.

La storia è un'avventura RPG con personaggi ricorrenti, dialoghi, imprevisti, missioni secondarie e Boss narrativi. L'esplorazione è guidata e limitata: il giocatore segue missioni e tappe sequenziali, senza perdersi in un mondo aperto dispersivo. Restano fondamentali movimento, interazioni e atmosfera RPG.

Le missioni secondarie sono facoltative: danno XP e ricompense, ma non sono necessarie per superare gli esami o sbloccare i livelli.

## 6. Struttura didattica e ciclo di gioco

Ogni materia ha un percorso composto da livelli. Ogni livello contiene più argomenti, organizzati in tappe.

### Struttura obbligatoria di una missione

Ogni missione didattica ordinaria è organizzata in un briefing iniziale e quattro step didattici sequenziali. Il briefing non viene conteggiato come attività didattica. Nella prima missione del supermercato il briefing e lo Step 1 condividono la Scena 1; lo Step 3 si svolge in due scene distinte (metodo e prova pratica); lo Step 4 è la Scena 5. Vedi §25 per la composizione e i collegamenti vincolanti.

**Briefing — Step 0, fuori dagli step**
- Presenta contesto narrativo, problema da risolvere, obiettivo e personaggi coinvolti.
- Non assegna competenze e non sostituisce le attività didattiche.

**Step 1 — Incontro, lezione e laboratorio**
- Il giocatore raggiunge il primo punto d'interesse.
- Il tutor introduce e spiega il concetto con esempi progressivi.
- Il giocatore svolge un laboratorio guidato e comprende il collegamento tra codice e ambiente.
- La lezione non deve anticipare la soluzione delle prove successive.

**Step 2 — Verifica di comprensione**
- Il giocatore affronta 10 esercizi sul contenuto della lezione e del laboratorio.
- La soglia è almeno 9 risposte corrette su 10.
- Se non supera la soglia, riceve un ripasso mirato e un nuovo tentativo con esercizi differenti.
- Nessun errore comporta perdita di XP, oggetti o progressi.

**Step 3 — Terminale e scrittura autonoma**
- Il tutor insegna esplicitamente come tradurre una richiesta in istruzioni di codice: comprendere il problema, individuare dati e operazioni, organizzare i passaggi, scrivere, eseguire e controllare il risultato.
- Dopo la spiegazione, il giocatore seleziona **«Ho capito»** per avviare la prova.
- L'editor parte vuoto: non mostra codice soluzione, codice già compilato o uno starter code che consenta di copiare la risposta.
- Il problema è nuovo, concreto e coerente con l'ambientazione.
- Il giocatore scrive ed esegue autonomamente il programma. La valutazione usa criteri oggettivi e casi di test, non la sola somiglianza testuale con una soluzione modello.
- Il tutor può fornire indizi progressivi senza mostrare direttamente la soluzione.

**Step 4 — Mini-Boss della missione**
- È accessibile soltanto dopo il superamento dello Step 2 e della prova pratica autonoma dello Step 3.
- Propone un problema nuovo e integrato che verifica tutte le competenze affrontate nella missione corrente, comprese quelle già verificate negli step precedenti.
- Non deve riproporre semplicemente una domanda già vista né fornire codice da copiare.
- Il superamento assegna l'oggetto-conoscenza e consente di avanzare alla missione successiva.

Il percorso adattivo resta obbligatorio: prima della missione si verificano prerequisiti e competenze già possedute. Una diagnostica oggettiva può evitare la ripetizione della spiegazione ordinaria soltanto se copre gli stessi obiettivi, raggiunge almeno 9/10 e comprende le abilità pratiche essenziali. Non è sufficiente l'autovalutazione. Anche quando la lezione viene saltata, la competenza pratica e il mini-Boss devono essere dimostrati. I prerequisiti non dimostrati non possono essere saltati.

### Ciclo del livello

Ogni livello contiene più missioni. Al termine di tutte le missioni previste, il giocatore affronta un **Boss finale di livello**, distinto dai mini-Boss delle singole missioni. Il Boss finale integra l'insieme degli argomenti del livello, con un problema originale, criteri oggettivi e prove pratiche.

### Errori, recupero e ripetizione

- Una risposta errata deve essere accompagnata da una spiegazione comprensibile.
- Se un esercizio non riesce, il tutor offre prima un indizio, poi un aiuto più preciso e infine, se necessario, una spiegazione completa.
- Dopo aver ricevuto la spiegazione, il giocatore deve poter rieseguire il codice e dimostrare di aver capito.
- Se il mini-test non viene superato, il gioco propone un ripasso mirato sulle lacune individuate e un nuovo tentativo con domande differenti sullo stesso argomento.
- Il fallimento di un mini-Boss consente di riprovare senza perdere l'argomento già acquisito.
- Nessun errore comporta perdita di XP, oggetti o livelli.

### Mini-test

Ogni argomento termina con un mini-test di **10 domande**. La soglia minima di superamento è **90%**, quindi almeno **9 risposte corrette su 10**.

Le domande devono verificare comprensione e capacità di applicazione, non soltanto memoria. Le varianti devono essere differenti nei tentativi successivi.

### Boss di argomento e Boss di livello

- Ogni argomento ha un proprio mini-Boss.
- Il mini-Boss è accessibile **soltanto dopo aver superato la verifica di comprensione (Step 2) e la prova pratica autonoma (Step 3)** della missione. Deve proporre un problema nuovo e integrare tutte le competenze affrontate nella missione corrente.
- Ogni livello termina con un Boss finale che verifica l'insieme degli argomenti affrontati.
- I Boss devono essere inerenti sia all'argomento didattico sia all'ambiente narrativo: niente nemici generici scollegati dal contesto.
- La grafica e le meccaniche di ciascun Boss vanno progettate appositamente in base al contenuto da verificare.
- La sfida deve includere comprensione e applicazione pratica: risoluzione di un problema, ragionamento, domande e/o codice da scrivere, con valutazione oggettiva del risultato.
- Dopo la vittoria si ottengono ricompensa, XP, evoluzione del personaggio e sblocco del livello successivo.

Esempi concettuali nel supermercato:
- variabili: una cassa impazzita che gestisce valori;
- condizioni: un direttore che blocca i passaggi in base a regole;
- cicli: un nastro trasportatore che ripete operazioni;
- funzioni: una macchina confezionatrice da riparare.

### Ciclo completo del primo prototipo

Il primo livello deve includere realmente:
- esplorazione e movimento;
- incontri e dialoghi;
- lezione interattiva;
- domande e spiegazioni;
- editor ed esecuzione del codice;
- esercizio pratico con effetto nel mondo;
- mini-test;
- acquisizione dell'oggetto-conoscenza;
- mini-Boss;
- Boss finale di livello;
- ricompensa ed evoluzione;
- salvataggio automatico;
- ripresa della partita e avanzamento.

Una demo con schermate scollegate o quiz senza mondo di gioco non soddisfa l'obiettivo.

## 7. Difficoltà e valutazione iniziale

Le difficoltà hanno nomi ludici, approvati per il progetto:

| Difficoltà tradizionale | Nome CODE QUEST |
|---|---|
| Facile | **Spegni e riavvia** |
| Medio | **Modalità provvisoria** |
| Difficile | **Overclock** |
| Esperto | **Matrix** |

All'inizio il giocatore svolge un test di ingresso. Se dimostra già competenze di livello medio, può iniziare direttamente da **Modalità provvisoria**, con l'evoluzione del personaggio coerente con il livello raggiunto. Le competenze precedenti possono comunque essere verificate.

Nel percorso di una materia, la progressione guidata segue l'ordine didattico predefinito, ma non obbliga a ripetere lezioni già padroneggiate:
- prima di ogni tappa viene verificato che i prerequisiti siano dimostrati;
- una diagnostica oggettiva può riconoscere una competenza già acquisita e sostituire la lezione ordinaria;
- la diagnostica deve rispettare gli stessi obiettivi e la stessa soglia del mini-test ordinario, includendo una prova pratica per le abilità operative;
- superata la diagnostica, il giocatore acquisisce l'oggetto-conoscenza e affronta il mini-Boss della tappa;
- se la diagnostica evidenzia lacune, il tutor propone la lezione e il recupero mirato sugli obiettivi non padroneggiati;
- una competenza non dimostrata resta un prerequisito da recuperare prima di procedere oltre.

Il percorso è comune negli obiettivi e adattivo nelle attività. Chi dimostra maggiore padronanza riceve meno ripetizione e sfide adeguate; chi incontra difficoltà riceve spiegazioni, esercizi e rinforzi. Gli standard di apprendimento, le prove pratiche e le soglie di superamento restano invariati. Nessun errore comporta perdita di XP, oggetti o livelli già conquistati.

## 8. Tutor didattico

Il tutor narrativo è il **Mentore Nerd**:
- simpatico, ironico e appassionato di tecnologia;
- spiega in modo semplice senza banalizzare;
- usa battute e riferimenti alla cultura geek;
- incoraggia senza regalare le risposte;
- propone indizi progressivi e aiuta a ragionare.

La spiegazione segue un approccio misto: breve introduzione, spiegazione, esempio pratico, domanda, esercizio e approfondimento quando serve.

Il tutor deve adattare il supporto alle capacità del giocatore senza sostituirsi al suo ragionamento.

## 9. Programmazione pratica e collegamento con il mondo

Il codice pratico deve essere presente fin dalle prime missioni.

Per il primo prototipo:
- linguaggio: Python;
- editor di codice integrato;
- console di esecuzione;
- mondo di gioco collegato ai risultati del codice.

Il codice deve produrre effetti visibili nel supermercato. Esempio: modificare una variabile prezzo e rieseguire il programma aggiorna il prezzo visualizzato sullo scaffale.

Gli esercizi passano progressivamente da guidati a semi-guidati e autonomi. Gli esercizi guidati restano disponibili anche nei livelli avanzati.

Il debugging è progressivo: primo indizio, aiuto più preciso, spiegazione completa se necessaria. Dopo il supporto, il giocatore deve poter correggere e rieseguire il proprio codice.

## 10. Materie e modalità

### Materie previste

Ogni materia avrà il proprio percorso, livelli, ambientazioni coerenti, personaggi, missioni, mini-Boss e Boss finali, collegati alla storia generale:
- Python;
- SQL;
- Excel;
- Data Analytics;
- Statistica;
- Power BI;
- Intelligenza Artificiale.

I percorsi sono separati ma interconnessi. I prerequisiti sono intelligenti: il tutor valuta le competenze con prove oggettive, evita lezioni già padroneggiate e propone recuperi mirati quando rileva lacune. L'ordine didattico predefinito resta la guida del percorso; le tappe possono essere superate senza ripetere la lezione soltanto quando prerequisiti e competenze sono stati dimostrati. Non si possono saltare competenze richieste sulla sola base di una scelta o autovalutazione.

### Modalità Avventura

È il percorso RPG principale, con storia, missioni, progressione, verifiche, Boss e ricompense.

### Modalità Laboratorio libero

È accessibile anche al di fuori delle missioni e comprende:
- editor Python libero;
- console per eseguire codice;
- sperimentazione senza penalità;
- esercizi facoltativi.

Non applica pressione su XP o progressione e non sostituisce le verifiche della modalità Avventura.

## 11. Progressione, profili e salvataggi

### Progressione e ricompense

Le ricompense comprendono:
- XP;
- oggetti collezionabili;
- abiti e personalizzazione estetica;
- evoluzione visiva del personaggio;
- sblocco di nuovi livelli e ambientazioni.

Non è previsto inizialmente un sistema complesso di equipaggiamento o abilità speciali.

Non esistono punti salute o vite. Il giocatore può sbagliare e riprovare senza penalità.

### Statistiche

Mostrare soltanto le statistiche essenziali:
- XP;
- livello del personaggio;
- progresso nell'avventura.

Non realizzare dashboard dettagliate o grafici statistici.

### Profili

Un account può contenere più profili indipendenti. Ogni profilo mantiene:
- protagonista scelto;
- difficoltà e percorso;
- progressi e oggetti;
- lingua;
- salvataggi.

Si inizia come ospite. In seguito il profilo ospite può essere convertito in account mantenendo tutti i progressi.

### Salvataggi

Salvataggio automatico continuo. Il giocatore deve poter riprendere esattamente da dove si era interrotto, anche dopo aver chiuso o ricaricato l'applicazione.

Il prodotto è **solo online**: non è richiesta una modalità offline.

## 12. Lingue

Italiano e inglese devono essere supportati fin dalla prima versione.

La localizzazione riguarda:
- interfaccia;
- dialoghi e storia;
- lezioni;
- esempi e spiegazioni;
- domande e risposte;
- esercizi;
- tutor e feedback.

Le due lingue devono mantenere equivalenza didattica. Il codice Python e la sintassi dei linguaggi di programmazione non vengono tradotti.

## 13. Audio

- Musiche differenti per le ambientazioni.
- Effetti sonori dedicati a movimento, interazioni, raccolta oggetti, risposte, errori e Boss.
- Controlli separati per volume musica ed effetti sonori.
- Musiche originali oppure utilizzate con licenze compatibili con il progetto.

## 14. Attestati

CODE QUEST può rilasciare attestati interni per ogni materia e percorso di difficoltà completato.

Ogni attestato riporta:
- nome del giocatore;
- personaggio utilizzato;
- data;
- competenze acquisite.

Gli attestati sono riconoscimenti interni al gioco e **non sono certificazioni ufficiali**.

## 15. Intelligenza artificiale

L'IA è integrata come supporto per:
- tutor didattico;
- generazione controllata di varianti di domande ed esercizi;
- valutazione assistita di risposte aperte;
- adattamento del percorso e dei suggerimenti;
- assistenza al codice e al debugging.

Vincoli:
- l'IA non è l'unico giudice;
- l'IA non può assegnare competenze o promuovere autonomamente senza verifiche oggettive;
- domande, esercizi e problemi devono provenire da un archivio ampio e verificato, con varianti generate e controllate;
- il codice deve essere sottoposto a test automatici e controlli deterministici dove possibile;
- l'architettura IA deve poter cambiare modello o fornitore senza riscrivere il prodotto.

## 16. Tecnologie, costi e architettura

La scelta tecnologica dettagliata sarà definita nella progettazione tecnica successiva, senza dare per scontato che lo stack precedente debba essere mantenuto.

Requisiti vincolanti:
- componenti gratuiti e open source;
- nessuna API a pagamento obbligatoria;
- considerare i limiti reali dei servizi gratuiti: gratuito non significa illimitato;
- componenti modulari, sostituibili e documentati;
- nessuna dipendenza vincolante da un singolo fornitore;
- possibilità di gestione autonoma e migrazione futura;
- un'unica base di progetto per le piattaforme previste.

La soluzione deve essere progettata per essere espandibile: nuove materie, linguaggi, ambientazioni, personaggi e funzionalità devono poter essere aggiunti senza ricostruire il sistema.

## 17. Piattaforme e distribuzione

Dalla prima versione:
- PC;
- tablet;
- smartphone;
- interfaccia responsive;
- controlli da tastiera e mouse;
- controlli touch.

Distribuzione prevista:
1. Web app;
2. PWA installabile;
3. preparazione successiva dell'APK Android e della pubblicazione su Google Play.

Si mantiene un'unica base di progetto, evitando applicazioni separate per ogni piattaforma.

Gli aggiornamenti devono prevedere:
- controlli di sicurezza;
- distribuzione progressiva;
- blocco di versioni difettose;
- possibilità di ripristinare l'ultima versione stabile.

## 18. Account, sicurezza e privacy

Requisiti:
- protezione di account e sessioni;
- autenticazione a due fattori (2FA);
- ruoli e permessi;
- isolamento dei dati tra account e profili;
- API protette;
- controlli antiabuso;
- raccolta minima dei dati;
- possibilità di esportare e cancellare i dati;
- politiche configurabili di conservazione e anonimizzazione.

Il profilo ospite deve poter essere convertito in account senza perdita dei progressi.

## 19. Ambienti di sviluppo e qualità

Devono esistere tre ambienti distinti:
1. sviluppo;
2. test;
3. produzione.

I passaggi tra ambienti devono essere controllati.

### Test obbligatori

La pipeline deve coprire:
- test funzionali;
- test del ciclo didattico e di gioco;
- test grafici e responsive;
- desktop, smartphone e tablet;
- controlli touch, tastiera e mouse;
- salvataggio, ricaricamento e ripresa della partita;
- test di regressione;
- sicurezza;
- prestazioni;
- accessibilità;
- compatibilità.

**Anche un solo test obbligatorio fallito blocca la pubblicazione.** Non si dichiara una versione pronta e non si rilascia una build se i controlli obbligatori non sono superati.

Le verifiche devono essere ripetibili e documentate. Evitare patch casuali e ripetizione di tentativi già falliti senza una diagnosi della causa.

## 20. Ordine di progettazione e realizzazione

L'ordine di lavoro è vincolante per evitare di costruire contenuti prima di aver validato le fondamenta.

### Fase 1 — Fondamenta
- consolidare questa Bibbia;
- inventariare e proteggere sprite, loghi e riferimenti;
- definire architettura e tecnologie coerenti con i vincoli;
- definire struttura dati, profili, progressione e salvataggi;
- definire standard di qualità e pipeline.

### Fase 2 — Progettazione didattica del primo livello
- definire il syllabus Python del livello iniziale;
- stabilire prerequisiti e obiettivi misurabili;
- progettare lezioni, esempi, esercizi e varianti delle domande;
- progettare mini-test da 10 domande con soglia 9/10;
- progettare mini-Boss tematici;
- progettare il Boss finale del livello.

### Fase 3 — Vertical slice completo
Realizzare il primo livello giocabile con Nerd, supermercato e Python, comprendendo l'intero ciclo dal primo movimento alla vittoria sul Boss, ricompensa, evoluzione, salvataggio e ripresa.

### Fase 4 — Validazione
Testare il ciclo completo su PC, tablet e smartphone. Correggere le cause dei difetti alla radice. Non estendere i contenuti finché il vertical slice non è stabile e verificato.

### Fase 5 — Espansione
Solo dopo la validazione:
- altri livelli Python;
- nuove ambientazioni;
- altri protagonisti e relativi profili;
- SQL, Excel, Data Analytics, Statistica, Power BI e IA;
- ulteriori sistemi narrativi e contenuti.

## 21. Regole di gestione del repository

La ripartenza richiesta è una riprogettazione da zero: non si deve conservare automaticamente il vecchio codice, le vecchie architetture, i tentativi o le soluzioni che hanno prodotto instabilità.

Sono da conservare:
- sprite e loghi;
- riferimenti grafici approvati;
- ordine di progettazione;
- obiettivi e specifiche di questa Bibbia.

Prima di qualsiasi eliminazione:
1. inventariare il contenuto del repository;
2. identificare gli asset da preservare;
3. verificarne integrità e copie;
4. presentare il piano di pulizia;
5. attendere l'approvazione del committente;
6. eseguire le modifiche in modo controllato e verificabile.

Non cancellare branch, file o cronologia senza che il piano sia stato definito e approvato. La creazione di questo documento non autorizza automaticamente altre operazioni distruttive.

### Procedura di trasferimento degli asset

- PNG e altri file piccoli: trasferimento diretto tramite Git Blob API.
- Pacchetti con molti asset: compressione e trasferimento organizzato.
- File grandi: Git locale e push tramite GitHub, oppure Git LFS quando necessario.
- Dopo ogni caricamento: verificare i file, registrare il commit e svolgere i test pertinenti.

## 22. Criteri di accettazione del primo prototipo

Il primo prototipo è accettabile soltanto se un giocatore può:

1. avviare una partita come ospite;
2. scegliere o ricevere il Nerd come protagonista iniziale;
3. muoversi nel supermercato con controlli desktop e touch;
4. seguire una missione guidata e interagire con personaggi e oggetti;
5. ricevere una spiegazione didattica;
6. rispondere a domande e ricevere feedback utile;
7. scrivere ed eseguire codice Python;
8. osservare nel mondo di gioco gli effetti del codice;
9. completare esercizi progressivi;
10. superare un mini-test da 10 domande con almeno 9 risposte corrette;
11. acquisire l'oggetto-conoscenza e affrontare il mini-Boss solo dopo il test;
12. affrontare e superare il Boss finale del livello;
13. ottenere XP, ricompensa ed evoluzione del personaggio;
14. sbloccare il contenuto successivo;
15. chiudere e riaprire il gioco ritrovando esattamente i propri progressi;
16. completare il percorso in italiano e in inglese;
17. svolgere i test obbligatori senza fallimenti su PC, tablet e smartphone.

Un prototipo che non copre questo ciclo non è la prima versione funzionante richiesta.

---

## 23. Regola finale: questa è la Bibbia

Questo documento è il riferimento centrale di CODE QUEST 2.0.

Ogni futura attività deve:
- partire da queste specifiche;
- rispettare le decisioni confermate;
- segnalare apertamente eventuali conflitti o requisiti non ancora definiti;
- non inventare decisioni attribuendole al committente;
- non ridurre gli obiettivi per comodità tecnica senza approvazione;
- verificare il lavoro prima di dichiararlo completato.

Le decisioni possono evolvere, ma solo attraverso una revisione esplicita e tracciabile di questa Bibbia.

**Obiettivo ultimo:** costruire un vero videogioco didattico, divertente e coerente, nel quale il giocatore impara competenze concrete perché le usa per superare missioni e problemi, non perché ha semplicemente letto una lezione o indovinato una risposta.


---

## 24. Chiarimento approvato — navigazione guidata nel supermercato

Il committente ha precisato che la priorità assoluta di CODE QUEST è l'insegnamento, non il movimento libero o il gameplay fine a sé stesso. Questa decisione chiarisce e restringe il modello di esplorazione descritto nelle sezioni precedenti.

Per il supermercato e per le prime vertical slice:

- il personaggio **non si muove liberamente** nell'ambiente;
- segue un percorso definito tra gli scaffali e le aree del supermercato;
- il percorso è composto da tappe e collegamenti prestabiliti;
- il giocatore avanza da una tappa alla successiva e può tornare alle tappe già raggiunte;
- lezioni, esercizi, mini-test e incontri si attivano in punti didattici predisposti;
- il movimento serve a rendere leggibile e coinvolgente il percorso di apprendimento, non è una meccanica da sviluppare autonomamente;
- non sono richiesti fisica di movimento libera, collisioni complesse o navigazione open-world.

La prima implementazione può usare spostamenti automatici tra punti fissi, controllati da comandi semplici e touch. La struttura del percorso deve essere configurabile con dati, così da poter aggiungere o riordinare tappe senza riscrivere il sistema di movimento.

**Priorità di prodotto:** chiarezza didattica, accesso immediato alle attività, affidabilità e semplicità di sviluppo. L'atmosfera RPG e la pixel art restano, ma sono al servizio dell'apprendimento.

Questo chiarimento è una decisione approvata dal committente e prevale su qualsiasi interpretazione precedente che richieda movimento libero nel supermercato.

---

## 25. Revisione approvata — un supermercato, cinque scene collegate (18 dicembre 2026)

Il committente ha precisato la struttura narrativa, didattica e grafica della prima missione. Le cinque scene sono aree distinte dello **stesso supermercato**, non cinque livelli o ambientazioni indipendenti. Questa disposizione prevale sulle precedenti mappature dei reparti.

| Scena | Reparto | Attività obbligatoria | Condizione di avanzamento |
|---|---|---|---|
| 1 | Ingresso | Briefing, lezione e laboratorio guidato | Completare briefing e laboratorio |
| 2 | Ortofrutta | Verifica di 10 esercizi | Almeno 9/10; se insufficiente, ripasso e nuovo tentativo |
| 3 | Scaffali | Metodo di risoluzione dei problemi | Conferma «Ho capito» dopo la spiegazione |
| 4 | Panetteria | Scrittura autonoma del codice | Programma autonomo superato |
| 5 | Cassa | Mini-Boss del supermercato, sfida finale della missione | Risoluzione del problema integrato |

Il Mini-Boss conclude questa missione; resta distinto dal Boss finale dell'intero livello Python previsto dal §6.

### Composizione visiva vincolante
- Visuale laterale 2D pixel art rétro 16-bit. L'immagine allegata dal committente il 18/12/2026 (protagonista in primo piano a sinistra, interlocutore e cassa a destra, scaffali dettagliati, pavimento riflettente e insegne colorate) è il nuovo riferimento per qualità, prospettiva, scala e composizione.
- Il protagonista originale, il Nerd, è ben visibile a **sinistra**, in primo piano, rivolto verso il problema. I personaggi dell'immagine di riferimento non sostituiscono il Nerd approvato.
- L'interlocutore, il briefing, l'obiettivo, la lezione, l'esercizio e il mini-Boss trovano posto nella parte **destra**. Il pannello didattico non deve oscurare il protagonista o sostituire la scena.
- Ogni reparto ha un fondale statico dedicato. Le cinque immagini devono condividere pavimento, prospettiva, illuminazione, palette, soffitto, colonne, insegne e scala, in modo da essere percepite come parti contigue dello stesso edificio.
- Il passaggio avviene soltanto dopo le attività richieste; il personaggio si muove su comando durante la transizione e torna fermo nella scena successiva. Niente sfondi animati, movimento libero o animazione idle continua. Eventuali interlocutori e mini-Boss sono sprite indipendenti.
- Su schermi stretti il layout può disporre la scena sopra l'attività per mantenere leggibilità e controlli touch.
- I cinque fondali definitivi sono stati realizzati secondo il riferimento e approvati dal committente: Ingresso, Ortofrutta, Scaffali, Panetteria e Cassa. I vecchi placeholder inutilizzabili non sono renderizzati. I personaggi rimangono sprite indipendenti.

Il piano tecnico corrente è in `docs/SUPERMARKET_WORLD_DESIGN.md`. Questa revisione non autorizza modifiche a main o agli asset originali approvati.

---

## 26. Aggiornamento grafico e feedback delle risposte — 18 dicembre 2026

Il committente ha approvato i cinque fondali coordinati e la nuova rappresentazione del Nerd, confermando i tratti originali: gamer cicciottello, brufoli visibili, cuffie, occhiali, Coca-Cola e patatine. Tali elementi devono restare riconoscibili nelle pose. L'originale sprite compatto è conservato; il nuovo atlas ha 16 pose omogenee. Il direttore è un NPC indipendente, con posa di briefing e posa di mini-Boss alla Cassa, più stato di vittoria.

**Feedback didattico:** dopo ogni risposta, corretta o errata, mostrare un indicatore compatto, colorato e leggibile, la corretta opzione e soprattutto una spiegazione ben evidenziata e di dimensione maggiore. La spiegazione resta visibile fino alla conferma del giocatore, anche dopo la decima domanda, prima di mostrare l'esito della verifica.

Il nuovo set è registrato in `docs/SUPERMARKET_ART_ASSETS.md`. Restano da realizzare e integrare gli sprite della Secchiona, dell'Impiegato e della Hacker secondo il roster approvato; la struttura di gioco non viene modificata.

---

## 27. Navigazione iniziale e attraversamento delle scene (18 dicembre 2026)

- Splash e logo LUCIDEAS approvati: conservare invariati. Dopo lo splash mostrare CODE QUEST 2.0 — Turno Zero, scopo del gioco, menu delle sette materie e test di livello prima della missione. La prima missione Python è giocabile; i corsi non ancora implementati sono dichiarati Coming Soon.
- Diagnostica iniziale Python: 10 domande oggettive di livello medio, 9/10 per raccomandare Modalità provvisoria; in caso contrario 10 domande di base per individuare lacune e raccomandare Spegni e riavvia. Risultato salvato e ripetibile, senza XP e senza sbloccare automaticamente le competenze. La diagnostica è di orientamento: i percorsi medio/avanzato non ancora disponibili e le prove pratiche necessarie non sono sostituiti dal quiz.
- Le cinque scene del supermercato sono approvate. All'avanzamento il Nerd percorre l'intero fondale verso destra fino a uscire, entra da sinistra nella scena successiva e raggiunge la posizione di riposo. In senso inverso esce a sinistra ed entra da destra. Durante il passaggio i comandi sono bloccati, il fondale cambia solo all'uscita e il movimento cessa a destinazione. Rispettare la preferenza di movimento ridotto.
- Il menu permette di riprendere la missione dal salvataggio senza azzerare i progressi. Non modificare la grafica approvata.

---

## 28. Accesso diretto, consultazione e briefing narrativo (18 dicembre 2026)

- Il test iniziale è facoltativo. La scelta di saltarlo permette di iniziare la missione base disponibile o riprendere il salvataggio, senza inventare esiti, XP o prerequisiti. Restano obbligatorie le verifiche didattiche della missione.
- In ogni step, il giocatore può consultare briefing e lezioni già accessibili e rientrare nella sfida. La consultazione è in sola lettura, non azzera le risposte o il codice in corso e non assegna punteggi. La navigazione tra scene già accessibili resta possibile; i comandi sono bloccati durante l'esecuzione di codice e il movimento.
- Ogni missione inizia con un incontro narrativo visibile con un interlocutore che presenta un problema plausibile, collegato alle competenze da apprendere. Nella missione Python Variabili, Lucia, cliente preoccupata, mostra uno scontrino che riporta solo il prezzo unitario nonostante due cassette di mele. Il Nerd deve memorizzare prezzo, quantità e prodotto, ripristinare il calcolo della spesa, e dimostrare la soluzione al direttore nella sfida finale. La cliente è un NPC indipendente all'ingresso; il direttore resta il Mini-Boss della cassa. Il dialogo è rileggibile anche in seguito.


## 29. Home arcade, ripetizione e protagonisti (18 dicembre 2026)

- Splash LUCIDEAS invariato; logo originale visibile CODEQUEST (senza versione 2.0) e tipografia Press Start 2P per i titoli del menu. Icone specifiche Python, Excel e Power BI; simboli tematici originali per le discipline senza marchio unico.
- RICOMINCIA MISSIONI: conferma esplicita, reset dei progressi e XP della missione del solo personaggio selezionato, ritorno all'ingresso, nuovo set di domande e nuovi valori/prodotti per i laboratori e il mini-Boss. La diagnostica rimane disponibile.
- Il giocatore seleziona uno dei quattro protagonisti dopo lo splash, prima del menu corsi. Può cambiare profilo dal menu: i salvataggi sono separati per protagonista. Tutti usano lo stesso percorso guidato, idle fermo e animazione di camminata. Lucia ha quattro pose di dialogo indipendenti, disattivate con preferenza movimento ridotto.
- I futuri mondi mantengono la struttura didattica a cinque scene con ambienti differenti. Nessun ambiente è dichiarato giocabile prima dell'integrazione dei contenuti e delle verifiche.

## 30. Identità visiva dei mondi e tono dei personaggi (18 dicembre 2026)

- Ogni mondo deve possedere una propria architettura, palette cromatica, atmosfera e disposizione degli oggetti: evitare la ripetizione del layout del supermercato e il semplice cambio dei colori. Conservare il linguaggio pixel art 16-bit, la prospettiva 2D laterale e il cammino libero in primo piano.
- Le descrizioni dei quattro protagonisti devono essere divertenti, assurde e irriverenti, valorizzando le caratteristiche originali senza modificarne l'identità grafica.
- All'interno dei livelli, titoli, indicatori, percorso e pulsanti utilizzano Press Start 2P, come nella home. Testo didattico esteso, opzioni di risposta ed editor Python conservano font leggibili (monospace per il codice).


## Aggiornamento vincolante — sei step didattici separati (18/12/2026)
Prevale sulle precedenti sequenze a cinque scene e sulle verifiche di missione da 10 domande. Per ogni argomento: 0 Briefing; 1 Lezione teorica; 2 Verifica (20 esercizi, cinque per fascia Base, Intermedio, Applicazione, Avanzato, almeno 18/20); 3 Laboratorio guidato con esecuzione reale e output visibile; 4 Scrittura autonoma su problema reale; 5 Mini-Boss. La convalida del codice non naviga automaticamente: risultato ed eventuale errore sono esposti e il giocatore sceglie quando continuare. Briefing e lezione sono schermate distinte nell'ingresso, riutilizzando il fondale approvato; transizioni camminate tra reparti. Il test di ingresso rimane facoltativo e separato. Migrazione v3: sono conservati briefing e lezione, la nuova verifica e le prove successive vanno superate con il nuovo protocollo; il salvataggio v2 non viene cancellato.


## Aggiornamento — feedback immediato e reazioni dei protagonisti
Nella verifica della missione, la selezione di una risposta è definitiva per la domanda corrente: apre direttamente la spiegazione, indica l'esito e avvia una reazione del personaggio. Il pulsante Prossimo esercizio rimane per consentire la lettura; nessuna doppia registrazione. Anche nel test di livello opzionale la selezione apre direttamente la spiegazione, senza modificare punteggio o soglie. Ogni protagonista ha cinque reazioni di vittoria e cinque di errore, con coreografie, icone pixel art e tempi personalizzati, riprodotte a rotazione indipendente (40 reazioni totali); la reazione termina tornando alla posizione base, si interrompe all'avanzamento ed è statica con movimento ridotto. Si riutilizzano gli atlanti grafici approvati, senza sostituire i personaggi. Le reazioni sono collegate alle risposte della missione, non al test di livello che non ha scena di gioco.


## Reazioni recitate — aggiornamento approvato
Le 40 reazioni sono ora vere sequenze disegnate, una fila da quattro fotogrammi originali per scena, con accessori, espressioni e mani coerenti. Otto atlanti separati win/loss, 20 frame ciascuno, 320×320 px per frame; le animazioni dei quattro personaggi conservano l'artwork originale per riposo e camminata. Il Nerd beve una cola, mangia patatine e hamburger, danza e fa moonwalk; si dispera con lattina, patatine, cuffie e game over. Secchiona: libri, voto, piroetta, occhiali, matita; appunti, strappo, voto imperfetto, facepalm e libro. Impiegato: caffè, cravatta, timbro, sedia, banconote; caffè sputato, capelli, stampante, carta, scrivania. Hacker: laptop, techno, occhiali, acrobazia, ninja; tastiera, cavo, cappuccio, cortocircuito, laptop fumante. Riproduzione di circa 2 secondi, senza conferma della risposta; ritorno allo sprite di riposo e interruzione sicura se si cambia scena. Con movimento ridotto mostra solo la posa finale. Sostituisce le precedenti reazioni ottenute con icone e trasformazioni dello sprite.


### Ritmo arcade e continuità del movimento
Le reazioni usano gli stessi quattro fotogrammi originali, con durate complessive di circa 0,7–1 secondo e pause massime di 330 ms. Durante i fotogrammi, il renderer aggiorna in modo continuo piccoli movimenti di corpo e traiettorie distinti per tipo di azione, senza scie o sovrapposizioni di immagini; piedi ancorati al pavimento nelle azioni a terra. La modalità movimento ridotto resta statica. I disegni intermedi aggiuntivi non fanno parte di questo intervento.


### Ritmo arcade turbo — correzione su feedback
Le 40 reazioni durano ora 305–495 ms, con pose iniziali di 45–65 ms e finali non superiori a 130 ms. La durata è misurata sul tempo monotono reale (non sul delta smussato di Phaser), così un frame lento o saltato non rallenta l'azione. Gli sprite originali e l'impostazione di movimento ridotto restano intatti.


### Estensione didattica — secondo argomento Python, Condizioni
Nel livello supermercato, Variabili sblocca Condizioni solo dopo il suo mini-Boss. Condizioni riutilizza temporaneamente i cinque fondali approvati e presenta sei step indipendenti: briefing sul riordino e sugli sconti, lezione if/elif/else e operatori, verifica 20 esercizi con soglia 18/20, laboratorio guidato, programma autonomo valutato su quattro quantità, mini-Boss valutato su sei combinazioni (totale negativo, soglia inclusiva e tessera). Tutti i casi devono riuscire; è un mini-Boss di argomento, non il Boss finale del livello. Le due missioni mantengono progresso, XP, scena corrente, tentativi e codice distinti per protagonista. Il reset è per argomento; il reset di Variabili blocca Condizioni fino al nuovo completamento senza cancellarne il salvataggio. I draft di quiz e editor sono ripristinati e invalidati al riavvio del relativo argomento. I fondali e gli sprite non vengono modificati. Cicli, funzioni e Boss finale rimangono da implementare.


### Regola vincolante per ogni argomento — 19/12/2026

Il modello del supermercato è obbligatorio per **tutte** le materie e tutti gli argomenti, non soltanto per Python. Una missione non si dichiara giocabile finché sono presenti e collegati:

1. Un problema concreto, plausibile e coerente con la competenza da acquisire, inserito in una situazione narrativa assurda e memorabile.
2. Un ambiente dedicato o coerente con il problema, composto da cinque reparti contigui dello stesso mondo; fondali statici 16:9, protagonista grande a sinistra e interlocutori/obiettivo a destra. Il passaggio tra reparti avviene camminando.
3. Un NPC visibile e indipendente dallo sfondo che presenta il problema nel briefing: nome, ruolo, dialogo e sprite di conversazione.
4. Le sei tappe separate e nell'ordine stabilito: **0 Briefing, 1 Lezione, 2 Verifica (20 esercizi progressivi, 18/20), 3 Laboratorio guidato (output reale e prosecuzione manuale), 4 Scrittura autonoma su un problema reale, 5 Mini-Boss**. Briefing e lezione condividono l'ingresso. Il giocatore può tornare a consultare le attività completate.
5. Un Mini-Boss visibile, diverso dall'NPC del briefing, coerente con ambientazione e argomento. La sfida finale è nuova rispetto al laboratorio, integra gli obiettivi dell'argomento, è verificabile oggettivamente con casi di prova e si sblocca soltanto dopo le verifiche e la prova autonoma. Il Boss finale di livello resta distinto dal Mini-Boss della singola missione.
6. Progressi, XP e varianti di riavvio separati per argomento e protagonista; il test d'ingresso non assegna XP né sblocca argomenti.

Il catalogo `src/learning/missionContract.ts` richiede per ciascun argomento attivo il titolo narrativo, il problema, il mondo, gli asset e le pose dei due interlocutori, l'obiettivo, il laboratorio, la prova autonoma e la sfida finale. La validazione automatica controlla che non manchino questi dati e che il mondo disponga di cinque reparti distinti; il renderer legge i fondali e gli sprite dal catalogo. Il contenuto didattico, la verifica pratica e il salvataggio vanno implementati e testati per ogni nuova missione. Variabili e Condizioni mantengono le due missioni già giocabili nel supermercato, con problemi diversi ma la stessa Lucia e il Direttore, coerenti con il contesto; gli altri mondi restano in anteprima finché non hanno missioni complete. Non è obbligatorio inventare un mondo per ogni argomento se la stessa ambientazione resta narrativamente appropriata.

### Diagnostica animata e revisione Impiegato — 19/12/2026

Nel test facoltativo “Valuta il tuo livello” è presente il protagonista selezionato. Ogni risposta mostra subito la spiegazione e avvia una delle cinque reazioni di vittoria o delle cinque di sconfitta in rotazione separata; si usano gli stessi atlanti e tempi delle missioni, senza istanziare il motore 3D/2D del gioco. Le reazioni tornano alla posa di riposo e si interrompono se si cambia domanda o schermata; il movimento ridotto mostra solo la posa finale. Soglie, punteggi e salvataggio diagnostico invariati. Questa decisione sostituisce il precedente vincolo che escludeva le reazioni dal test di livello.

L'Impiegato ora ha la sommità della testa calva e pochi capelli castani intorno ai lati e dietro, con occhiali spessi, camicia bianca a maniche corte e cravatta. Ritratto, 16 pose principali e 40 fotogrammi delle dieci reazioni (5×4 vittoria e 5×4 perdita) sono aggiornati. Si conservano griglia, allineamento e azioni degli atlanti.



### Regolazione della leggibilità delle reazioni — 19/12/2026

Il test reale su smartphone ha mostrato che la versione da circa 0,3–0,5 secondi era troppo rapida per riconoscere le azioni. La nuova cadenza condivisa tra missioni e diagnostica è di 0,88–1,19 secondi per reazione, con ogni posa disegnata visibile per almeno 130 ms e l'azione centrale evidenziata più a lungo. Il movimento tra pose continua alla frequenza di rendering, con tempo monotono, per evitare il rallentamento artificiale sui dispositivi meno veloci. Restano invariati sprite, coreografie, avanzamento manuale, rotazione delle reazioni e preferenza di movimento ridotto. La nuova taratura costituisce il compromesso tra leggibilità e rapidità e dovrà essere confermata sullo smartphone del committente.

### Coreografie estese — 19/12/2026

Approvato il confronto GIF: la reazione del Nerd con la cola passa da 1,02 a 1,87 secondi e quella dell'Impiegato da 0,895 a 1,785 secondi. La velocità delle singole pose resta invariata (130–310 ms); si ripete la parte centrale dell'azione invece di rallentare le immagini o prolungare la posa finale. Tutte le 40 reazioni (5 vittorie e 5 sconfitte per ciascuno dei quattro protagonisti) durano ora 1,74–1,97 secondi. Le acrobazie ripetono un ciclo completo di decollo e atterraggio. Il tempo monotono, la rotazione, le immagini originali, gli ancoraggi, il movimento ridotto e la condivisione tra missioni e diagnostica restano in vigore. Nessun avvio automatico della domanda successiva; la spiegazione resta immediata. Verifica visiva sullo smartphone del committente dopo il rilascio.

### Progressione RPG, conclusione del supermercato e accesso alla fabbrica — 20/12/2026

Il primo traguardo giocabile del percorso Python è il supermercato con due missioni complete (Variabili e Condizioni), seguite da un Boss di livello separato **Cassa Centrale**, che verifica con otto esecuzioni reali l'uso congiunto di variabili, aritmetica, condizioni e operatori logici. Non equivale alla certificazione dell'intero syllabus Python iniziale in bozza: cicli, funzioni e gli altri argomenti devono essere completati nel percorso successivo. Si anticipa il cambio di ambientazione per dare un traguardo percepibile senza esaminare concetti non ancora insegnati.

- Ogni mini-Boss completato mostra una schermata di vittoria con protagonista animato, oggetto-conoscenza e XP (100 complessivi per missione); il menu espone livello, XP aggregati e inventario. I premi derivano dai salvataggi per protagonista e non si duplicano con rilettura o refresh.
- La Cassa Centrale si sblocca soltanto dopo entrambi i mini-Boss. La vittoria aggiunge 150 XP una sola volta, sblocca il secondo livello e assegna medaglia e distintivo grafico, visibile sul ritratto e nella scena; titolo iniziale di rango Tecnico di cassa. Questa è la prima evoluzione estetica tramite accessorio, non un nuovo set di atlanti completi. Progressi precedenti riconosciuti senza reset. Il riavvio esplicito di un argomento rimuove solo le ricompense e gli XP di quell'argomento; le altre missioni e la vittoria del Boss restano salvate, ma i prerequisiti devono essere ripristinati per accedervi.
- Livello 2: Fabbrica di occhi di vetro, missione Cicli (for, range, accumulatore, modulo e filtro if). Cinque reparti grafici già approvati, sei step separati, verifica 20 esercizi con soglia 18/20, laboratorio con output reale, prova autonoma su quattro lotti, mini-Boss su sei lotti, sblocco vincolato alla vittoria della Cassa Centrale. Per questo primo rilascio Lucia ricompare come addetta all'ispezione e il direttore è riutilizzato come ispettore dei lotti: gli sprite dedicati del nuovo mondo e gli atlanti evoluti restano da realizzare. La Cassa Centrale è rappresentata da un terminale pixel-style distinto dagli NPC.
- Le soglie, le animazioni approvate e i salvataggi delle due missioni del supermercato rimangono invariati. Inventario e camera del Boss sono ottimizzati anche per schermi piccoli. Gli altri ambienti restano anteprime fino alla propria missione completa.


### Feedback didattico condiviso (approvato il 20/12/2026)
Nelle verifiche e nel test di ingresso la selezione della risposta mostra immediatamente l'esito e attiva la reazione del protagonista. La domanda e il codice restano visibili; esito verde/rosso con testo e icona, risposta selezionata distinta da quella corretta, spiegazione in un riquadro ciano ad alto contrasto con testo normale leggibile ed eventuale esempio Python verificabile. Nessun esempio automatico inventato. Il passaggio alla domanda successiva resta esplicito, con un pulsante grande. PC: scena/personaggio a sinistra e attività a destra, con spazio sufficiente per il testo; smartphone: disposizione verticale e pulsanti accessibili al tocco. Non modificare soglie, XP, progressi salvati o regole di avanzamento per introdurre questa interfaccia. Applicare lo stesso componente alle future verifiche.


### Schermata di gioco compatta (20/12/2026)
Rimuovere l'elenco orizzontale degli step, il titolo ripetuto e gli indicatori di calcolo finché non esiste un risultato utile. La testata unica conserva ambiente, argomento, step attuale, XP e navigazione. In modalità missione e test di ingresso scena/personaggio sempre visibili: su PC due colonne, su telefono scena sopra e attività sotto, che è l'unica area a scorrere in caso di contenuti lunghi. La domanda ha un riquadro a contrasto giallo/ambra, risposte brevi in griglia solo quando c'è spazio sufficiente, feedback compatto mantenendo spiegazione leggibile e esempio. Il ripasso resta accessibile durante la verifica da un menu compatto; ritorno alla scena precedente e al menu sempre disponibili quando non si sta eseguendo una transizione o il codice. Nessun cambiamento a punteggi, salvataggi, prove e progressione.

Il riepilogo XP/oggetto ripetuto a fondo scheda è stato rimosso; il menu conserva inventario e la testata conserva gli XP totali. La domanda della verifica rimane ancorata in alto nella sola area didattica su smartphone quando il feedback richiede scorrimento.


### Regola didattica: chiarezza e leggibilità (20/12/2026)
Le lezioni e i ripassi devono organizzare i concetti in blocchi brevi, con elenchi puntati o numerati, termini tecnici evidenziati e codice separato dal testo. I tipi str, int, float e bool devono avere nome, significato ed esempio chiaramente distinguibili. Evitare il punto e virgola nella prosa didattica. Nelle verifiche, suddividere le spiegazioni con più passaggi in punti espliciti e mostrare le istruzioni di codice su righe separate, senza cambiare risposte o soglie. Ogni laboratorio guidato, prova autonoma, mini-Boss e Boss finale deve indicare obiettivo, dati disponibili, azioni richieste, formato di output e criteri di verifica, con esempi o istruzioni pertinenti. Non fornire il codice completo nelle prove autonome. Gli errori di validazione del codice devono indicare in elenchi i controlli da fare, preservando eventuali messaggi originali del runtime. Applicare questo schema anche agli argomenti e ai corsi futuri, mantenendo scena fissa, layout responsive e salvataggi.

### Cambio ambiente, conferme e ricompense (20/12/2026)
Ogni argomento Python giocabile usa un'ambientazione distinta, con cinque reparti connessi e sei step. Variabili: Supermercato impazzito. Condizioni: Magazzino di manichini difettosi (riordino dei ricambi, sconti nelle spedizioni), con briefing e intestazioni coerenti. Cicli: Fabbrica di occhi di vetro. Il Boss finale del primo livello diventa il Terminale Centrale del magazzino, mantenendo le prove e i prerequisiti precedenti. Gli sprite del responsabile e del capo sono temporaneamente riutilizzati dagli asset approvati. Nessun azzeramento dei progressi già salvati e nessuna modifica alle chiavi di salvataggio, alle soglie o agli XP. 
Alla conferma di una lezione o del codice guidato il protagonista esegue un gesto positivo con un segnale verde ✓ OK. Il laboratorio mostra prima l'output, poi il giocatore può confermare di aver imparato e partire verso la scena successiva. Le prove pratiche attivano reazioni di successo/errore, con output portato in vista senza spostare l'ambientazione. Il mini-Boss mostra subito una ricompensa simbolica specifica dell'argomento, XP complessivi e pulsante per accedere all'ambiente successivo. Lo stesso oggetto compare nell'inventario senza duplicarsi.
Il runtime Python usa un namespace nuovo per ogni esecuzione per evitare che le variabili del laboratorio contaminino le prove successive. Il collaudo del percorso completo deve partire senza progressi precostituiti e attraversare tutte le sei scene, eseguire realmente Python e verificare la ricompensa, il cambio di mondo e il salvataggio.

## Percorso Python completo — aggiornamento 20/12/2026

Il percorso base/intermedio e il progetto integrato hanno 15 missioni obbligatorie: Variabili (Supermercato), Condizioni (Centro Estetico X Manichini), Boss del Terminale Centrale, Cicli for (Vivaio Piante Finte), Input e tipi (Ufficio), Aritmetica (Banca), while (Allevamento Di Lumache E Lombrichi), Stringhe (Acconciatore Di Parrucche E Toupet), Liste (Deposito Bagagli Di Una Stazione Ferroviaria), Collezioni (Centro Raccolta Rifiuti Con Oggetti Impossibili), Funzioni (Fabbrica Buchi Di Ciambelle), Eccezioni (Officina Giostre Luna Park), File (Magazzino Di Magazzini), Moduli (Serra Piante Carnivore), Oggetti (Mercatino Auto Scassate), Progetto finale (Centro Di Collaudo Di Materassi E Divani). Il boss intermedio resta un passaggio separato, non un sedicesimo argomento.

Ogni missione mantiene i sei step, cinque fondali statici distinti (briefing e lezione condividono l'ingresso), 20 domande con soglia 18/20, laboratorio con esecuzione reale, scrittura autonoma, mini-boss, ricompensa e XP. Nei nuovi moduli la banca contiene 12 concetti e 12 tracce di codice parametrizzate: run e tentativo determinano la selezione, i valori e l'ordine delle opzioni. Riprendendo la missione si conserva il set. I quiz sono controllati e finiti, quindi non garantiscono unicità eterna. Le prove pratiche cambiano dati e casi a ogni riavvio. Tutti i casi di verifica pratica devono passare. Il catalogo ufficiale resta di 37 mondi, di cui 15 destinati al corso Python. Gli altri 22 rimangono pianificati. Le scene legacy restano archiviate ma non utilizzate. Le nuove figure narrative hanno nomi/problemi distinti, ma riutilizzano temporaneamente le due animazioni NPC esistenti. La mappa è navigabile e mostra missioni disponibili, completate e bloccate. I salvataggi preesistenti di Variabili, Condizioni, Cicli e boss intermedio restano compatibili. Il corso non pretende di coprire tutte le librerie specialistiche di Python.

## Consolidamento e chiusura del corso Python — 21/12/2026

- Tutti i 15 argomenti hanno una coppia distinta di NPC animati. Conservati Lucia e il direttore originali del supermercato. Per gli altri 14 argomenti, 28 figure personalizzate con quattro pose ciascuna e sprite atlas WebP 1280×320. I personaggi secondari parlano e i mini-boss alternano pose di sfida, poi mostrano la sconfitta. Fondo statico e protagonisti separati.
- Evoluzioni visibili per ognuno dei quattro protagonisti: Principiante (base), Apprendista (Boss intermedio o 3 missioni), Specialista (7), Professionista (12), Maestro del codice (esame finale superato). Ogni evoluzione nuova ha abito, ritratto e quattro pose per fermo/cammino. Le 40 reazioni iconiche approvate restano utilizzabili e mantengono le pose e la durata originali; durante le reazioni speciali è visibile l'abbigliamento classico con indicazione del rango. Il cambio di stadio è visibile dal successivo ingresso in scena. Rispetto alla cadenza già approvata, cammino a 11 fotogrammi/s, movimento continuo leggermente più morbido; nessun aumento della velocità delle reazioni.
- Banca v2: 120 nuovi quesiti autoriali (8 per argomento, due per fascia). Ogni verifica seleziona 5 quesiti per ciascuna fascia su pool misti, con seed per missione e tentativo conservato nel salvataggio di ciascun protagonista. I vecchi quiz in corso sono leggibili con la banca v1 e passano a v2 al tentativo successivo; nessuna garanzia di domande infinite. Correzioni con spiegazioni e codice verificabile.
- Esame finale separato dal progetto: si sblocca soltanto dopo tutte le 15 missioni e il Boss intermedio. 30 domande cumulative, due per argomento, 27/30 (90%) per superare la teoria. Correzioni mostrate dopo la consegna. Prova di codice integrata: CSV, conversioni, eccezioni, classi, funzioni, cicli, dizionari, subtotali, parità, casi limite; 10/10 casi richiesti. Riprova con varianti se non superato. Attestato interno CODEQUEST (non accreditato), +250 XP, Sigillo del Maestro Python, forma finale. Massimo 1900 XP per Python. I salvataggi e i premi restano separati per protagonista.
- Collaudo integrale in CI: browser desktop e mobile da storage vuoto, 15 missioni con codice effettivo, boss intermedio, fallimento e ripetizione dell'esame, verifica pratica, certificato, premio e persistenza. Le simulazioni integrali riducono le animazioni tramite prefers-reduced-motion per velocizzare, mentre i test responsive ordinari usano le animazioni normali.

- Raccordo didattico finale: lezioni su passo di range, f-string .2f, operazioni di lista, unione/intersezione, CSV con DictReader, StringIO, conteggi filtrati e criterio alfabetico in caso di parità. La medaglia del progetto segnala l'esame sbloccato, non l'intero corso completato.

## Avvio arcade e ripresa — 22/12/2026
- Logo LUCIDEAS solo all'avvio, poi menu CODEQUEST: Continua, Nuova missione, Esplora il mondo, I tuoi traguardi, Impostazioni.
- Continua ripristina l'ultima attività effettivamente aperta (personaggio, missione/scena e bozza, Boss intermedio, esame, test di livello). Il nuovo checkpoint non sostituisce le chiavi dei progressi; per salvataggi precedenti si ricostruisce la prima missione incompleta disponibile del personaggio selezionato. Nessuna cancellazione in Nuova missione; selezione del protagonista poi dei corsi disponibili, gli altri in arrivo. La sola esplorazione non cambia l'ultima attività.
- Traguardi consultabili per tutti i protagonisti, mappa accessibile dal menu, preferenza per animazioni ridotte e gestione dei reset espliciti per missione. I salvataggi sono locali al dispositivo/browser. Nessun controllo audio fittizio (audio non ancora implementato).


## Standard didattico e grafico trasversale — 30/12/2026

**Decisione vincolante:** il corso SQL, dopo le correzioni e i test dell'utente, è il modello funzionale e di esperienza utente per tutti i corsi (Python compreso, nonché Excel, Power BI, Statistica, Analisi dati, IA e futuri). Non significa copiare le query o le tabelle SQL negli altri corsi: si riutilizzano componenti, modalità di apprendimento e comportamento, adattando contenuti e visualizzazioni alla materia. Questo aggiornamento prevale sulle precedenti indicazioni incompatibili; non modifica retroattivamente i progressi. Un corso non è conforme solo perché queste regole sono documentate: deve anche superare il collaudo.

### Lezione e ripasso interattivi
- Durante la lezione, in alto solo l'ambientazione con il protagonista; sotto tutta la spiegazione, a larghezza disponibile. Niente intestazioni di missione, menu, XP o pulsanti di riavvio a interrompere la lezione. Conservare una navigazione accessibile senza invadere il flusso didattico.
- Spiegazioni in italiano chiare, graduali, complete, con esempi intuitivi legati alla storia e alla vita reale. Esplicitare cosa si vuole ottenere, i dati di partenza, il significato di ogni istruzione, cosa cambia a ogni passaggio e il risultato finale. Non limitarsi a una definizione frettolosa o a una tabella statica.
- Un esempio alla volta, ordinato in passaggi logici; evidenziare contemporaneamente istruzione attiva e cambiamento dei dati, con animazioni illustrative. SQL: colonne, filtri, ordinamenti e righe; Python: variabili, tipi, condizioni, iterazioni e output; Excel/statistica/Power BI/altre materie: celle, formule, calcoli, trasformazioni o visualizzazioni pertinenti.
- Codice leggibile su più righe (SQL per clausole, Python con indentazione corretta), sintassi, variabili e valori evidenziati. Su smartphone nessuna perdita del significato causata da testo tagliato o da una query su una sola riga; preservare indentazione e offrire inserimento TAB o spazi dall'interfaccia quando serve.
- Controlli manuali Indietro/Avanti e riproduzione animata con pausa e ripartenza; tempi compatibili con la lettura, progressi di esempio e passaggio visibili, indice degli esempi discreto e richiudibile. Procedere in ordine, con possibilità di rivedere i passaggi. Conservare il punto raggiunto al rientro, se applicabile. Il completamento della lezione deve seguire l'ultimo esempio, non interrompere a metà.
- Il ripasso aperto durante la verifica deve occupare l'intera larghezza della scheda, anche quando si espande su smartphone; mai in una colonna stretta a fianco di altri controlli. Riutilizzare la spiegazione animata della lezione senza perdere la domanda, il feedback o i progressi. I pulsanti finali «Prossimo esercizio» e «Ripassa la lezione» sono affiancati, coerenti e utilizzabili al tocco.

### Verifiche, laboratori e prove
- Verifica ordinaria: 20 esercizi, almeno 18 corretti per superarla. Distribuire tipologie diverse nell'intera verifica: comprensione, lettura e previsione del risultato, individuazione di errori, scelta motivata, applicazione pratica e ricomposizione. Non generare blocchi di domande identiche cambiando solo numeri, nomi o ordine delle opzioni. Distrattori sensati, banca con varianti e set stabile durante il tentativo; variare il set al riavvio.
- Inserire quattro esercizi di ricomposizione distribuiti nella verifica (riferimento: posizioni 5, 10, 15, 20): frammenti di query, script, formule o procedimenti in disordine da riordinare. Per materie non di programmazione usare sequenze di operazioni o ragionamenti equivalenti. Le alternative devono valutare davvero l'apprendimento e ammettere soluzioni equivalenti quando previste. Non sostituire la scrittura autonoma con la sola ricomposizione.
- Domande con consegna esplicita, variabili/valori distinguibili, dati e condizioni eventualmente su più righe; niente abbreviazioni ambigue. Feedback immediato per ogni risposta con motivazione ed esempio utile, sia in caso di successo sia di errore. Ripasso ed esercizio successivo non devono azzerare il tentativo.
- Laboratorio guidato progressivo, poi prova pratica autonoma: distinguere dati forniti, obiettivo, azioni, output atteso e vincoli. Validazione reale per i linguaggi eseguibili; per le altre materie un controllo oggettivo pertinente. Mai fornire la soluzione completa nella scrittura autonoma prima della verifica. Il pulsante di esecuzione/verifica deve riattivarsi dopo qualsiasi errore o timeout, senza ricaricare la pagina; consentire di correggere e riprovare. Feedback diagnostico comprensibile e casi limite.
- «RICOMINCIA MISSIONE» e «ALLENATI» uniformi per tutti i corsi. L'allenamento non deve sovrascrivere progressi, premi o checkpoint ufficiali; i riavvii devono essere espliciti e non duplicare premi già assegnati.

### Continuità di gioco e interfaccia
- Cambio delle schermate di missione con camminata animata del protagonista, anche quando due fasi condividono il fondale; niente teletrasporto o camminata mancante. Durante la spiegazione il personaggio non distrae dal testo.
- Briefing, mini-boss e boss con fumetto nell'ambientazione, movimenti mentre parlano, personaggi orientati l'uno verso l'altro, nomi coerenti con il personaggio; nessuna etichetta ridondante sotto il protagonista. Il fallimento di un test attiva l'animazione di disperazione già configurata; vittorie e evoluzioni usano le animazioni dedicate, compresa la trasformazione visibile.
- Il percorso mostra il protagonista, i traguardi e il punto attuale, con l'ambientazione pertinente; non l'elenco fisso di tutte le missioni. Tocco sul personaggio per scelta e accesso alla scheda grande, con evoluzione, XP, corsi e oggetti distinti graficamente e raggruppati per corso. Un protagonista può seguire più corsi, con progressi specifici e carriera globale. Lord Python evolve nelle sfide di punteggio da scienziato pazzo verso cyber-imperatore; distinguere queste sfide e i mini-boss dal boss finale, riservato alla fine del corso.
- Realizzare e manutenere comportamenti trasversali tramite componenti e modelli comuni, non duplicando correzioni divergenti per materia. Per ogni corso verificare flusso completo, chiarezza e correttezza degli esempi, varietà dei 20 esercizi, ricomposizione, ripasso a piena larghezza e pulsanti affiancati su mobile, animazioni, test ripetibili, salvataggi e assenza di regressioni. Collaudare almeno smartphone, tablet e desktop; includere il ritorno dal ripasso e il recupero da errori.

## Sincronizzazione multi-dispositivo — requisito e progettazione 30/12/2026

Stato attuale verificato: l'applicazione Web usa localStorage per progressi di Python e SQL, checkpoint e bozze; i salvataggi dei browser non si sincronizzano. La consultazione da PC e smartphone può quindi partire da stati differenti. Il salvataggio cloud è un nuovo requisito da implementare, non una funzionalità già disponibile.

- Obiettivo: un account facoltativo consente di riprendere da qualsiasi dispositivo con dati coerenti; la modalità ospite continua a funzionare con il salvataggio locale. Accesso Web/PWA e futura app Android con lo stesso modello di progressi e identità.
- Sincronizzare personaggi e corsi, progressi, XP e ricompense senza duplicati, inventario, evoluzioni, missione/fase, tentativi e versione della banca domande, passaggio della lezione, bozze salvate, boss, attestati e impostazioni pertinenti. L’allenamento temporaneo resta separato. Non estendere implicitamente l'accesso a email o altri dati personali.
- Conservare identificatori stabili e schema versionato; introdurre un livello comune di accesso ai salvataggi che separi applicazione, storage locale e remoto. Backend sostituibile, esportazione/importazione, nessun servizio a pagamento obbligatorio. Un'opzione da valutare è autenticazione Google e archivio cloud protetto per utente; provider e configurazione da definire prima di attivare il servizio.
- Al primo accesso migrare il salvataggio ospite con conferma e conservazione di una copia di sicurezza. Se cloud, PC e smartphone hanno già progressi differenti, rilevare il conflitto, mostrare un riepilogo, unire solo completamenti e ricompense identificabili senza duplicazione, chiedere quale tentativo o checkpoint conservare quando incompatibili. Mai sommare XP dei dispositivi alla cieca né sovrascrivere dati preziosi in silenzio.
- Usare revisioni e controlli di concorrenza per impedire che un dispositivo con dati vecchi sovrascriva progressi recenti. Mostrare lo stato effettivo (salvato localmente, sincronizzazione in corso, sincronizzato, conflitto o errore). In caso di connessione interrotta conservare localmente gli avanzamenti e riconciliare alla riconnessione; non implica la disponibilità offline dell'intero gioco.
- Proteggere i dati con autenticazione e autorizzazioni per account/profilo applicate lato servizio; nessuna chiave amministrativa nel frontend o nel repository. Rispettare i requisiti privacy e sicurezza della sezione 18 (esportazione/cancellazione, minimizzazione, sessioni e 2FA). Prevedere ambiente di test, backup, recupero e disconnessione senza esposizione dei dati a utenti successivi del dispositivo.
- Accettazione: accesso allo stesso account da PC e telefono, ripresa esatta di lezione e verifica, esercizio completato e ricompense aggiornate sull'altro dispositivo; test di migrazione con due salvataggi differenti, conflitti, due sessioni simultanee, connessione interrotta, accesso non autorizzato, cambio account, cancellazione e regressione della modalità ospite. Pubblicazione solo dopo esito positivo. La scelta del servizio e la sua effettiva attivazione richiedono un progetto cloud configurato e autorizzato.


## Checklist pre-rilascio pubblico e infrastruttura — 31/12/2026

- [x] Progetto Google Firebase CODE QUEST (`code-quest-f54ba`), piano Spark senza fatturazione, Web App registrata, Firestore Standard nella regione `europe-west8` (Milano). Analytics, Gemini e backup pianificati a pagamento non attivati.
- [x] Provider Google abilitato; dominio `p-3g0.github.io` autorizzato. Regole Firestore pubblicate: lettura e scrittura soltanto del documento personale dell'utente autenticato, accesso anonimo e liste vietati, controllo delle revisioni. Tre simulazioni di lettura concluse come previsto (anonimo negato, altro UID negato, proprietario consentito). Nessuna migrazione di salvataggi reali ancora effettuata.
- [ ] Integrare e collaudare il flusso di autenticazione e sincronizzazione dell'applicazione Web, preservando la modalità ospite, i salvataggi locali e i criteri di accettazione della sezione precedente. Collaudo reale PC e smartphone e test di scrittura/revisione prima della pubblicazione.
- [ ] **Prima di qualsiasi rilascio pubblico:** creare un indirizzo email dedicato al progetto CODE QUEST/LUCIDEAS, oppure un indirizzo/gruppo di assistenza equivalente gestito dal proprietario; sostituire l'email personale temporanea nelle impostazioni Firebase Authentication, nell'informativa e nei riferimenti pubblici, e verificare la ricezione delle richieste. Non cambiare account proprietario del progetto solo per questo scopo.
- [ ] **Pubblicazione su itch.io:** dopo il collaudo e la stabilizzazione dei corsi, predisporre una pagina ufficiale CODE QUEST con materiale promozionale originale, descrizione, istruzioni, screenshot e build Web compatibile. Verificare che l'autenticazione Google e i salvataggi funzionino anche nel contesto di esecuzione itch.io (domini, popup/iframe e sessioni); se necessario usare il collegamento al sito ufficiale. Nessuna pubblicazione o attivazione di servizi a pagamento senza decisione esplicita sul rilascio. GitHub Pages resta il canale di sviluppo e collaudo; Firebase resta il backend dei salvataggi.
- Vincolo costi: mantenere Spark, non attivare Blaze, fatturazione o servizi a pagamento senza nuova autorizzazione esplicita. In caso di raggiungimento delle quote, conservare il progresso locale e mostrare un messaggio chiaro.

### Verifica sicurezza chiave Web Firebase — blocco prima del rilascio (31/12/2026)

- GitHub Secret Scanning ha segnalato la chiave Web Firebase (commit `386da92b`). Non è una chiave amministrativa; le chiavi client Firebase sono pubbliche per progettazione, ma solo se limitate alle API Firebase pertinenti e protette da regole, autenticazione e controlli antiabuso. Fonte: https://firebase.google.com/docs/projects/api-keys e https://firebase.google.com/support/faq.
- [x] Confermate le regole Firestore già pubblicate e il piano Spark. Playground: creazione anonima rifiutata, creazione incompleta autenticata del proprietario rifiutata, cancellazione simulata del proprietario consentita, cancellazione simulata da altro UID rifiutata. Database verificato vuoto; simulazioni senza scritture reali. Questi controlli non dimostrano l'assenza di abuso di altre API.
- [ ] Aprire Google Cloud > API e servizi > Credenziali nel progetto dedicato; identificare la chiave Web senza riprodurne il valore. Verificare che abbia restrizioni API esplicite e solo servizi necessari a Firebase, escluse Gemini/Generative Language API e API estranee; valutare restrizioni per origine web compatibili con login e futura distribuzione. Console Google Cloud attualmente non accessibile dal browser usato (403 precedentemente riscontrato).
- [ ] Controllare metriche e quote per eventuale abuso, valutare App Check e testarlo in modalità monitoraggio prima di qualsiasi enforcement. Se la chiave risulta non limitata o abusata, restringerla e pianificare rotazione in ambiente di test, senza invalidare altri client inconsapevolmente. Nessuna rotazione, revoca o chiusura dell'avviso effettuata finora. Risolvere l'avviso GitHub solo dopo verifica documentata. Non pubblicare cloud sync prima della verifica, CI e collaudo reale.

- Configurazione indicata dal proprietario (31/12/2026, screenshot): restrizioni siti web selezionate, due origini impostate (`https://p-3g0.github.io/*` e `https://code-quest-f54ba.firebaseapp.com/*`; prima stringa da ricontrollare completa), sei API selezionate: Cloud Datastore, Cloud Firestore, Cloud Logging, Firebase Management, Identity Toolkit, Token Service. Nessuna API AI/SQL/Storage autorizzata nella selezione mostrata. Verificare che il salvataggio sia effettivo e collaudare l'autenticazione reale (incluso rinnovo sessione) con la chiave ristretta. CI n. 470: tutti e quattro i job superati dopo correzione del selettore del test SQL. Non ancora effettuato il rilascio del cloud sync né chiuso l'avviso GitHub.

### Collaudo cloud e integrazione nel canale di preview (31/12/2026)

- [x] Pagina temporanea `/CODE-QUEST/cloud-check/` pubblicata per test isolato del client reale. Screenshot del proprietario: login Google, lettura, creazione, aggiornamento al passaggio/revisione 2, conferma di completamento del collaudo PC/smartphone. Dato fittizio rimosso; database vuoto verificato nella console Firebase. Nessun progresso del gioco migrato durante la prova.
- [x] CI n. 470: tutti i job (web, responsive SQL, Python completo mobile e desktop) superati. Il codice applicativo della PR #6 è identico a quello già collaudato; le successive modifiche aggiungono soltanto documentazione e la pagina diagnostica separata. CI n. 473 web, responsive e mobile passati; desktop in esecuzione al momento dell'integrazione.
- [x] PR #6 integrata nel ramo `reboot/clean-foundation` (merge `8f9d4cb0`); workflow Pages non include più la pagina temporanea. Pubblicazione preview in corso, da verificare dopo deploy. L'account e l'upload restano facoltativi; il primo trasferimento del salvataggio ospite richiede conferma esplicita e backup.
- [ ] Collaudo ed eventuale correzione della migrazione reale PC/smartphone: esportare la copia locale e confrontare ogni conflitto, senza sommare XP. Controllare ripresa esatta e stato Sincronizzato, rinnovo sessione, offline e cambio account. Nessuna pubblicazione itch.io prima della stabilizzazione, App Check, gestione completa dati/privacy e indirizzo email dedicato.
- [ ] Avviso GitHub Secret Scanning: la chiave Web Firebase ristretta e funzionante non è stata revocata. La sezione Security degli avvisi non è accessibile senza login GitHub; l'avviso resta aperto. Chiudere con motivazione documentata appropriata per identificatore Web pubblico e restrizioni verificate, non dichiarare revoca. Verificare metriche e valutare App Check prima della pubblicazione pubblica.


### Backup e collaudo dei progressi reali (31/12/2026)

- [x] Anteprima GitHub Pages n. 240 pubblicata e menu Salvataggi cloud verificato. Il proprietario mostra il profilo sincronizzato sullo smartphone, con ripresa Impiegato / SQL / ORDER BY, DISTINCT e LIMIT / Verifica. Il proprietario ha poi confermato il 31/12/2026 la sincronizzazione dei progressi reali sul PC: collaudo incrociato superato. Restano da verificare separatamente offline, cambio account e rinnovo sessione.
- Implementazione in ramo separato `feature/backup-restore`: importazione JSON schema 1 (compatibile con l'export già disponibile), anteprima, conferma esplicita, controllo del profilo e del salvataggio prima della modifica, journal di recupero, copia pre-ripristino isolata per ospite/account e funzione di recupero della versione precedente. Ripristino esatto sul dispositivo; per un account il normale motore di sincronizzazione a revisioni confronta eventuali cambiamenti remoti e può propagare il backup anche automaticamente. Nessuna somma XP. Il file è un backup di gioco, non un export completo di dati personali; non dimostra l'identità del proprietario, usare solo copie proprie.
- Test locali: 29 test motore (7 nuovi), TypeScript dei moduli modificati passato. CI completa e collaudo interfaccia su mobile/PC richiesti prima dell'integrazione. La build live resta invariata fino all'esito della CI della prossima versione.
- Sicurezza: seguire la procedura in `docs/CLOUD_SYNC.md`. App Check non attivo, metriche ancora da verificare, alert GitHub aperto. Non attivare Blaze né enforcement prima del test in monitoraggio.

- Console Firebase controllata direttamente: piano Spark senza costi, App Check aperto nella scheda App, CODE QUEST Web non registrata; Fraud Defense (ex reCAPTCHA Enterprise) richiede una chiave sito creata nella console Google Cloud. Nessuna registrazione o enforcement eseguiti. La configurazione non deve modificare il collaudo in corso; procedere solo dopo la creazione della chiave e verifica dei termini/quote senza upgrade.

### Interfaccia salvataggi definitiva (31/12/2026)

- [x] Confermato dal proprietario il collaudo dei salvataggi reali PC/smartphone.
- Riconoscimento automatico della sessione Google già collegata al dispositivo, sincronizzazione all'avvio senza conferma se non esistono conflitti, upload automatico durante il gioco. Un solo clic su **Sincronizza ora** per account collegato senza conflitti; in caso di conflitto o prima importazione rimane la conferma esplicita. Le modifiche remote non vengono applicate durante una missione attiva; verificare stato prima di cambiare dispositivo. Mostrare l'ora dell'ultima conferma cloud effettiva nella sessione, senza indicare come salvati dati non confermati.
- Backup JSON, recupero e disconnessione raggruppati in Impostazioni avanzate, chiuse di default. Test unitari locali 29/29, TypeScript mirato passato. Test browser isolato con autenticazione e remoto simulati aggiunto alla CI; nessuna richiesta reale a Firebase durante il test. Attendere esito prima del merge. Il browser locale non dispone del binario Chromium, perciò il collaudo UI è affidato alla CI.


### Priorità visiva delle verifiche (31/12/2026)

- Su PC e smartphone la consegna, il codice, le risposte, il feedback e il comando Prossimo esercizio precedono gli avvisi accessori. L'avviso di disponibilità di nuove domande e il comando Ricomincia solo la verifica vanno in fondo all'attività, senza occupare spazio sopra la consegna. Applicare a tutti i corsi, mantenendo invariati il salvataggio, la banca della verifica in corso, XP, ricompense e funzioni di riavvio. I nuovi tentativi continuano a usare la banca più recente.


### Audit didattico trasversale (31/12/2026)

- Rapporto `docs/DIDACTIC_AUDIT.md`: campione ripetibile di 5.340 esercizi (31 missioni Python, 12 SQL e sei tentativi esame SQL). Non dichiarare qualità didattica completa per il solo esito della CI: restano ripetizioni, tipi di esercizi sbilanciati e revisione semantica. Obiettivi: zero duplicati esatti nella stessa verifica, ridurre la ripetizione tra tentativi con nuovi problemi e mantenere quattro ricomposizioni per 20 esercizi; lezioni a passaggi e feedback chiari. Le banche nuove devono essere versionate mantenendo riproducibili i tentativi già iniziati e senza perdita di XP, oggetti o salvataggi cloud.
- 29 esempi SQL confrontati con SQLite e 1.155 frammenti quiz Python verificati nel campione locale. Corretto ORDER BY esterno del caso PARTITION BY nel ramo di audit. Aggiunto controllo automatico strutturale e SQL in CI, con debito di 17 duplicati esplicito e limite da ridurre fino a zero. Correzione delle banche, lezioni Python interattive e verifica umana rimangono prioritarie prima di estendere l'accademia.


### Banca SQL v5 (31/12/2026)

- Ogni verifica delle 12 missioni: quattro concetti, quattro interpretazioni di risultati con dati espliciti, quattro completamenti, quattro correzioni di query e quattro ricomposizioni. Alternare le tipologie durante tutta la verifica; mantenere soglia 18/20, progressione, XP e premi. Nuove banche versionate; nessuna sovrascrittura dei tentativi v1–v4 già iniziati, passaggio alla nuova versione quando si ricomincia. Esame finale invariato.
- Obiettivo verificabile: massimo 8/20 ripetizioni medie tra tentativi consecutivi (campione di sei) e zero duplicati esatti interni SQL. Controllo effettivo delle nuove letture e delle soluzioni di clausola in SQLite; gate CI dedicato. Replicare il principio di varietà in Python e nei corsi futuri, rispettando le specifiche di ciascun linguaggio; Python resta da correggere, non è ancora equivalente a SQL.


### Banca Python v4 (31/12/2026)

- Estendere a tutte le 31 missioni Python la distribuzione verificabile adottata per SQL: 4 concetti, 4 letture, 4 completamenti, 4 correzioni, 4 ricomposizioni; cinque esercizi per ogni fascia, soglia 18/20. Consegna esplicita, punto da completare o correggere identificato, feedback con risultato atteso e motivazione. I 124 scenari mirati hanno due obiettivi distinti ciascuno, 248 soluzioni verificate con interprete Python.
- Zero duplicati esatti campionati in una stessa verifica; obiettivo CI massimo 8/20 ripetuti in media tra tentativi consecutivi. Non invalidare i salvataggi v1–v3: il versionamento vale per i nuovi tentativi. Esami, XP, premio e cloud invariati. Lezioni interattive Python e ulteriore revisione pedagogica restano da completare.


### Lezioni Python interattive (31/12/2026)

- Tutte le 31 missioni Python hanno animazione didattica per gli esempi: 84 esempi, 625 snapshot reali dell'interprete Python, codice evidenziato, variabili e tipo, output incrementale; dati e istruzioni in italiano, comandi Indietro/Riproduci-Pausa/Avanti affiancati e indice esempi. Non simulare a mano valori arbitrari: rigenerare e verificare gli snapshot quando cambiano gli esempi tramite `node scripts/generate-python-lesson-traces.mjs --check`. Nessun codice dell'utente eseguito dall'animazione; laboratorio separato.
- Schermata lezione: ambientazione sopra, spiegazione su unica colonna, navigazione generale sotto. Teoria di riferimento disponibile in un pannello espandibile; ripasso separato senza modifica di XP. Posizione manuale e fine/pausa riproduzione salvate nel draft già esistente, non inviare ogni singolo frame automatico. I vecchi salvataggi senza posizione partono dal primo esempio. CI verifica anche layout e navigazione su smartphone e PC. La verifica resta accessibile senza obbligo di scorrere tutte le animazioni.

- Feedback delle verifiche: indicare la tipologia dell'esercizio (concetto, lettura, completamento, correzione, ricomposizione). Dopo un completamento o correzione mostrare anche lo script/query completo corretto, senza anticiparlo prima della risposta; evitare di rivelare in anticipo il codice delle prove autonome.

### Standard Accademia — qualità didattica (01/01/2027, approvato)
- Priorità: consolidare Python e SQL prima di estendere altri corsi o produrre ambientazioni aggiuntive. Una competenza è acquisita quando il giocatore sa applicarla autonomamente in un problema nuovo, non soltanto riconoscere una risposta.
- Lezione ordinata: obiettivo concreto → cos'è e quando serve → esempi progressivi con animazione e comandi manuali → prova libera con modifica dei dati/codice e previsione del risultato → errori tipici e casi limite → riepilogo. La lezione rimane compatta, ambientazione sopra e spiegazione in una sola colonna; niente frammentazione in molte schermate.
- Profondità per complessità, non durata obbligatoria. Orientamento: 3–5 esempi base, 5–7 intermedi, 6–10 avanzati, 8–12 esperti, senza ripetizioni artificiali; 10–45 minuti indicativi esclusi verifica e prove. Distinguere riconoscimento, lettura, progettazione, debug, scrittura e trasferimento a contesti diversi.
- Laboratorio libero senza voto/XP, con dati dimostrativi, esecuzione reale, possibilità di correggere e riprovare, ripristino dell'esempio. Non mostrare la soluzione della prova autonoma. Il percorso regolare conserva i 20 quesiti (4 per tipo, soglia 18/20), laboratorio guidato, editor vuoto e mini-boss; il boss finale verifica il corso.
- Introdurre progressivamente ripassi mirati sugli errori, esercizi cumulativi, problemi integrati e manuale delle competenze consultabile. I contenuti e le regole devono essere verificati semanticamente, con runtime reale e collaudo umano con principianti; la CI non certifica l'efficacia dell'apprendimento.
- Primo incremento tecnico: 34 nuovi esempi Python aggiunti in coda agli esistenti (118 totali, 942 snapshot), senza cambiare gli indici dei progressi già salvati; laboratorio libero Python in 31 missioni e SQL in 12, con 12 nuovi scenari SQL, query reali su dati dimostrativi in memoria e sola lettura. Non attribuire XP o alterare salvataggi dal laboratorio libero. I comandi di terminale/ambienti virtuali, rete HTTP reale e altre attività dipendenti dalla piattaforma richiedono anche pratica esterna o simulazione esplicitata.
- Secondo incremento da realizzare: aumentare selettivamente esempi per coprire prerequisiti e casi limite degli argomenti avanzati, riesaminare tutti i feedback, ripassi cumulativi, manuale e progetti integrati. Non dichiarare la formazione completa senza validazione di utenti. Nessuna nuova ambientazione necessaria per il primo incremento.


### Ergonomia del terminale Python su smartphone (01/01/2027)
- Nelle prove guidate, autonome e mini-boss, collocare il riepilogo delle variabili dopo la consegna, vicino agli strumenti di scrittura, mantenendo nomi, provenienza e descrizioni leggibili. Su mobile ridurre gli spazi, non le informazioni.
- Navigazione Briefing / Ripassa / Metodo in una sola riga, con area tattile di almeno 44 px e nomi accessibili completi; conservare le etichette estese e l'ordine didattico su desktop. Verificare assenza di overflow e vicinanza delle variabili al terminale nella CI responsive.


### Modalità studio — sperimentazione Python/SQL (01/01/2027)
- Lezioni principali senza ambientazione a schermo; mantenere l'identità ludica tramite animazione del codice/dati, avanzamento a segmenti e checkpoint a due esercizi con feedback immediato. Briefing, verifiche e sfide mantengono le scene e le animazioni dei personaggi.
- Microlezioni sequenziali con indice richiudibile, navigazione manuale e riproduzione, ripetizione del singolo esempio e avanzamento esplicito. Checkpoint formativi facoltativi senza XP o impatto sulla verifica di 20 esercizi (18/20); non alterare progressi o schema del cloud. Ripasso rapido conserva la visualizzazione compatta. Testare prima su PC e smartphone; eventuale estensione agli altri corsi dopo il collaudo.

- I checkpoint usano dati e risultati effettivi delle dimostrazioni; integrare progressivamente domande di trasferimento con nuovi casi (prima serie Python inclusa). Nessun checkpoint può bloccare la verifica o attribuire XP.

- Modalità studio principale (revisione feedback smartphone, 01/01/2027): niente pulsante Briefing e niente indice delle microlezioni; mantenere progressione a segmenti, avanti/indietro, replay e checkpoint. L'indice rimane nel ripasso compatto, dove la selezione diretta di un esempio è utile. Applicare la regola a Python, SQL e futuri corsi.

### Studio — revisione didattica 01/01/2027
- Flusso a schermate distinte: concetto esplicito, animazione con stato del codice e risultato, mini-sfida separata (non semplice scroll), poi ripeti o prosegui. Nessun risultato del precedente esempio visibile durante la mini-sfida. Tornare alla spiegazione deve essere sempre possibile; nessun XP o penalità.
- Le spiegazioni essenziali precedono l'esempio; riepilogo completo Python in una schermata di consultazione, non un pannello annidato nella verifica. Per SQL mantenere teoria e obiettivo dell'esempio ben visibili.
- Usare casi nuovi, soprattutto Variabili, Condizioni, Cicli Python e microlezioni SQL: verificare applicazione, non lettura del valore davanti al giocatore. Per il resto dei moduli Python completare progressivamente il trasferimento con domande specifiche. Visualizzare l'esito True/False nei rami if/elif delle condizioni, ricavato dalla traccia reale.
- Non modificare la verifica di 20 esercizi, schema salvataggi, XP, ambientazioni narrative o ripasso. Se la pagina si ricarica durante una mini-sfida, si torna al passaggio di lezione già salvato; il tentativo formativo non modifica il progresso.
