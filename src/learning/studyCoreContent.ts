// Explicit transfer examples: fresh data, not a copy of the preceding demonstration.
import {studyQuestion,type StudyQuestion} from "./StudyCheckpoint";
type Prompt=[string,string,string,string,string,string?];
const core:Record<string,{theory:string[];q:[Prompt,Prompt]}>={
 "Una variabile conserva un valore": {
  "theory": [
   "Una variabile è un nome associato a un valore: come un’etichetta su una scatola. Puoi usare quel nome più volte senza riscrivere il valore.",
   "L’operatore = assegna il valore a destra al nome a sinistra. print(nome) legge il valore; print('nome') stampa il testo tra virgolette."
  ],
  "q": [
   [
    "Che cosa stampa il programma?",
    "7",
    "quantita",
    "Errore",
    "Senza virgolette, print legge il valore della variabile.",
    "quantita = 7\nprint(quantita)"
   ],
   [
    "Qual è un nome valido per una variabile?",
    "prezzo_unitario",
    "2prezzo",
    "prezzo unitario",
    "Il nome può contenere lettere, cifre e underscore, ma non può iniziare con una cifra né contenere spazi."
   ]
  ]
 },
 "Aggiornare la scorta": {
  "theory": [
   "Una variabile può cambiare durante il programma. La nuova assegnazione sostituisce il valore associato al nome.",
   "Python calcola prima l’espressione a destra di =. Solo dopo aggiorna la variabile a sinistra."
  ],
  "q": [
   [
    "Quale valore viene stampato?",
    "7",
    "12",
    "5",
    "La sottrazione usa il valore precedente: 12 - 5 = 7.",
    "scorta = 12\nscorta = scorta - 5\nprint(scorta)"
   ],
   [
    "Per aggiungere 3 pezzi a una scorta esistente, quale riga usi?",
    "scorta = scorta + 3",
    "scorta = 3",
    "scorta == scorta + 3",
    "La prima riga legge la scorta, somma 3 e salva il risultato."
   ]
  ]
 },
 "Copiare un numero": {
  "theory": [
   "Assegnare un numero da una variabile a un’altra conserva il valore di quel momento.",
   "Riassegnare il primo nome non aggiorna automaticamente l’altro. Attenzione: per oggetti mutabili, come le liste, il comportamento può essere diverso."
  ],
  "q": [
   [
    "Che cosa stampa?",
    "6",
    "9",
    "15",
    "b conserva il numero 6 che aveva a al momento dell’assegnazione.",
    "a = 6\nb = a\na = 9\nprint(b)"
   ],
   [
    "Quale valore ha a dopo queste istruzioni?",
    "9",
    "6",
    "Non definita",
    "L’ultima assegnazione cambia a, non b.",
    "a = 6\nb = a\na = 9"
   ]
  ]
 },
 "Numero o testo?": {
  "theory": [
   "Il tipo di un dato stabilisce quali operazioni puoi eseguire. int è un numero intero, float un numero decimale, str un testo, bool un valore vero o falso.",
   "Le virgolette trasformano anche una cifra in testo. + somma due numeri oppure unisce due stringhe; non mescolare i tipi senza convertire."
  ],
  "q": [
   [
    "Che cosa stampa?",
    "82",
    "10",
    "Errore",
    "Sono due stringhe: + le concatena.",
    "print('8' + '2')"
   ],
   [
    "Quale tipo ha il valore True?",
    "bool",
    "str",
    "int",
    "True è un valore booleano, non una stringa."
   ]
  ]
 },
 "Un totale riutilizzabile": {
  "theory": [
   "Quando assegni un calcolo a una variabile, Python conserva il risultato calcolato in quel momento, non una formula dinamica.",
   "Se cambia una delle variabili usate nel calcolo, devi rieseguire l'assegnazione per aggiornare il risultato."
  ],
  "q": [
   [
    "Che cosa stampa?",
    "10",
    "30",
    "6",
    "Il totale viene calcolato quando q vale 2; cambiarla dopo non ricalcola il totale.",
    "p = 5\nq = 2\ntotale = p * q\nq = 6\nprint(totale)"
   ],
   [
    "Come aggiorni il totale dopo la modifica di q?",
    "totale = p * q",
    "print(totale)",
    "q = totale",
    "Devi ricalcolare l’espressione e assegnarla di nuovo."
   ]
  ]
 },
 "Decisione con if ed else": {
  "theory": [
   "Una condizione è una domanda a cui Python risponde True (vero) o False (falso). Per confrontare due valori puoi usare >, <, >=, <=, == o !=.",
   "if esegue il proprio blocco solo quando la condizione è vera. else esegue il blocco alternativo quando è falsa. I due punti e il rientro di quattro spazi identificano le istruzioni di ogni ramo."
  ],
  "q": [
   [
    "Se il deposito ha una temperatura di 3 gradi, quale messaggio viene stampato?",
    "Temperatura OK",
    "Controlla il deposito",
    "Entrambi",
    "3 > 5 è False, quindi Python entra soltanto nel ramo else.",
    "temperatura = 3\nif temperatura > 5:\n    print('Controlla il deposito')\nelse:\n    print('Temperatura OK')"
   ],
   [
    "Con temperatura = 5, quale condizione è vera?",
    "temperatura >= 5",
    "temperatura > 5",
    "temperatura < 5",
    ">= comprende il valore esattamente uguale alla soglia; > e < lo escludono."
   ]
  ]
 },
 "Tre alternative": {
  "theory": [
   "Quando ci sono più alternative, elif aggiunge un controllo dopo if. Python controlla le condizioni nell’ordine scritto e sceglie il primo ramo vero.",
   "Se nessuna condizione è vera, esegue else, se presente. Metti prima le condizioni più specifiche o che identificano dati non validi."
  ],
  "q": [
   [
    "Quale risultato ottiene un voto di 4?",
    "Riprova",
    "Superato",
    "Non valido",
    "4 non è minore di 0 e non raggiunge 6: viene scelto else.",
    "voto = 4\nif voto < 0:\n    print('Non valido')\nelif voto >= 6:\n    print('Superato')\nelse:\n    print('Riprova')"
   ],
   [
    "Se due condizioni di una catena if/elif sono vere, quante ne esegue Python?",
    "Solo la prima vera",
    "Entrambe",
    "Solo l’ultima",
    "elif viene controllato solo se tutti i rami precedenti sono falsi."
   ]
  ]
 },
 "Soglia e tessera": {
  "theory": [
   "and permette di combinare due requisiti. Il risultato è True soltanto se entrambi sono veri.",
   ">= significa maggiore o uguale: una soglia di 5 include 5. Scrivi la regola in parole prima di tradurla nel codice."
  ],
  "q": [
   [
    "Il cliente ha la tessera e spende 4 euro. Ha diritto allo sconto?",
    "False",
    "True",
    "4",
    "Il cliente soddisfa il primo requisito, ma 4 >= 5 è falso: and restituisce False.",
    "tessera = True\ntotale = 4\nsconto = tessera and totale >= 5"
   ],
   [
    "Quale operatore richiede entrambi i requisiti?",
    "and",
    "or",
    "not",
    "and richiede entrambe le condizioni vere; or ne richiede almeno una."
   ]
  ]
 },
 "Tutti i casi di una soglia": {
  "theory": [
   "Una soglia stabilisce il punto in cui cambia una decisione. < e > escludono l’uguaglianza; <= e >= la includono.",
   "Prova sempre tre casi: uno sotto, uno esattamente uguale e uno sopra la soglia. Usa = per assegnare e == per confrontare."
  ],
  "q": [
   [
    "Con scorta 3 e soglia 4, che cosa stampa?",
    "RIORDINA",
    "OK",
    "Entrambi",
    "3 < 4 è vero, quindi il ramo if ordina il riordino.",
    "scorta = 3\nsoglia = 4\nif scorta < soglia:\n    print('RIORDINA')\nelse:\n    print('OK')"
   ],
   [
    "Per riordinare ANCHE quando scorta e soglia sono uguali, quale confronto usi?",
    "scorta <= soglia",
    "scorta < soglia",
    "scorta >= soglia",
    "<= include i valori inferiori e il caso esattamente uguale."
   ]
  ]
 },
 "AND e OR non sono equivalenti": {
  "theory": [
   "and significa «entrambi», or significa «almeno uno» (anche tutti e due). not inverte una condizione: not True diventa False.",
   "Quando combini più operatori, usa parentesi per rendere chiaro quale controllo vuoi valutare insieme."
  ],
  "q": [
   [
    "Qual è il risultato della regola?",
    "True",
    "False",
    "Errore",
    "La tessera manca, ma 10 >= 5 è vero. Con or basta un requisito.",
    "tessera = False\ntotale = 10\nsconto = tessera or totale >= 5"
   ],
   [
    "Quanto vale not False?",
    "True",
    "False",
    "None",
    "not inverte il valore booleano."
   ]
  ]
 },
 "Il limite di range è escluso": {
  "theory": [
   "Un ciclo for ripete le istruzioni indentate una volta per ogni elemento. range(n) genera interi da 0 fino a n escluso.",
   "La variabile del ciclo assume un nuovo valore ad ogni giro. Le istruzioni fuori dal rientro si eseguono dopo il ciclo."
  ],
  "q": [
   [
    "Quali numeri vengono stampati?",
    "0, 1, 2",
    "1, 2, 3",
    "0, 1, 2, 3",
    "range(3) parte da 0 e si ferma prima di 3.",
    "for i in range(3):\n    print(i)"
   ],
   [
    "Quanti giri compie range(2, 5)?",
    "3",
    "5",
    "4",
    "I valori sono 2, 3, 4. Il limite 5 è escluso."
   ]
  ]
 },
 "Accumulare il totale": {
  "theory": [
   "Un accumulatore conserva il risultato parziale di una somma. Inizializzalo a 0 prima del ciclo, poi aggiorna il totale ad ogni giro.",
   "Una stampa fuori dal ciclo mostra soltanto il totale finale; dentro il ciclo mostra anche i risultati intermedi."
  ],
  "q": [
   [
    "Quale totale viene stampato?",
    "9",
    "6",
    "3",
    "Si sommano 2 + 3 + 4 perché il limite 5 è escluso.",
    "totale = 0\nfor i in range(2, 5):\n    totale += i\nprint(totale)"
   ],
   [
    "Dove inizializzi a zero il totale, per sommare tutti gli elementi?",
    "Prima del ciclo",
    "Dentro il ciclo, a ogni giro",
    "Dopo il ciclo",
    "Dentro il ciclo il totale verrebbe azzerato a ogni iterazione."
   ]
  ]
 },
 "Contare con una condizione": {
  "theory": [
   "Un contatore aumenta di uno ogni volta che accade un evento. Puoi combinare for e if per contare solo gli elementi che rispettano una regola.",
   "L'operatore % calcola il resto di una divisione. Quando il resto è 0, il numero è divisibile per il divisore."
  ],
  "q": [
   [
    "Quanti numeri pari conta il programma?",
    "3",
    "6",
    "2",
    "Tra 1 e 6 i pari sono 2, 4, 6.",
    "n = 0\nfor i in range(1, 7):\n    if i % 2 == 0:\n        n += 1\nprint(n)"
   ],
   [
    "Quale condizione riconosce i multipli di 5?",
    "i % 5 == 0",
    "i / 5 == 0",
    "i == 5",
    "Il resto della divisione per 5 deve essere zero."
   ]
  ]
 },
 "Contatore: dentro o fuori dal ciclo": {
  "theory": [
   "Il rientro indica quali istruzioni vengono ripetute. Una stampa indentata nel for viene eseguita a ogni giro; una stampa allineata al for viene eseguita alla fine.",
   "Mantieni l'accumulatore fuori dal ciclo, poi aggiorna il valore dentro il ciclo."
  ],
  "q": [
   [
    "Quante volte viene eseguito print?",
    "3",
    "1",
    "2",
    "La stampa è indentata nel ciclo e viene eseguita per tutti e tre gli elementi.",
    "for pezzo in [2, 3, 5]:\n    print(pezzo)"
   ],
   [
    "Per mostrare soltanto il risultato finale, dove metti print(totale)?",
    "Dopo il ciclo, senza rientro",
    "Dentro il ciclo",
    "Prima di inizializzare totale",
    "Fuori dal ciclo la stampa avviene una sola volta, dopo tutti gli aggiornamenti."
   ]
  ]
 }
};
export function coreTheory(title:string){return core[title]?.theory;}
export function coreQuestions(title:string):[StudyQuestion,StudyQuestion]|undefined{
 const item=core[title];if(!item)return;
 const build=(q:Prompt)=>studyQuestion(q[0],q[1],[q[2],q[3]],q[4],q[5]);
 return [build(item.q[0]),build(item.q[1])];
}

