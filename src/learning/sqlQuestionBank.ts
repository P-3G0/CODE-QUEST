import type {SqlMission,SqlQuestion} from "./sqlCurriculum";
export type SqlQuestionKind="concept"|"choose"|"read"|"debug"|"complete";
type E=[string,string,string,string,string,string?];
type Banks=[E[],E[],E[]];
// Tasks vary the operation the learner performs, not just the input numbers.
// Every bank contains query construction, interpretation and debugging.
const BANK:Record<string,Banks>={
where:[
[
["Mostra i recinti attivi con almeno 4 ospiti. Quale filtro?","WHERE stato='attivo' AND quantita>=4","WHERE stato='attivo' OR quantita>=4","WHERE quantita>4","AND richiede entrambe le condizioni."],
["Mostra i recinti vuoti oppure in manutenzione.","WHERE quantita=0 OR stato='manutenzione'","WHERE quantita=0 AND stato='manutenzione'","WHERE quantita>0","OR ammette almeno una delle due condizioni."],
["Mostra solo recinti con stato noto.","WHERE stato IS NOT NULL","WHERE stato=NULL","WHERE stato IS NULL","IS NOT NULL esclude i dati mancanti."],
["Mostra quantità da 3 a 7 inclusi.","WHERE quantita>=3 AND quantita<=7","WHERE quantita>3 AND quantita<7","WHERE quantita>=3 OR quantita<=7","Entrambi i limiti sono inclusi."],
["Mostra i recinti che non sono attivi, con stato noto.","WHERE stato<>'attivo'","WHERE stato='attivo'","WHERE stato IS NULL","<> significa diverso; NULL non soddisfa il confronto."],
["Mostra solo recinti con nome 'Recinto 2'.","WHERE nome='Recinto 2'","WHERE nome=Recinto 2","WHERE nome IS NULL","Una stringa SQL va tra apici singoli."]
],[
["Dati (id | quantita | stato):\n1 | 4 | attivo\n2 | 6 | fermo\n3 | 2 | attivo\nQuali id restituisce la query?","1","1, 2","1, 3","Solo il record 1 è attivo e ha almeno 4 ospiti.","SELECT id FROM recinti\nWHERE stato='attivo' AND quantita>=4"],
["Una riga ha:\nquantita = 2\nstato = 'fermo'\nViene selezionata?","Sì, perché lo stato è fermo","No, perché la quantità è 2","No, servono entrambe","OR basta che una condizione sia vera.","SELECT * FROM recinti\nWHERE quantita>=5 OR stato='fermo'"],
["Dati (id | stato):\n1 | NULL\n2 | attivo\n3 | fermo\nQuale id viene restituito?","1","2, 3","Nessuno","IS NULL trova il record con stato mancante.","SELECT id FROM recinti\nWHERE stato IS NULL"],
["Una riga ha:\nquantita = 5\nstato = 'attivo'\nQuesta riga viene selezionata?","No","Sì, perché 5 è incluso","Sì, perché è attiva","Il confronto è strettamente maggiore di 5.","SELECT * FROM recinti\nWHERE quantita>5"],
["Una riga ha:\nquantita = 1\nstato = 'attivo'\ncategoria_id = 2\nViene selezionata?","No","Sì, perché è attiva","Sì, perché categoria_id vale 2","Le parentesi richiedono quantità >= 3 anche per categoria 2.","SELECT * FROM recinti\nWHERE (stato='attivo' OR categoria_id=2) AND quantita>=3"],
["Dati (id | quantita):\n1 | 3\n2 | 7\n3 | 8\nQuali id rimangono?","1, 2","2, 3","1, 2, 3","I valori 3 e 7 sono inclusi; 8 supera il limite.","SELECT id FROM recinti\nWHERE quantita>=3 AND quantita<=7"]
],[
["Il filtro per lo stato mancante non funziona. Come lo correggi?","WHERE stato IS NULL","WHERE stato = 'NULL'","WHERE stato <> NULL","NULL non si confronta con =.","WHERE stato = NULL"],
["Servono solo recinti attivi con quantità >= 4. Quale errore c'è?","OR deve diventare AND",">= deve diventare >","WHERE deve diventare FROM","OR include anche righe che rispettano una sola condizione.","WHERE stato='attivo' OR quantita>=4"],
["La soglia è 4 inclusa. Perché la query esclude 4?","Usa >= invece di >","Usa OR invece di AND","Aggiungi IS NULL","Il simbolo > esclude il valore uguale.","WHERE quantita>4"],
["Quale parte manca per filtrare il risultato?","WHERE","SELECT","FROM","WHERE va dopo la tabella e prima della condizione.","SELECT nome FROM recinti\n_____ stato='attivo'"],
["Il filtro deve accettare attivi o fermi, ma solo con quantità >= 3. Quale correzione rispetta la richiesta?","WHERE (stato='attivo' OR stato='fermo') AND quantita>=3","WHERE stato='attivo' OR stato='fermo' AND quantita>=3","WHERE stato='attivo' AND stato='fermo'","Le parentesi fanno valere la soglia per entrambi gli stati."],
["Perché questa condizione non può essere vera per una stessa quantità?","Una quantità non può essere minore di 3 e maggiore di 7","AND include sempre tutte le righe","Il valore 5 soddisfa entrambe","Le due disuguaglianze sono incompatibili.","WHERE quantita<3 AND quantita>7"]
]],
order:[
[
["Mostra prima i valori più alti.","ORDER BY valore DESC","ORDER BY valore ASC","LIMIT valore","DESC ordina in senso decrescente."],
["Mostra i tre valori più piccoli.","ORDER BY valore ASC LIMIT 3","LIMIT 3 ORDER BY valore DESC","ORDER BY valore DESC LIMIT 3","Ordina prima in senso crescente, poi limita."],
["Mostra solo le categorie diverse.","SELECT DISTINCT categoria_id FROM riprese","SELECT categoria_id FROM riprese LIMIT 1","SELECT * FROM riprese","DISTINCT elimina duplicati della colonna richiesta."],
["Ordina per valore decrescente, poi per id crescente.","ORDER BY valore DESC, id ASC","ORDER BY id ASC, valore DESC","ORDER BY valore ASC, id DESC","La prima colonna ha priorità."],
["Mostra al massimo cinque riprese.","LIMIT 5","DISTINCT 5","ORDER BY 5","LIMIT restringe il numero di righe."],
["Ordina prima per nome alfabetico.","ORDER BY nome ASC","ORDER BY nome DESC","WHERE nome ASC","ASC corrisponde all'ordine crescente."]
],[
["Valori: 8, 3, 5. Qual è la sequenza?","3, 5, 8","8, 5, 3","8, 3, 5","ASC ordina dal minore al maggiore.","SELECT valore FROM riprese ORDER BY valore ASC"],
["Categorie: 1, 2, 1, 3, 2. Quante righe distinte?","3","5","2","Le categorie uniche sono 1, 2, 3.","SELECT DISTINCT categoria_id FROM riprese"],
["Valori: 9, 2, 7, 4. Quali due valori ottieni?","9, 7","2, 4","9, 2","Il limite si applica dopo l'ordinamento.","SELECT valore FROM riprese ORDER BY valore DESC LIMIT 2"],
["Dati (id | valore):\n3 | 8\n1 | 8\n2 | 5\nQuale id appare per primo?","1","3","2","A parità di valore decide id crescente.","SELECT id FROM riprese ORDER BY valore DESC,id ASC"],
["Coppie (categoria_id | stato):\n1 | attivo\n1 | fermo\n1 | attivo\nQuante coppie distinte?","2","1","3","DISTINCT considera entrambe le colonne.","SELECT DISTINCT categoria_id,stato FROM riprese"],
["La tabella ha solo due righe. Quante restituisce LIMIT 5?","2","5","0","LIMIT impone un massimo, non crea righe.","SELECT * FROM riprese LIMIT 5"]
],[
["Vuoi i primi 3 per valore. Quale clausola manca?","ORDER BY valore DESC","WHERE valore DESC","DISTINCT valore","Senza ORDER BY non hai il criterio per i primi tre.","SELECT nome FROM riprese\n_____ LIMIT 3"],
["Perché questa query non restituisce necessariamente categorie uniche?","DISTINCT considera anche nome","DISTINCT ordina per categoria","LIMIT manca","Le combinazioni categoria e nome possono essere diverse.","SELECT DISTINCT categoria_id,nome FROM riprese"],
["Vuoi mostrare i piccoli prima, ma vedi i grandi. Cambia:","DESC in ASC","ASC in DESC","ORDER BY in WHERE","ASC ordina crescente.","ORDER BY valore DESC"],
["Quale correzione rende deterministici i pareggi?","ORDER BY valore DESC,id ASC","ORDER BY valore DESC","LIMIT 1","id distingue i record con lo stesso valore."],
["Quale ordine delle clausole è corretto?","SELECT → FROM → ORDER BY → LIMIT","LIMIT → FROM → SELECT → ORDER BY","SELECT → LIMIT → FROM → ORDER BY","LIMIT viene dopo ORDER BY."],
["Questa query ordina anche le righe?","Non necessariamente","Sempre per nome","Sempre per id","DISTINCT non garantisce l'ordine.","SELECT DISTINCT nome FROM riprese"]
]],
functions:[
[
["Mostra il costo complessivo come totale.","quantita*valore AS totale","quantita+valore AS totale","quantita*valore WHERE totale","Moltiplica e assegna un alias."],
["Mostra il nome in maiuscolo.","UPPER(nome)","LOWER(nome)","COUNT(nome)","UPPER trasforma il testo."],
["Sostituisci gli stati mancanti con 'ignoto'.","COALESCE(stato,'ignoto')","UPPER(stato,'ignoto')","stato = NULL","COALESCE sceglie il primo non NULL."],
["Assegna il nome costo alla colonna valore.","valore AS costo","costo FROM valore","valore WHERE costo","AS definisce il nome nell'output."],
["Calcola il totale con una maggiorazione di 2 sul prezzo unitario.","quantita*(valore+2)","quantita*valore+2","quantita+valore*2","Aggiungi 2 al prezzo prima della moltiplicazione."],
["Mostra i nomi in minuscolo.","LOWER(nome)","UPPER(nome)","SUM(nome)","LOWER converte in minuscolo."]
],[
["quantita = 3, valore = 5. Qual è totale?","15","8","2","3 moltiplicato per 5 fa 15.","SELECT quantita*valore AS totale FROM ordini"],
["stato = NULL. Qual è il risultato?","ignoto","NULL","attivo","COALESCE usa il secondo argomento se il primo è NULL.","SELECT COALESCE(stato,'ignoto') FROM ordini"],
["nome = 'Tofu'. Quale testo ottieni?","TOFU","tofu","Tofu","UPPER rende tutte le lettere maiuscole.","SELECT UPPER(nome) FROM ordini"],
["stato = 'fermo'. Quale valore ottieni?","fermo","ignoto","NULL","Il primo argomento non è NULL.","SELECT COALESCE(stato,'ignoto') FROM ordini"],
["quantita = NULL, valore = 5. Qual è il risultato?","NULL","0","5","L'aritmetica con NULL restituisce NULL.","SELECT quantita*valore FROM ordini"],
["Come si chiama la colonna risultante?","importo","valore","quantita","AS cambia l'intestazione del risultato.","SELECT quantita*valore AS importo FROM ordini"]
],[
["Il totale usa l'addizione. Quale correzione?","quantita*valore","quantita-valore","quantita/valore","Per il totale moltiplica quantità e prezzo.","SELECT quantita+valore FROM ordini"],
["Perché il nome non è in maiuscolo?","LOWER va sostituito con UPPER","Manca WHERE","Manca DISTINCT","LOWER converte in minuscolo.","SELECT LOWER(nome) FROM ordini"],
["Il valore sostitutivo compare sempre. Quale correzione?","COALESCE(stato,'ignoto')","COALESCE('ignoto',stato)","COALESCE(NULL,'ignoto')","Il primo argomento non NULL viene scelto; 'ignoto' va per ultimo.","SELECT COALESCE('ignoto',stato) FROM ordini"],
["Che cosa manca per assegnare un alias esplicito?","AS","WHERE","GROUP BY","AS assegna il nome alla colonna.","SELECT quantita*valore _____ totale FROM ordini"],
["Vuoi moltiplicare quantita per (valore+2). Quale errore?","Mancano le parentesi intorno a valore+2","Manca DISTINCT","Manca LIMIT","La moltiplicazione precede l'addizione.","SELECT quantita*valore+2 FROM ordini"],
["L'alias costo modifica il nome della colonna nel database?","No, solo nell'output","Sì, sempre","Sì, se valore è NULL","L'alias è temporaneo e non modifica la tabella.","SELECT valore AS costo FROM ordini"]
]],
groups:[
[
["Conta le righe con stato non NULL.","COUNT(stato)","COUNT(*)","SUM(stato)","COUNT(colonna) conta solo valori non NULL."],
["Calcola la somma delle quantità per categoria.","SELECT categoria_id,SUM(quantita) FROM conti GROUP BY categoria_id","SELECT categoria_id,COUNT(*) FROM conti GROUP BY categoria_id","SELECT SUM(quantita) FROM conti","GROUP BY crea un totale per categoria."],
["Calcola il valore medio per tutti i conti.","AVG(valore)","SUM(valore)","COUNT(valore)","AVG calcola la media."],
["Conta tutte le righe, anche con stato NULL.","COUNT(*)","COUNT(stato)","SUM(valore)","COUNT(*) conta ogni riga."],
["Calcola il massimo valore.","MAX(valore)","AVG(valore)","SUM(valore)","MAX trova il valore più alto."],
["Conta i conti per stato.","SELECT stato,COUNT(*) FROM conti GROUP BY stato","SELECT COUNT(stato) FROM conti","SELECT stato FROM conti","Raggruppa per stato e conta le righe."]
],[
["quantita: 2, 5, NULL. Qual è la somma?","7","3","NULL","SUM ignora NULL.","SELECT SUM(quantita) FROM conti"],
["stato: attivo, NULL, fermo. Quanto vale COUNT(stato)?","2","3","1","Conta i due valori non NULL.","SELECT COUNT(stato) FROM conti"],
["valore: 3, 9, NULL. Qual è la media?","6","4","12","AVG divide per il numero dei valori non NULL.","SELECT AVG(valore) FROM conti"],
["categorie: 1, 1, 2, 2, 3. Quanti gruppi?","3","5","2","Ogni categoria distinta forma un gruppo.","SELECT categoria_id,COUNT(*) FROM conti GROUP BY categoria_id"],
["Dati (categoria_id | quantita):\n1 | 2\n1 | 7\n2 | 1\nQuale totale ha la categoria 1?","9","2","10","Somma solo i valori del gruppo 1.","SELECT categoria_id,SUM(quantita) FROM conti GROUP BY categoria_id"],
["stato: attivo, NULL, fermo. Quanto vale COUNT(*)?","3","2","1","COUNT(*) include la riga con NULL.","SELECT COUNT(*) FROM conti"]
],[
["Vuoi una riga per categoria. Cosa manca?","GROUP BY categoria_id","ORDER BY categoria_id","LIMIT 1","GROUP BY separa i record per categoria.","SELECT categoria_id,SUM(quantita) FROM conti"],
["Vuoi la somma, ma ricevi il numero di righe. Cambia:","COUNT(quantita) in SUM(quantita)","SUM in COUNT","FROM in WHERE","COUNT non somma le quantità."],
["La media è errata perché dividi per tutte le righe anche se c'è NULL. Quale funzione usare?","AVG(quantita)","COUNT(*)","SUM(quantita)","AVG ignora i NULL automaticamente."],
["Vuoi contare anche righe con stato NULL. Quale correzione?","COUNT(*)","COUNT(stato)","SUM(stato)","COUNT(colonna) non conta i NULL.","SELECT COUNT(stato) FROM conti"],
["Un GROUP BY ordina sempre le righe?","No, serve ORDER BY per garantire l'ordine","Sì, sempre","Solo se c'è COUNT","Il raggruppamento non garantisce l'ordine."],
["Vuoi un totale generale anziché uno per categoria. Rimuovi:","GROUP BY categoria_id e categoria_id da SELECT","SUM(quantita)","FROM conti","Senza gruppi l'aggregazione è globale."]
]],
having:[
[
["Mantieni gruppi con almeno 3 adozioni.","HAVING COUNT(*)>=3","WHERE COUNT(*)>=3","HAVING COUNT(*)>3","HAVING filtra i gruppi, >= include 3."],
["Mantieni le categorie con somma oltre 10.","HAVING SUM(quantita)>10","WHERE SUM(quantita)>10","HAVING COUNT(*)>10","Usa la somma aggregata."],
["Escludi righe ferme prima di raggruppare.","WHERE stato<>'fermo'","HAVING COUNT(*)>1","ORDER BY stato","WHERE agisce sulle righe."],
["Mantieni gruppi con media almeno 5.","HAVING AVG(valore)>=5","WHERE AVG(valore)>=5","HAVING SUM(valore)>=5","AVG è la media del gruppo."],
["Mantieni categorie con esattamente due adozioni.","HAVING COUNT(*)=2","HAVING COUNT(*)>=2","WHERE quantita=2","Il confronto = richiede esattamente 2."],
["Filtra righe attive e poi gruppi con due o più record.","WHERE stato='attivo' GROUP BY categoria_id HAVING COUNT(*)>=2","GROUP BY categoria_id WHERE stato='attivo'","HAVING stato='attivo' WHERE COUNT(*)>=2","WHERE precede GROUP BY e HAVING."]
],[
["Conteggi dei gruppi: A=2, B=5, C=1. Quali restano?","A e B","Solo B","Tutti","Almeno 2 include A e B.","HAVING COUNT(*)>=2"],
["Somma: A=8, B=12, C=10. Quali categorie passano?","Solo B","B e C","A e B","Il confronto >10 esclude C.","HAVING SUM(quantita)>10"],
["Dati (categoria | stato):\nA | attivo\nA | fermo\nB | attivo\nQuale gruppo passa?","Nessuno","A","A e B","Dopo WHERE entrambi i gruppi hanno solo una riga.","WHERE stato='attivo' GROUP BY categoria_id HAVING COUNT(*)>=2"],
["A ha valori 2 e 8, B ha valori 3 e 3. Quale gruppo passa?","A","B","Entrambi","Le medie sono 5 e 3.","HAVING AVG(valore)>=5"],
["A=1, B=3, C=3 adozioni. Quante categorie restano?","2","3","7","Passano B e C.","HAVING COUNT(*)=3"],
["A ha due righe con quantità 3 e 4. Passa?","Sì","No, perché ha solo due righe","No, perché 7 è escluso","La somma è 7, compresa dalla soglia.","HAVING SUM(quantita)>=7"]
],[
["Quale correzione permette di filtrare il conteggio?","HAVING COUNT(*)>=2","WHERE COUNT(*)>=2","ORDER BY COUNT(*)>=2","Non usare l'aggregato in WHERE.","WHERE COUNT(*)>=2"],
["Quale clausola filtra le singole righe prima del GROUP BY?","WHERE","HAVING","LIMIT","WHERE restringe i record prima del calcolo."],
["Vuoi categorie con quantità complessiva >10 ma stai contando le righe. Cambia:","COUNT(*) in SUM(quantita)","COUNT(*) in AVG(quantita)","HAVING in ORDER BY","Serve la somma delle quantità."],
["Quale ordine è corretto?","WHERE → GROUP BY → HAVING","HAVING → WHERE → GROUP BY","GROUP BY → WHERE → HAVING","Prima filtra righe, poi gruppi."],
["La soglia deve includere 5 adozioni. Correggi:","HAVING COUNT(*)>=5","HAVING COUNT(*)>5","HAVING COUNT(*)<5",">= include l'uguaglianza.","HAVING COUNT(*)>5"],
["Vuoi mostrare solo gruppi con somma nota. Quale filtro?","HAVING SUM(quantita) IS NOT NULL","WHERE SUM(quantita)=NULL","HAVING SUM(quantita)=NULL","Filtra il risultato aggregato con IS NOT NULL."]
]],
inner:[
[
["Collega esemplari e categorie tramite le chiavi.","ON e.categoria_id=c.id","ON e.id=c.nome","ON e.nome=c.nome","La chiave esterna corrisponde alla chiave primaria."],
["Vuoi solo esemplari con categoria esistente.","INNER JOIN categorie c ON e.categoria_id=c.id","LEFT JOIN categorie c ON e.categoria_id=c.id","CROSS JOIN categorie c","INNER JOIN richiede corrispondenza."],
["Mostra entrambi i nomi distinguendoli.","SELECT e.nome,c.nome","SELECT nome,nome","SELECT e,c","Gli alias identificano le tabelle."],
["Filtra esemplari attivi dopo il JOIN.","WHERE e.stato='attivo'","HAVING c.nome='attivo'","ORDER BY e.stato","WHERE filtra le righe del risultato."],
["Calcola la somma per categoria corrispondente.","GROUP BY c.id,c.nome","ORDER BY c.nome","LIMIT 1","Raggruppa per identificativo e nome categoria."],
["Assegna l'alias e alla tabella esemplari.","FROM esemplari e","FROM e esemplari.nome","FROM esemplari.e","L'alias segue il nome della tabella."]
],[
["Esemplari: A→1, B→9, C→2. Categorie: 1, 2. Quali esemplari rimangono?","A e C","A, B e C","Solo B","La categoria 9 non esiste.","INNER JOIN categorie c ON e.categoria_id=c.id"],
["Esemplare A ha categoria_id NULL. Cosa accade?","È escluso","Compare con categoria NULL","Compare due volte","NULL non produce corrispondenza nell'INNER JOIN."],
["Due esemplari appartengono alla categoria 1, che esiste una volta. Quante righe risultano?","2","1","4","Ogni esemplare trova una corrispondenza."],
["c.nome = 'Alfa', e.nome = 'Porcosauro'. Quale valore mostra c.nome?","Alfa","Porcosauro","NULL","c è l'alias di categorie.","SELECT c.nome FROM esemplari e JOIN categorie c ON e.categoria_id=c.id"],
["Esemplari A→1 attivo, B→1 fermo. La categoria 1 esiste. Quale resta?","A","B","A e B","WHERE elimina B dopo il JOIN.","WHERE e.stato='attivo'"],
["Con una chiave categoria univoca, un esemplare con categoria valida può trovare quante categorie?","1","Almeno 2","0","La chiave primaria identifica un solo record."]
],[
["Entrambe le tabelle hanno nome. Come correggi il riferimento ambiguo?","e.nome oppure c.nome","nome.nome","DISTINCT nome","Qualifica la colonna con l'alias."],
["La relazione confronta due id indipendenti. Correggi:","ON e.categoria_id=c.id","ON e.id=c.id","ON e.nome=c.nome","Usa la chiave esterna dell'esemplare.","ON e.id=c.id"],
["Cosa manca per definire la relazione?","ON","HAVING","LIMIT","ON specifica la condizione del JOIN.","FROM esemplari e JOIN categorie c _____ e.categoria_id=c.id"],
["Vuoi includere anche esemplari senza categoria. INNER JOIN è adatto?","No, serve LEFT JOIN","Sì, sempre","Sì, se usi DISTINCT","INNER JOIN elimina gli orfani."],
["Vuoi evitare tutte le combinazioni possibili. Quale JOIN?","JOIN con ON sulle chiavi","CROSS JOIN","JOIN senza condizione","La condizione limita le corrispondenze."],
["L'alias c è riferito a quale tabella?","categorie","esemplari","nome","L'alias segue la tabella.","FROM esemplari e JOIN categorie c ON e.categoria_id=c.id"]
]],
left:[
[
["Mostra ogni incarico, anche senza categoria.","LEFT JOIN categorie c ON i.categoria_id=c.id","INNER JOIN categorie c ON i.categoria_id=c.id","CROSS JOIN categorie c","LEFT JOIN conserva gli incarichi."],
["Mostra solo incarichi senza categoria corrispondente.","WHERE c.id IS NULL","WHERE c.id=NULL","WHERE c.id IS NOT NULL","La chiave destra è NULL per gli orfani."],
["Mostra 'non assegnata' quando manca il nome categoria.","COALESCE(c.nome,'non assegnata')","UPPER(c.nome)","c.nome='non assegnata'","COALESCE sostituisce NULL."],
["Mantieni tutte le righe di categorie anche se non hanno incarichi.","FROM categorie c LEFT JOIN incarichi i ON i.categoria_id=c.id","FROM incarichi i LEFT JOIN categorie c ON i.categoria_id=c.id","FROM categorie c INNER JOIN incarichi i ON i.categoria_id=c.id","La tabella da conservare deve stare a sinistra."],
["Conta le righe con categoria effettivamente associata.","COUNT(c.id)","COUNT(*)","SUM(c.id)","COUNT(c.id) ignora i mancanti."],
["Mantieni tutti gli incarichi, associando solo categorie Alfa.","ON i.categoria_id=c.id AND c.nome='Alfa'","ON i.categoria_id=c.id WHERE c.nome='Alfa'","ON i.categoria_id=c.id AND i.nome='Alfa'","Il filtro sulla destra va in ON per conservare gli orfani."]
],[
["Incarichi A→1, B→9, C→NULL. Categorie: 1. Quali restano?","A, B e C","Solo A","B e C","Tutte le righe a sinistra restano."],
["Un incarico senza categoria valida ha quale c.nome?","NULL","Stringa vuota","0","Le colonne a destra sono NULL."],
["A→1, B→9, C→NULL; categoria 1 esiste. Quali restano con il filtro?","B e C","Solo A","Tutti","Il filtro trova gli incarichi senza match.","WHERE c.id IS NULL"],
["Un LEFT JOIN restituisce 3 righe, due con c.id NULL. Quanto vale COUNT(c.id)?","1","3","2","COUNT(c.id) ignora NULL."],
["A ha nome categoria 'Alfa', B non ha categoria. Che mostra COALESCE per B?","non assegnata","Alfa","NULL","La seconda espressione sostituisce NULL.","SELECT COALESCE(c.nome,'non assegnata')"],
["Due incarichi puntano alla stessa categoria valida. Quante righe del risultato?","2","1","4","Entrambi gli incarichi vengono conservati."]
],[
["Perché spariscono gli incarichi senza categoria?","WHERE c.nome='Alfa' esclude NULL","LEFT JOIN elimina sempre gli orfani","ORDER BY elimina i NULL","Un filtro WHERE sulla parte destra può eliminare gli orfani."],
["Cosa usare per verificare la mancanza di match?","c.id IS NULL","c.id = NULL","i.id IS NULL","La chiave a destra identifica la mancata associazione."],
["Vuoi conservare tutti gli incarichi, ma hai usato INNER JOIN. Cambia:","INNER JOIN in LEFT JOIN","LEFT JOIN in INNER JOIN","JOIN in GROUP BY","LEFT JOIN conserva le righe di sinistra."],
["Per mantenere gli orfani filtrando le categorie, sposta il filtro:","da WHERE a ON","da ON a WHERE","da ON a ORDER BY","Il filtro ON limita il match senza eliminare le righe di sinistra."],
["Il conteggio indica 1 anche quando manca la categoria. Quale funzione corregge?","COUNT(c.id)","COUNT(*)","SUM(i.id)","COUNT(*) conta anche la riga con NULL a destra."],
["La tabella da conservare è a destra. Quale modifica?","Inverti l'ordine delle tabelle nel LEFT JOIN","Aggiungi DISTINCT","Aggiungi LIMIT","LEFT JOIN conserva la tabella a sinistra."]
]],
case:[
[
["Classifica valore >=10 come alto, il resto basso.","CASE WHEN valore>=10 THEN 'alto' ELSE 'basso' END","CASE WHEN valore>10 THEN 'alto' ELSE 'basso' END","CASE valore>=10 ELSE 'alto' END","La soglia è inclusiva e CASE ha THEN, ELSE, END."],
["Assegna 'ignoto' se stato manca.","CASE WHEN stato IS NULL THEN 'ignoto' ELSE stato END","CASE WHEN stato=NULL THEN 'ignoto' ELSE stato END","CASE WHEN stato IS NOT NULL THEN 'ignoto' END","Usa IS NULL."],
["Assegna nome classe alla colonna calcolata.","END AS classe","END WHERE classe","THEN AS classe","L'alias segue END."],
["Conta righe con valore >=10 tramite somma condizionale.","SUM(CASE WHEN valore>=10 THEN 1 ELSE 0 END)","COUNT(CASE WHEN valore>=10 THEN 1 ELSE 0 END)","SUM(valore)","Somma 1 solo quando la condizione è vera."],
["Classifica prima i valori >=20 come top, poi >=10 come medio.","CASE WHEN valore>=20 THEN 'top' WHEN valore>=10 THEN 'medio' ELSE 'basso' END","CASE WHEN valore>=10 THEN 'medio' WHEN valore>=20 THEN 'top' END","CASE WHEN valore<10 THEN 'top' ELSE 'medio' END","Il ramo più specifico deve precedere quello generico."],
["Restituisci 1 se stato è attivo, altrimenti 0.","CASE WHEN stato='attivo' THEN 1 ELSE 0 END","CASE WHEN stato='attivo' ELSE 1 END","CASE WHEN stato='attivo' THEN 0 ELSE 1 END","THEN dà l'esito vero, ELSE quello alternativo."]
],[
["valore = 10. Cosa restituisce CASE?","alto","basso","NULL",">= include 10.","CASE WHEN valore>=10 THEN 'alto' ELSE 'basso' END"],
["valore = 25. Quale classe ottieni?","top","medio","basso","La prima condizione vera è quella >=20.","CASE WHEN valore>=20 THEN 'top' WHEN valore>=10 THEN 'medio' ELSE 'basso' END"],
["stato = NULL. Quale risultato?","ignoto","ok","NULL","IS NULL intercetta il valore mancante.","CASE WHEN stato IS NULL THEN 'ignoto' ELSE 'ok' END"],
["Valori: 5, 10, 15. Quanto vale la somma?","2","3","30","Solo 10 e 15 producono 1.","SUM(CASE WHEN valore>=10 THEN 1 ELSE 0 END)"],
["valore = 4. Che restituisce se non c'è ELSE?","NULL","0","alto","Senza ramo vero e senza ELSE il risultato è NULL.","CASE WHEN valore>=10 THEN 'alto' END"],
["stato='fermo'. Che valore ottieni?","0","1","NULL","La condizione è falsa e si usa ELSE.","CASE WHEN stato='attivo' THEN 1 ELSE 0 END"]
],[
["Quale parola manca dopo la condizione?","THEN","HAVING","FROM","THEN introduce il risultato del ramo.","CASE WHEN valore>=10 _____ 'alto' ELSE 'basso' END"],
["Perché i valori >=20 sono classificati medio?","Il ramo >=10 viene prima del ramo >=20","CASE usa l'ultimo ramo vero","Manca FROM","Il primo ramo vero vince.","CASE WHEN valore>=10 THEN 'medio' WHEN valore>=20 THEN 'top' END"],
["Vuoi classificare anche i valori sotto soglia. Cosa manca?","ELSE 'basso'","WHERE 'basso'","GROUP BY 'basso'","ELSE gestisce le condizioni false."],
["Quale parte chiude l'espressione?","END","STOP","CLOSE","CASE si chiude con END.","CASE WHEN valore>0 THEN 1 ELSE 0 _____"],
["Perché COUNT conta anche le righe false?","ELSE 0 è non NULL","COUNT conta solo gli 1","CASE elimina le righe false","COUNT conta ogni valore non NULL; SUM di 1/0 conta i veri.","COUNT(CASE WHEN valore>=10 THEN 1 ELSE 0 END)"],
["Il confronto con NULL non funziona. Correggi:","WHEN stato IS NULL","WHEN stato = NULL","WHEN stato <> NULL","IS NULL è l'operatore corretto."]
]],
subquery:[
[
["Mostra eventi sopra la media complessiva.","WHERE valore>(SELECT AVG(valore) FROM eventi)","WHERE AVG(valore)>valore","WHERE valore IN (SELECT nome FROM eventi)","La subquery calcola un valore scalare."],
["Mostra eventi di categorie esistenti.","WHERE categoria_id IN (SELECT id FROM categorie)","WHERE categoria_id IN (SELECT nome FROM categorie)","WHERE categoria_id IS NULL","IN confronta l'identificativo con l'insieme degli id."],
["Mostra eventi senza categoria corrispondente.","WHERE NOT EXISTS (SELECT 1 FROM categorie c WHERE c.id=e.categoria_id)","WHERE EXISTS (SELECT 1 FROM categorie c WHERE c.id=e.categoria_id)","WHERE NOT EXISTS (SELECT 1 FROM categorie)","La correlazione controlla la specifica categoria."],
["Mostra eventi con valore pari al massimo.","WHERE valore=(SELECT MAX(valore) FROM eventi)","WHERE valore=MAX(valore)","WHERE valore>(SELECT MAX(valore) FROM eventi)","Calcola il massimo nella subquery."],
["Verifica che esista almeno una categoria.","EXISTS (SELECT 1 FROM categorie)","IN (SELECT 1 FROM categorie)","SUM(categorie)","EXISTS verifica la presenza di righe."],
["Se la subquery può restituire più id, quale operatore è appropriato?","IN","=","AVG","IN confronta un insieme di valori."]
],[
["Valori 2, 4, 9. Media = 5. Quale valore rimane?","9","4 e 9","2 e 4","Solo 9 supera la media.","WHERE valore>(SELECT AVG(valore) FROM eventi)"],
["La subquery restituisce id 1 e 3. L'evento ha categoria_id 2. Passa?","No","Sì","Sempre se non NULL","2 non appartiene all'insieme.","WHERE categoria_id IN (SELECT id FROM categorie)"],
["La subquery correlata non restituisce righe. Qual è l'esito?","Vero","Falso","NULL","NOT EXISTS è vero quando non esistono righe.","NOT EXISTS (SELECT 1 FROM categorie c WHERE c.id=e.categoria_id)"],
["La subquery restituisce tre righe. Cosa vale EXISTS?","Vero","3","Falso","EXISTS verifica solo se esiste almeno una riga."],
["Valori 7, 7, 2. Quali valori soddisfano l'uguaglianza al massimo?","7 e 7","Solo un 7","2","Entrambe le righe con il massimo passano.","WHERE valore=(SELECT MAX(valore) FROM eventi)"],
["La lista contiene 1, NULL. Con valore 2, WHERE valore NOT IN(...) seleziona la riga?","No","Sì","Sempre","Il confronto con NULL rende l'esito sconosciuto."]
],[
["Questa subquery restituisce più id; vuoi cercare l'appartenenza. Correggi:","categoria_id IN (SELECT id FROM categorie)","categoria_id = (SELECT id FROM categorie)","categoria_id > (SELECT id FROM categorie)","IN gestisce un insieme."],
["Vuoi trovare eventi orfani, ma controlli se esiste una categoria. Cambia:","EXISTS in NOT EXISTS","NOT EXISTS in EXISTS","IN in SELECT","NOT EXISTS individua l'assenza di un match."],
["Quale condizione manca per correlare la subquery all'evento?","WHERE c.id=e.categoria_id","WHERE c.id=c.id","WHERE e.id=e.id","Confronta l'id della categoria con la chiave dell'evento."],
["Perché usare NOT EXISTS anziché NOT IN con possibili NULL?","Evita l'esito sconosciuto dovuto al NULL nella lista","Perché ordina i risultati","Perché restituisce sempre tutte le righe","NOT EXISTS controlla la presenza di una corrispondenza."],
["Il confronto con AVG nel WHERE è errato. Come lo correggi?","valore>(SELECT AVG(valore) FROM eventi)","AVG(valore)>valore","valore>AVG(*)","Calcola prima la media in una subquery."],
["Quale parentesi manca?","Una parentesi di chiusura dopo categorie","Una parentesi prima di WHERE","Nessuna","La subquery deve essere contenuta tra parentesi.","WHERE categoria_id IN (SELECT id FROM categorie"]
]],
cte:[
[
["Definisci una CTE chiamata attive.","WITH attive AS (SELECT * FROM consegne WHERE stato='attivo')","SELECT attive AS (FROM consegne)","WITH AS attive SELECT *","WITH nome AS (query) definisce la CTE."],
["Leggi una CTE attive già definita.","SELECT nome FROM attive","SELECT nome FROM WITH","SELECT attive FROM nome","La CTE si usa come fonte nel FROM."],
["Definisci due CTE nella stessa istruzione.","WITH a AS (SELECT 1), b AS (SELECT 2) SELECT * FROM a","WITH a AS (SELECT 1) WITH b AS (SELECT 2)","SELECT a AS (SELECT 1), b","Le definizioni sono separate da virgola."],
["Calcola i totali per categoria dentro totali.","WITH totali AS (SELECT categoria_id,SUM(quantita) AS totale FROM consegne GROUP BY categoria_id)","WITH totali AS (SELECT quantita FROM consegne)","WITH totali AS (SELECT COUNT(*) FROM consegne)","La CTE raggruppa e somma per categoria."],
["Filtra i risultati della CTE totali con totale>=7.","SELECT * FROM totali WHERE totale>=7","SELECT * FROM totali WHERE SUM(totale)>=7","SELECT * FROM consegne WHERE totale>=7","totale è già una colonna calcolata nella CTE."],
["Usa una CTE per leggere senza creare una tabella permanente.","WITH x AS (SELECT * FROM consegne) SELECT * FROM x","CREATE TABLE x AS SELECT * FROM consegne","INSERT INTO x SELECT * FROM consegne","WITH crea un risultato temporaneo alla query."]
],[
["Consegne: A attivo, B fermo, C attivo. Quali nomi restituisce?","A e C","A, B e C","Solo B","La CTE contiene solo i record attivi.","WITH attive AS (SELECT * FROM consegne WHERE stato='attivo')\nSELECT nome FROM attive"],
["La CTE x ha due righe. Quanto vale il conteggio esterno?","2","0","1","La query esterna legge le due righe della CTE.","SELECT COUNT(*) FROM x"],
["Totali: A=6, B=9, C=7. Quali categorie passano?","B e C","Solo B","A e C",">=7 include C.","SELECT categoria_id FROM totali WHERE totale>=7"],
["Dopo avere eseguito una query con WITH, la CTE resta come tabella permanente?","No","Sì","Solo con GROUP BY","La CTE vale per una singola istruzione."],
["La CTE produce solo nome e quantita. Quale colonna è disponibile nella query esterna?","quantita","stato","valore","La query esterna vede le colonne selezionate dalla CTE."],
["Una CTE vuota viene letta con COUNT(*). Quale valore restituisce?","0","NULL","1","COUNT(*) di un insieme vuoto vale 0."]
],[
["La query non definisce correttamente la CTE. Cosa manca?","AS","WHERE","ON","AS precede la query racchiusa tra parentesi.","WITH attive _____ (SELECT * FROM consegne) SELECT * FROM attive"],
["Quale sorgente va dopo FROM per leggere la CTE?","attive","WITH","SELECT","Il nome della CTE è una sorgente temporanea.","WITH attive AS (SELECT * FROM consegne) SELECT * FROM _____"],
["Due CTE sono scritte senza separatore. Cosa manca?","Virgola","Punto e virgola","AND","Le definizioni WITH sono separate da virgola."],
["L'istruzione termina subito dopo la definizione WITH. Cosa manca?","Una query finale che usi la CTE","Un CREATE TABLE","Un DROP TABLE","WITH deve essere seguito dall'istruzione che la usa."],
["La CTE seleziona nome, ma la query esterna chiede quantita. Come correggi?","Aggiungi quantita al SELECT interno","Aggiungi LIMIT 1","Rimuovi AS","La colonna deve essere esposta dalla CTE."],
["La query esterna legge consegne e non applica il prefiltraggio. Cambia:","FROM consegne in FROM attive","WHERE in HAVING","WITH in CREATE","Leggi la CTE che contiene il filtro."]
]],
window:[
[
["Numera tutte le righe dal valore maggiore.","ROW_NUMBER() OVER(ORDER BY valore DESC)","ROW_NUMBER() OVER(ORDER BY valore ASC)","COUNT(*)","ROW_NUMBER assegna numeri nella sequenza indicata."],
["Ricominci la numerazione per ogni categoria.","ROW_NUMBER() OVER(PARTITION BY categoria_id ORDER BY valore DESC)","ROW_NUMBER() OVER(ORDER BY categoria_id DESC)","ROW_NUMBER() GROUP BY categoria_id","PARTITION BY crea una numerazione separata."],
["Somma le quantità per categoria senza ridurre il numero di righe.","SUM(quantita) OVER(PARTITION BY categoria_id)","SUM(quantita) GROUP BY categoria_id","COUNT(*) OVER()","La funzione finestra mantiene le righe."],
["A parità di valore vuoi prima id più basso.","OVER(ORDER BY valore DESC,id ASC)","OVER(ORDER BY id ASC,valore DESC)","OVER(ORDER BY valore DESC)","id risolve i pareggi dopo il valore."],
["Calcola il totale di tutte le righe mantenendole.","SUM(quantita) OVER()","SUM(quantita)","COUNT(quantita) OVER()","OVER() usa l'intero insieme come finestra."],
["Assegna lo stesso posto ai valori a pari merito.","RANK() OVER(ORDER BY valore DESC)","ROW_NUMBER() OVER(ORDER BY valore DESC)","SUM(valore) OVER()","RANK assegna lo stesso rango ai pari."]
],[
["Valori 9, 7, 3. Qual è il numero di riga del valore 7?","2","1","3","Nell'ordine decrescente 7 è secondo.","ROW_NUMBER() OVER(ORDER BY valore DESC)"],
["Categoria A: 2 righe; B: 3 righe. Qual è il numero del primo record di B?","1","3","5","PARTITION BY fa ricominciare la numerazione."],
["Quantità della categoria A: 2 e 5. Quale totale appare su entrambe le righe A?","7","2 e 5","2","La somma di finestra si ripete per ogni riga A.","SUM(quantita) OVER(PARTITION BY categoria_id)"],
["Valori ordinati 10, 10, 5. Quali ranghi assegna RANK?","1, 1, 3","1, 2, 3","1, 1, 2","RANK condivide il rango e salta il successivo."],
["La tabella ha 5 righe. Quante righe restituisce ROW_NUMBER?","5","1","0","La finestra non riduce il numero di record."],
["Valori 3, 8, 2. Quale valore ottiene numero 1?","2","8","3","ASC numera dal valore più basso.","ROW_NUMBER() OVER(ORDER BY valore ASC)"]
],[
["Vuoi una numerazione per categoria ma è globale. Cosa manca?","PARTITION BY categoria_id","GROUP BY valore","WHERE categoria_id=NULL","PARTITION BY separa le finestre."],
["La funzione aggrega in una sola riga. Cosa serve per mantenere le righe?","SUM(quantita) OVER()","SUM(quantita)","GROUP BY categoria_id","OVER trasforma SUM in funzione finestra."],
["Il numero cambia tra righe con valore uguale. Come rendi l'ordine deterministico?","Aggiungi id a ORDER BY nella finestra","Usa GROUP BY","Elimina ORDER BY","Una seconda chiave risolve la parità."],
["Quale clausola manca dopo ROW_NUMBER()?","OVER","WHERE","HAVING","ROW_NUMBER richiede una finestra.","ROW_NUMBER() _____ (ORDER BY valore DESC)"],
["L'ordinamento della finestra garantisce anche l'ordine dell'output?","No, serve ORDER BY esterno","Sì, sempre","Solo con PARTITION BY","L'ordine della finestra è distinto dall'ordine del risultato."],
["Vuoi stesso rango per i pareggi, ma usi ROW_NUMBER. Cambia:","ROW_NUMBER in RANK","RANK in ROW_NUMBER","OVER in WHERE","RANK assegna lo stesso rango ai pari."]
]]
};
export function diverseSqlQuestions(mission:SqlMission,attempt:number):SqlQuestion[] {
 const banks=BANK[mission.id];if(!banks)throw Error("Missing SQL bank: "+mission.id);
 const concept: E[]=mission.concepts.map(([question,correct,wrong1,wrong2])=>[question,correct,wrong1,wrong2,"Risposta: "+correct+". "+mission.lesson]);
 const all=[concept,...banks],kinds:SqlQuestionKind[]=["concept","choose","read","debug"];
 const result:SqlQuestion[]=[];
 for(let i=0;i<5;i++)for(let j=0;j<4;j++){
  const group=(j+i+attempt)%4, bank=all[group];
  const [question,correct,wrong1,wrong2,explanation,code]=bank[(i+attempt*5+group)%bank.length];
  const raw=[correct,wrong1,wrong2],rotate=(i+group+attempt)%3,options=[...raw.slice(rotate),...raw.slice(0,rotate)];
  result.push({question,options,correctIndex:options.indexOf(correct),explanation,code,kind:kinds[group]});
 }
 return result;
}