const sqlCore:Record<string,[Prompt,Prompt]>={
 "Trovare i record orfani": [
 [
  "Quale condizione lascia solo i prodotti senza una categoria corrispondente?",
  "WHERE c.id IS NULL",
  "WHERE c.id = NULL",
  "WHERE c.id IS NOT NULL",
  "Dopo LEFT JOIN, la chiave della tabella destra vale NULL se non esiste una corrispondenza.",
  "SELECT p.nome\nFROM prodotti p\nLEFT JOIN categorie c ON p.categoria_id = c.id"
 ],
 [
  "Un prodotto ha categoria_id = 99, ma la tabella categorie contiene solo gli id 1 e 2. Compare tra i record orfani?",
  "Sì, perché non esiste una categoria con id 99",
  "No, perché categoria_id non è NULL",
  "No, perché il prodotto ha un id valido",
  "Anche una chiave esterna non NULL può non avere corrispondenza. Il filtro controlla c.id nella tabella destra, non p.categoria_id."
 ]
],
 "Scegliere le colonne": [
  [
   "Un database contiene id, nome, prezzo e scorta. Quale query mostra solo nome e prezzo?",
   "SELECT nome, prezzo FROM prodotti;",
   "SELECT * FROM prodotti;",
   "SELECT prodotti FROM nome, prezzo;",
   "SELECT contiene l'elenco delle colonne; FROM indica la tabella."
  ],
  [
   "Se la tabella ha 8 righe, quante righe restituisce SELECT nome FROM prodotti senza filtri?",
   "8",
   "1",
   "0",
   "SELECT limita le colonne, non filtra né elimina le righe."
  ]
 ],
 "Tutte le colonne con *": [
  [
   "Quale clausola seleziona tutte le colonne?",
   "SELECT *",
   "SELECT ALL nome",
   "FROM *",
   "L'asterisco rappresenta tutte le colonne della sorgente."
  ],
  [
   "Se una tabella ha 4 colonne e 10 righe, cosa restituisce SELECT * FROM prodotti?",
   "4 colonne e 10 righe",
   "1 colonna e 10 righe",
   "4 colonne e 1 riga",
   "Senza filtri o aggregazioni restano tutte le righe e colonne."
  ]
 ],
 "Filtro semplice": [
  [
   "Quali valori soddisfano WHERE valore >= 10?",
   "10 e 14",
   "Solo 14",
   "7 e 10",
   ">= comprende il valore 10 e quelli superiori.",
   "valori: 7, 10, 14"
  ],
  [
   "Quale filtro mostra soltanto valori inferiori a 10?",
   "WHERE valore < 10",
   "WHERE valore <= 10",
   "WHERE valore > 10",
   "< esclude la soglia e seleziona solo i valori inferiori."
  ]
 ],
 "AND: entrambe le condizioni": [
  [
   "Quale riga passa il filtro?",
   "attivo, 12",
   "attivo, 7",
   "fermo, 15",
   "AND richiede stato attivo e valore almeno 10.",
   "WHERE stato = 'attivo' AND valore >= 10"
  ],
  [
   "Quale operatore permette a una riga di passare se almeno una condizione è vera?",
   "OR",
   "AND",
   "NOT",
   "OR richiede almeno una condizione vera."
  ]
 ],
 "OR e valori mancanti": [
  [
   "Quale condizione seleziona gli stati mancanti?",
   "stato IS NULL",
   "stato = NULL",
   "stato = ''",
   "IS NULL verifica il valore mancante; il testo vuoto non equivale a NULL."
  ],
  [
   "Con WHERE stato = 'fermo' OR stato IS NULL, quale riga viene esclusa?",
   "attivo",
   "fermo",
   "NULL",
   "Il filtro include soltanto fermo oppure NULL."
  ]
 ],
 "ORDER BY: dal piccolo al grande": [
  [
   "Qual è l'ordine con ORDER BY valore ASC?",
   "3, 8, 12",
   "12, 8, 3",
   "8, 3, 12",
   "ASC ordina in senso crescente.",
   "valori: 8, 12, 3"
  ],
  [
   "Per risolvere i pareggi sul valore tramite id crescente, quale clausola usi?",
   "ORDER BY valore ASC, id ASC",
   "ORDER BY id ASC, valore ASC",
   "ORDER BY valore DESC",
   "SQL ordina prima per valore e poi per id a parità di valore."
  ]
 ],
 "DISTINCT: una volta sola": [
  [
   "Quante righe restituisce SELECT DISTINCT valore?",
   "3",
   "5",
   "2",
   "I valori distinti sono 5, 8 e 9.",
   "valori: 5, 5, 8, 9, 8"
  ],
  [
   "DISTINCT con due colonne elimina le righe quando…",
   "Tutta la coppia di valori coincide",
   "Coincide solo la prima colonna",
   "Le righe sono ordinate",
   "DISTINCT considera la combinazione completa delle colonne selezionate."
  ]
 ],
 "LIMIT: i primi due": [
  [
   "Quali due valori ottieni con ORDER BY valore DESC LIMIT 2?",
   "20, 12",
   "3, 7",
   "12, 20",
   "DESC ordina dal più grande al più piccolo; LIMIT 2 conserva le prime due righe.",
   "valori: 7, 20, 3, 12"
  ],
  [
   "Per trovare i tre valori più piccoli, quale clausola usi?",
   "ORDER BY valore ASC LIMIT 3",
   "ORDER BY valore DESC LIMIT 3",
   "LIMIT 3",
   "Ordinare prima rende prevedibile la scelta delle prime tre righe."
  ]
 ],
 "Calcolo e alias": [
  [
   "Se valore = 7, quanto risulta doppio?",
   "14",
   "7",
   "9",
   "L'espressione valore * 2 moltiplica il dato, AS assegna un nome alla colonna.",
   "SELECT valore * 2 AS doppio"
  ],
  [
   "A cosa serve AS doppio?",
   "A dare un nome alla colonna calcolata",
   "A cambiare il valore nella tabella",
   "A filtrare le righe",
   "AS rinomina la colonna del risultato."
  ]
 ],
 "Funzioni sui dati": [
  [
   "Quale risultato produce COALESCE(NULL, 'ignoto')?",
   "ignoto",
   "NULL",
   "Errore",
   "COALESCE restituisce il primo argomento non NULL."
  ],
  [
   "Quale funzione produce 'CIAO' partendo da 'ciao'?",
   "UPPER",
   "LOWER",
   "COUNT",
   "UPPER converte le lettere in maiuscolo."
  ]
 ],
 "Alias e ordine logico": [
  [
   "Quale filtro controlla il doppio del valore senza dipendere dall'alias?",
   "WHERE valore * 2 >= 20",
   "WHERE valore >= 20",
   "WHERE valore * 2 < 20",
   "La stessa espressione è disponibile nel filtro e controlla il doppio."
  ],
  [
   "Se valore = 9, la riga supera il filtro valore * 2 >= 20?",
   "No",
   "Sì",
   "Solo se valore è NULL",
   "9 × 2 = 18, inferiore a 20."
  ]
 ],
 "COUNT, SUM, AVG": [
  [
   "Quanto vale COUNT(stato) per questi valori?",
   "2",
   "3",
   "1",
   "COUNT(colonna) conta solo valori non NULL.",
   "stato: attivo, NULL, fermo"
  ],
  [
   "Quanto vale AVG(quantita) per le tre quantità?",
   "4",
   "12",
   "3",
   "(2 + 4 + 6) / 3 = 4.",
   "quantita: 2, 4, 6"
  ]
 ],
 "GROUP BY": [
  [
   "Qual è il totale per categoria A?",
   "7",
   "10",
   "3",
   "Si sommano solo le righe del gruppo A: 2 + 5 = 7.",
   "categoria | quantita\nA         | 2\nB         | 3\nA         | 5"
  ],
  [
   "Quale clausola riunisce le righe per categoria?",
   "GROUP BY categoria",
   "ORDER BY categoria",
   "WHERE categoria",
   "GROUP BY forma un gruppo per ogni valore della categoria."
  ]
 ],
 "WHERE e HAVING insieme": [
  [
   "Quale clausola filtra le righe prima del raggruppamento?",
   "WHERE",
   "HAVING",
   "ORDER BY",
   "WHERE lavora sulle singole righe prima di GROUP BY."
  ],
  [
   "Per mantenere gruppi con SOMMA(quantita) almeno 5, quale clausola usi?",
   "HAVING SUM(quantita) >= 5",
   "WHERE SUM(quantita) >= 5",
   "ORDER BY SUM(quantita)",
   "HAVING filtra i gruppi dopo l'aggregazione."
  ]
 ],
 "COUNT nel filtro di gruppo": [
  [
   "Quale gruppo resta con HAVING COUNT(*) > 1?",
   "A",
   "B",
   "Entrambi",
   "A ha due righe, B ne ha una soltanto.",
   "categoria: A, B, A"
  ],
  [
   "Per mantenere anche gruppi con una sola riga, quale filtro è corretto?",
   "HAVING COUNT(*) >= 1",
   "HAVING COUNT(*) > 1",
   "HAVING COUNT(*) = 0",
   ">= 1 include anche i gruppi con una riga."
  ]
 ],
 "INNER JOIN: collegare le tabelle": [
  [
   "Un prodotto non ha categoria corrispondente. Con INNER JOIN compare?",
   "No",
   "Sì, con NULL",
   "Sempre due volte",
   "INNER JOIN conserva soltanto le righe con corrispondenza."
  ],
  [
   "Quale clausola indica come collegare le due tabelle?",
   "ON",
   "ORDER BY",
   "LIMIT",
   "ON specifica la condizione di collegamento."
  ]
 ],
 "LEFT JOIN: collegare le tabelle": [
  [
   "Un prodotto non ha categoria corrispondente. Con LEFT JOIN compare?",
   "Sì, con NULL nelle colonne a destra",
   "No",
   "Solo se ha quantità positiva",
   "LEFT JOIN conserva tutte le righe della tabella di sinistra."
  ],
  [
   "Quale clausola collega id della categoria con categoria_id?",
   "ON p.categoria_id = c.id",
   "WHERE p.id = c.id",
   "ORDER BY c.id",
   "ON definisce la relazione tra le chiavi."
  ]
 ],
 "Join e filtro": [
  [
   "Quale clausola sceglie solo categorie Alfa dopo il JOIN?",
   "WHERE c.nome = 'Alfa'",
   "ON t.id = c.nome",
   "ORDER BY c.nome",
   "WHERE applica il filtro ai risultati del collegamento."
  ],
  [
   "Se due tabelle hanno entrambe nome, come indichi il nome della categoria con alias c?",
   "c.nome",
   "nome.c",
   "c = nome",
   "L'alias seguito dal punto rende esplicita la tabella."
  ]
 ],
 "CASE: scelta condizionale": [
  [
   "Quale priorità ha una riga con quantita = 3?",
   "normale",
   "urgente",
   "NULL",
   "3 > 3 è falso: CASE restituisce ELSE.",
   "CASE WHEN quantita > 3 THEN 'urgente'\n     ELSE 'normale' END"
  ],
  [
   "Quale parola restituisce il risultato del caso alternativo?",
   "ELSE",
   "FROM",
   "GROUP BY",
   "ELSE definisce il valore per nessuna condizione vera."
  ]
 ],
 "Più condizioni in ordine": [
  [
   "Quale fascia ha valore = 12?",
   "B",
   "A",
   "C",
   "12 non raggiunge 15, ma raggiunge 10.",
   "CASE WHEN valore >= 15 THEN 'A'\n     WHEN valore >= 10 THEN 'B'\n     ELSE 'C' END"
  ],
  [
   "Se più WHEN sono veri, quale valore sceglie CASE?",
   "Quello del primo WHEN vero",
   "Quello dell'ultimo WHEN",
   "Tutti insieme",
   "CASE esamina i WHEN nell'ordine scritto e sceglie il primo vero."
  ]
 ],
 "Subquery: confronto con un risultato": [
  [
   "Quali quantità superano la media di 2, 4, 6?",
   "6",
   "4 e 6",
   "2 e 6",
   "La media è 4; > esclude la media stessa."
  ],
  [
   "A cosa serve la query interna con AVG(quantita)?",
   "A calcolare la soglia per il filtro esterno",
   "A ordinare le righe",
   "A modificare le quantità",
   "La query esterna confronta ogni valore con il risultato della subquery."
  ]
 ],
 "IN: appartenere a un insieme": [
  [
   "Quale valore passa WHERE categoria_id IN (1, 3)?",
   "3",
   "2",
   "NULL",
   "IN verifica l'appartenenza ai valori indicati."
  ],
  [
   "Quale clausola verifica l'appartenenza a un elenco restituito da una query?",
   "IN (SELECT id FROM categorie)",
   "ORDER BY (SELECT id FROM categorie)",
   "LIMIT (SELECT id FROM categorie)",
   "IN confronta con l'insieme dei valori prodotto dalla subquery."
  ]
 ],
 "EXISTS: basta una corrispondenza": [
  [
   "Una subquery correlata restituisce una riga. Quanto vale EXISTS?",
   "Vero",
   "Falso",
   "Il numero della riga",
   "EXISTS verifica che esista almeno una riga, non ne restituisce il contenuto."
  ],
  [
   "Qual è la condizione per NOT EXISTS?",
   "La subquery non restituisce alcuna riga",
   "La subquery restituisce due righe",
   "La subquery restituisce almeno una riga",
   "NOT EXISTS è vero solo se il risultato interno è vuoto."
  ]
 ],
 "WITH: separare il lavoro": [
  [
   "Quale nome identifica la tabella temporanea logica?",
   "grandi",
   "prodotti",
   "nome",
   "WITH grandi AS assegna il nome grandi al risultato della CTE.",
   "WITH grandi AS (SELECT nome FROM prodotti)\nSELECT nome FROM grandi;"
  ],
  [
   "Una CTE ordinaria conserva permanentemente una nuova tabella?",
   "No, vale per la singola istruzione",
   "Sì, crea una tabella permanente",
   "Sì, aggiorna i dati originali",
   "Una CTE ordinaria è una sorgente temporanea logica della query."
  ]
 ],
 "CTE con aggregazione": [
  [
   "La CTE restituisce totali 4, 7, 9. Quali passano WHERE totale > 6?",
   "7 e 9",
   "4 e 7",
   "Solo 9",
   "7 e 9 sono entrambi maggiori di 6."
  ],
  [
   "Perché usare una CTE in questo esempio?",
   "Per separare aggregazione e filtro finale",
   "Per eliminare sempre i duplicati",
   "Per aggiornare la tabella",
   "Separare gli stadi chiarisce come si produce e filtra il riepilogo."
  ]
 ],
 "ROW_NUMBER: numerare senza raggruppare": [
  [
   "Con valori 3, 7, 12 e ordine crescente, quale numero riceve 12?",
   "3",
   "1",
   "2",
   "ROW_NUMBER numera le righe in ordine crescente partendo da 1."
  ],
  [
   "ROW_NUMBER riduce le righe come GROUP BY?",
   "No, aggiunge un numero per riga",
   "Sì, una riga per gruppo",
   "Sì, elimina i duplicati",
   "Una funzione finestra mantiene le righe originali."
  ]
 ],
 "PARTITION BY: calcolo per gruppo": [
  [
   "Quale totale riceve ciascuna riga della categoria A?",
   "7",
   "10",
   "5",
   "La finestra della categoria A somma 2 + 5 senza perdere le due righe.",
   "categoria | quantita\nA         | 2\nB         | 3\nA         | 5\nSUM(quantita) OVER (PARTITION BY categoria)"
  ],
  [
   "Quante righe rimangono nel risultato di una finestra su 5 righe?",
   "5",
   "1",
   "Dipende dal numero di categorie",
   "Una funzione finestra aggiunge un risultato senza raggruppare le righe."
  ]
 ],
 "RANK: gestire i pareggi": [
  [
   "Quali ranghi ottengono 10, 10, 5 con RANK in ordine decrescente?",
   "1, 1, 3",
   "1, 2, 3",
   "1, 1, 2",
   "RANK dà pari merito e lascia un salto dopo il pareggio."
  ],
  [
   "Quale funzione dà pari merito senza salti?",
   "DENSE_RANK",
   "ROW_NUMBER",
   "COUNT",
   "DENSE_RANK assegna 1, 1, 2 in caso di due primi a pari merito."
  ]
 ]
};
export function sqlCoreQuestions(title:string):[StudyQuestion,StudyQuestion]|undefined{
 const item=sqlCore[title];if(!item)return;
 const build=(q:Prompt)=>studyQuestion(q[0],q[1],[q[2],q[3]],q[4],q[5]);
 return [build(item[0]),build(item[1])];
}
