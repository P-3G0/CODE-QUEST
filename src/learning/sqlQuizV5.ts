import type {SqlMission,SqlQuestion} from "./sqlCurriculum";
import {sqlPuzzle} from "./quizPuzzles";

// Each exercise tests a specific missing or incorrect clause, not a shuffled
// copy of the same multiple-choice question. The two sets swap task roles.
type Clause=[goal:string,template:string,correct:string,wrong1:string,wrong2:string,why:string];
const CLAUSES:Record<string,Clause[]>={
 select:[
 ["Mostra solo nome e quantità.","___\nFROM @t","SELECT nome, quantita","SELECT *","SELECT nome","SELECT contiene precisamente le due colonne richieste."],
 ["Leggi i nomi dalla tabella dei reperti.","SELECT nome\n___","FROM @t","SELECT @t","FROM nome","FROM indica il nome della tabella, non la colonna."],
 ["Mostra id, poi nome.","SELECT ___\nFROM @t","id, nome","nome, id","id nome","La virgola separa le colonne; l'ordine è quello dell'elenco."],
 ["Leggi tutte le colonne.","SELECT ___\nFROM @t","*","nome","id, nome","L'asterisco rappresenta tutte le colonne della sorgente."],
 ["Mostra quantità prima del valore.","SELECT ___\nFROM @t","quantita, valore","valore, quantita","quantita","L'ordine delle colonne dipende dal SELECT, non dalla tabella."],
 ["Restituisci soltanto gli stati.","___\nFROM @t","SELECT stato","SELECT stato, nome","SELECT *","Basta una colonna: stato. Non serve selezionare informazioni aggiuntive."],
 ["Mostra id, valore e stato, in quest'ordine.","SELECT ___\nFROM @t","id, valore, stato","id, stato, valore","id, valore","Tre colonne separate da virgole, nell'ordine richiesto."],
 ["Restituisci il campo che contiene il nome.","SELECT ___\nFROM @t","nome","@t","id","Il nome del campo è nome; @t è il nome della tabella."]
 ],
 where:[
 ["Tieni le righe con quantità almeno 5.","SELECT id FROM @t\nWHERE ___","quantita >= 5","quantita > 5","quantita <= 5",">= comprende anche 5; > lo esclude."],
 ["Tieni solo le righe attive con quantità positiva.","SELECT id FROM @t\nWHERE stato = 'attivo' ___ quantita > 0","AND","OR","IS","AND richiede che entrambe le condizioni siano vere."],
 ["Tieni le righe con stato mancante.","SELECT id FROM @t\nWHERE stato ___","IS NULL","= NULL","IS NOT NULL","NULL non si confronta con =, si verifica con IS NULL."],
 ["Tieni le righe ferme oppure vuote.","SELECT id FROM @t\nWHERE stato = 'fermo' ___ quantita = 0","OR","AND","IS","OR include anche una riga che rispetta una sola delle due condizioni."],
 ["Tieni quantità da 2 a 6 comprese.","SELECT id FROM @t\nWHERE ___","quantita >= 2 AND quantita <= 6","quantita > 2 AND quantita < 6","quantita >= 2 OR quantita <= 6","Entrambi i limiti sono inclusi e devono valere insieme."],
 ["Tieni solo gli stati presenti.","SELECT id FROM @t\nWHERE stato ___","IS NOT NULL","IS NULL","<> NULL","IS NOT NULL esclude le righe con informazioni mancanti."],
 ["Tieni attivi o fermi, ma soltanto se quantità >= 3.","SELECT id FROM @t\nWHERE ___","(stato='attivo' OR stato='fermo') AND quantita>=3","stato='attivo' OR stato='fermo' AND quantita>=3","stato='attivo' AND stato='fermo'","Le parentesi fanno applicare la soglia a entrambi gli stati."],
 ["Tieni soltanto le righe con stato diverso da attivo e noto.","SELECT id FROM @t\nWHERE ___","stato <> 'attivo'","stato = 'attivo'","stato IS NULL","<> significa diverso; uno stato NULL non soddisfa il confronto."]
 ],
 order:[
 ["Mostra prima i valori maggiori.","SELECT valore FROM @t\nORDER BY valore ___","DESC","ASC","DISTINCT","DESC dispone i valori dal più grande al più piccolo."],
 ["Mostra al massimo tre id, dal più piccolo.","SELECT id FROM @t\nORDER BY id ASC\n___","LIMIT 3","LIMIT 0","DISTINCT 3","LIMIT restringe il risultato dopo averlo ordinato."],
 ["Mostra una volta sola ciascuno stato.","SELECT ___ FROM @t","DISTINCT stato","stato","DISTINCT stato, id","DISTINCT agisce sulla combinazione delle colonne selezionate."],
 ["Ordina i valori crescenti, usando id crescente nei pareggi.","SELECT id, valore FROM @t\nORDER BY ___","valore ASC, id ASC","id ASC, valore ASC","valore DESC, id ASC","La prima chiave stabilisce l'ordine principale; id risolve i pareggi."],
 ["Mostra il valore più basso.","SELECT valore FROM @t\n___\nLIMIT 1","ORDER BY valore ASC","ORDER BY valore DESC","ORDER BY id ASC","Si ordina per valore crescente prima di prendere la prima riga."],
 ["Mostra le prime due righe per valore decrescente.","SELECT id, valore FROM @t\nORDER BY valore DESC, id ASC\n___","LIMIT 2","LIMIT 1","LIMIT 3","LIMIT 2 consente al massimo due righe."],
 ["Ordina i nomi in ordine alfabetico crescente.","SELECT nome FROM @t\n___","ORDER BY nome ASC","ORDER BY nome DESC","ORDER BY id ASC","La colonna nome è la chiave e ASC indica l'ordine crescente."],
 ["Mostra categorie distinte ordinate per categoria.","SELECT DISTINCT categoria_id FROM @t\n___","ORDER BY categoria_id ASC","ORDER BY id ASC","LIMIT 1","DISTINCT elimina duplicati ma non garantisce di per sé l'ordine."]
 ],
 functions:[
 ["Calcola quantità per valore, chiamando il risultato totale.","SELECT ___ FROM @t","quantita * valore AS totale","quantita + valore AS totale","quantita * valore AS quantita","La moltiplicazione produce il totale; AS gli assegna il nome richiesto."],
 ["Mostra il nome in maiuscolo.","SELECT ___ FROM @t","UPPER(nome)","LOWER(nome)","LENGTH(nome)","UPPER trasforma le lettere in maiuscolo."],
 ["Mostra stato, con ignoto se manca.","SELECT ___ FROM @t","COALESCE(stato, 'ignoto')","COALESCE('ignoto', stato)","UPPER(stato)","COALESCE restituisce il primo argomento non NULL."],
 ["Mostra il numero di caratteri del nome.","SELECT ___ FROM @t","LENGTH(nome)","UPPER(nome)","LOWER(nome)","LENGTH misura la lunghezza della stringa."],
 ["Mostra valore raddoppiato con alias doppio.","SELECT ___ FROM @t","valore * 2 AS doppio","valore + 2 AS doppio","valore / 2 AS doppio","Moltiplicare per due raddoppia il valore, AS nomina il risultato."],
 ["Mostra nome in minuscolo.","SELECT ___ FROM @t","LOWER(nome)","UPPER(nome)","LENGTH(nome)","LOWER converte in minuscolo senza modificare la tabella."],
 ["Arrotonda il valore a una cifra decimale.","SELECT ___ FROM @t","ROUND(valore, 1)","ROUND(valore, 0)","ROUND(valore, 2)","Il secondo argomento di ROUND indica il numero di decimali."],
 ["Dai all'espressione valore + 1 il nome nuovo_valore.","SELECT valore + 1 ___ FROM @t","AS nuovo_valore","AS valore","AS nome","AS definisce l'intestazione della colonna calcolata."]
 ],
 groups:[
 ["Conta tutte le righe, anche con stato mancante.","SELECT ___ FROM @t","COUNT(*)","COUNT(stato)","SUM(quantita)","COUNT(*) conta le righe indipendentemente dai valori NULL."],
 ["Somma le quantità per categoria.","SELECT categoria_id, SUM(quantita) FROM @t\n___","GROUP BY categoria_id","GROUP BY quantita","ORDER BY categoria_id","GROUP BY forma un gruppo per categoria."],
 ["Calcola il valore medio.","SELECT ___ FROM @t","AVG(valore)","SUM(valore)","MAX(valore)","AVG calcola la media dei valori non NULL."],
 ["Mostra il valore massimo per stato.","SELECT stato, MAX(valore) FROM @t\n___","GROUP BY stato","GROUP BY valore","ORDER BY stato","L'aggregazione deve usare lo stato come chiave di gruppo."],
 ["Conta solo gli stati non NULL.","SELECT ___ FROM @t","COUNT(stato)","COUNT(*)","SUM(stato)","COUNT(colonna) ignora i valori NULL."],
 ["Mostra la quantità minima.","SELECT ___ FROM @t","MIN(quantita)","MAX(quantita)","AVG(quantita)","MIN restituisce il più piccolo valore non NULL."],
 ["Calcola il totale delle quantità.","SELECT ___ FROM @t","SUM(quantita)","COUNT(quantita)","AVG(quantita)","SUM somma i valori, COUNT conta le righe non NULL."],
 ["Conta le righe per stato, non per categoria.","SELECT stato, COUNT(*) FROM @t\n___","GROUP BY stato","GROUP BY categoria_id","GROUP BY id","Il campo di raggruppamento deve corrispondere alla categoria richiesta: stato."]
 ],
 having:[
 ["Conserva i gruppi con almeno tre righe.","SELECT categoria_id, COUNT(*) FROM @t\nGROUP BY categoria_id\n___","HAVING COUNT(*) >= 3","HAVING COUNT(*) > 3","WHERE COUNT(*) >= 3","HAVING filtra dopo il conteggio; >= include tre."],
 ["Prima seleziona le righe attive, poi raggruppa.","SELECT categoria_id, SUM(quantita) FROM @t\n___\nGROUP BY categoria_id","WHERE stato = 'attivo'","HAVING stato = 'attivo'","WHERE stato = 'fermo'","WHERE filtra le singole righe prima di formare i gruppi."],
 ["Tieni solo gruppi con somma maggiore di 8.","SELECT categoria_id, SUM(quantita) FROM @t\nGROUP BY categoria_id\n___","HAVING SUM(quantita) > 8","HAVING COUNT(*) > 8","HAVING SUM(quantita) >= 8","Si confronta la somma, e la soglia è esclusiva."],
 ["Tieni gruppi con media inferiore a 5.","SELECT stato, AVG(valore) FROM @t\nGROUP BY stato\n___","HAVING AVG(valore) < 5","HAVING SUM(valore) < 5","HAVING AVG(valore) > 5","HAVING confronta la media del gruppo con cinque."],
 ["Tieni le categorie con esattamente due righe.","SELECT categoria_id FROM @t\nGROUP BY categoria_id\n___","HAVING COUNT(*) = 2","HAVING COUNT(*) >= 2","HAVING COUNT(*) <> 2","= conserva soltanto i gruppi con conteggio identico alla soglia."],
 ["Escludi righe senza categoria prima di contare.","SELECT categoria_id, COUNT(*) FROM @t\n___\nGROUP BY categoria_id","WHERE categoria_id IS NOT NULL","WHERE categoria_id IS NULL","HAVING COUNT(*) > 0","La condizione riguarda le righe originali e quindi precede GROUP BY."],
 ["Conserva i gruppi con valore massimo almeno 10.","SELECT stato, MAX(valore) FROM @t\nGROUP BY stato\n___","HAVING MAX(valore) >= 10","HAVING MIN(valore) >= 10","HAVING MAX(valore) > 10","MAX misura il massimo; >= include dieci."],
 ["Tieni gruppi con somma uguale a 6.","SELECT stato, SUM(quantita) FROM @t\nGROUP BY stato\n___","HAVING SUM(quantita) = 6","HAVING COUNT(*) = 6","HAVING SUM(quantita) >= 6","La condizione deve riguardare la somma esatta, non il numero di righe."]
 ],
 inner:[
 ["Collega ogni record alla propria categoria.","SELECT t.id, c.nome FROM @t t\nINNER JOIN categorie c ON ___","t.categoria_id = c.id","t.id = c.id","t.categoria_id = t.id","ON collega la chiave esterna alla chiave della categoria."],
 ["Mostra id solo dei record con categoria esistente.","SELECT t.id FROM @t t\n___ categorie c ON t.categoria_id = c.id","INNER JOIN","LEFT JOIN","CROSS JOIN","INNER JOIN conserva soltanto le coppie che soddisfano ON."],
 ["Mostra il nome della categoria, non il nome del record.","SELECT ___ FROM @t t\nINNER JOIN categorie c ON t.categoria_id = c.id","c.nome","t.nome","t.id","L'alias c identifica la tabella categorie."],
 ["Mostra il nome del record senza ambiguità.","SELECT ___ FROM @t t\nINNER JOIN categorie c ON t.categoria_id=c.id","t.nome","c.nome","nome","Entrambe le tabelle hanno nome; t.nome identifica quella dei record."],
 ["Seleziona solo i record attivi dopo il collegamento.","SELECT t.id FROM @t t\nINNER JOIN categorie c ON t.categoria_id=c.id\n___","WHERE t.stato='attivo'","WHERE t.stato='fermo'","WHERE c.nome='attivo'","Il filtro sullo stato riguarda la tabella t."],
 ["Mostra nome categoria e quantità del record, in quest'ordine.","SELECT ___ FROM @t t\nINNER JOIN categorie c ON t.categoria_id=c.id","c.nome, t.quantita","t.nome, t.quantita","t.quantita, c.nome","Gli alias distinguono le colonne e SELECT fissa l'ordine."],
 ["Introduci la condizione che associa le due tabelle.","SELECT t.id,c.nome FROM @t t\nINNER JOIN categorie c ___ t.categoria_id=c.id","ON","HAVING","GROUP BY","ON specifica la condizione di associazione."],
 ["Leggi soltanto i record della categoria Alfa.","SELECT t.id FROM @t t\nINNER JOIN categorie c ON t.categoria_id=c.id\n___","WHERE c.nome='Alfa'","WHERE t.nome='Alfa'","WHERE c.id IS NULL","Il nome della categoria si legge da c.nome."]
 ],
 left:[
 ["Conserva tutti i record, anche senza categoria.","SELECT t.id, c.nome FROM @t t\n___ categorie c ON t.categoria_id=c.id","LEFT JOIN","INNER JOIN","CROSS JOIN","LEFT JOIN conserva tutte le righe della sorgente a sinistra."],
 ["Trova solo i record senza categoria corrispondente.","SELECT t.id FROM @t t\nLEFT JOIN categorie c ON t.categoria_id=c.id\n___","WHERE c.id IS NULL","WHERE c.id IS NOT NULL","WHERE t.id IS NULL","Le colonne della tabella destra sono NULL se non c'è corrispondenza."],
 ["Mostra tutte le categorie, anche se vuote.","SELECT c.nome, t.id FROM ___\nLEFT JOIN @t t ON t.categoria_id=c.id","categorie c","@t c","@t t","La tabella da conservare deve comparire a sinistra."],
 ["Mostra categorie senza record associati.","SELECT c.nome FROM categorie c\nLEFT JOIN @t t ON t.categoria_id=c.id\n___","WHERE t.id IS NULL","WHERE c.id IS NULL","WHERE t.id IS NOT NULL","t.id è NULL per la riga senza record corrispondente."],
 ["Conserva ogni categoria; associa soltanto record attivi.","SELECT c.nome,t.id FROM categorie c\nLEFT JOIN @t t ON t.categoria_id=c.id ___","AND t.stato='attivo'","WHERE t.stato='attivo'","AND t.stato='fermo'","Il filtro in ON limita le corrispondenze senza eliminare le categorie vuote."],
 ["Mostra tutti gli id con categoria, anche orfani.","SELECT t.id,c.nome FROM @t t\nLEFT JOIN categorie c ON ___","t.categoria_id=c.id","t.id=c.id","t.id=t.categoria_id","La chiave esterna è categoria_id; la chiave delle categorie è id."],
 ["Conta record associati per categoria, zero se vuota.","SELECT c.id, ___ FROM categorie c\nLEFT JOIN @t t ON t.categoria_id=c.id\nGROUP BY c.id","COUNT(t.id)","COUNT(*)","COUNT(c.id)","COUNT(t.id) ignora l'id NULL della riga senza corrispondenza."],
 ["Conserva i record orfani e quelli con categoria, mostrando soltanto l'id del record.","SELECT ___ FROM @t t\nLEFT JOIN categorie c ON t.categoria_id=c.id","t.id","c.id","c.nome","t.id è l'identificativo conservato anche quando la categoria manca."]
 ],
 case:[
 ["Classifica quantità almeno 5 come Alta, altrimenti Bassa.","SELECT CASE WHEN ___ THEN 'Alta' ELSE 'Bassa' END FROM @t","quantita >= 5","quantita > 5","quantita < 5","WHEN verifica la soglia inclusiva."],
 ["Mostra Assente per stato NULL, Presente altrimenti.","SELECT CASE WHEN ___ THEN 'Assente' ELSE 'Presente' END FROM @t","stato IS NULL","stato = NULL","stato IS NOT NULL","IS NULL verifica correttamente il valore mancante."],
 ["Chiudi l'espressione CASE.","SELECT CASE WHEN quantita>0 THEN 'Pieno' ELSE 'Vuoto' ___ FROM @t","END","FROM","WHEN","END chiude l'espressione CASE."],
 ["Assegna un risultato predefinito se nessuna condizione è vera.","SELECT CASE WHEN quantita>=5 THEN 'Alta' ___ 'Bassa' END FROM @t","ELSE","WHEN","THEN","ELSE è il ramo di riserva dell'espressione."],
 ["Assegna 1 alle righe attive, altrimenti 0.","SELECT CASE WHEN ___ THEN 1 ELSE 0 END FROM @t","stato='attivo'","stato='fermo'","stato IS NULL","Il flag deve valere 1 solo quando lo stato è attivo."],
 ["Definisci prima la fascia >= 10, poi >= 5.","SELECT CASE ___ ELSE 'C' END FROM @t","WHEN valore>=10 THEN 'A' WHEN valore>=5 THEN 'B'","WHEN valore>=5 THEN 'B' WHEN valore>=10 THEN 'A'","WHEN valore>=10 THEN 'B' WHEN valore>=5 THEN 'A'","CASE usa il primo WHEN vero; la fascia più restrittiva deve precedere quella più ampia."],
 ["Chiama la colonna calcolata priorita.","SELECT CASE WHEN quantita>3 THEN 'Alta' ELSE 'Bassa' END ___ FROM @t","AS priorita","AS quantita","AS nome","AS assegna il nome richiesto alla colonna del risultato."],
 ["Classifica zero come Vuoto e il resto come Pieno.","SELECT CASE WHEN ___ THEN 'Vuoto' ELSE 'Pieno' END FROM @t","quantita=0","quantita>0","quantita>=0","Soltanto il valore zero deve attivare il primo ramo."]
 ],
 subquery:[
 ["Mostra id con valore sopra la media.","SELECT id FROM @t\nWHERE valore > (___)","SELECT AVG(valore) FROM @t","SELECT MAX(valore) FROM @t","SELECT COUNT(*) FROM @t","La subquery deve restituire la media, un valore scalare."],
 ["Mostra id con quantità massima.","SELECT id FROM @t\nWHERE quantita = (___)","SELECT MAX(quantita) FROM @t","SELECT MIN(quantita) FROM @t","SELECT AVG(quantita) FROM @t","MAX restituisce la soglia massima; = include tutti i pareggi."],
 ["Mostra record con categoria presente nella tabella categorie.","SELECT id FROM @t\nWHERE categoria_id ___ (SELECT id FROM categorie)","IN","=","NOT IN","IN confronta il valore con tutti gli elementi dell'insieme."],
 ["Controlla se esiste una categoria collegata.","SELECT t.id FROM @t t\nWHERE ___ (SELECT 1 FROM categorie c WHERE c.id=t.categoria_id)","EXISTS","NOT EXISTS","IN","EXISTS verifica se la sottoquery restituisce almeno una riga."],
 ["Mostra record con quantità minima.","SELECT id FROM @t\nWHERE quantita = (___)","SELECT MIN(quantita) FROM @t","SELECT MAX(quantita) FROM @t","SELECT SUM(quantita) FROM @t","MIN trova il minimo; il confronto conserva eventuali pareggi."],
 ["Mostra categorie senza record associati.","SELECT c.id FROM categorie c\nWHERE ___ (SELECT 1 FROM @t t WHERE t.categoria_id=c.id)","NOT EXISTS","EXISTS","IN","NOT EXISTS è vero solo se la sottoquery non trova corrispondenze."],
 ["Mostra record con quantità sotto la media.","SELECT id FROM @t\nWHERE quantita ___ (SELECT AVG(quantita) FROM @t)","<",">","=","< seleziona solo le quantità strettamente inferiori alla media."],
 ["Collega la sottoquery al record esterno t.","SELECT t.id FROM @t t\nWHERE EXISTS (SELECT 1 FROM categorie c WHERE ___)","c.id=t.categoria_id","c.id=t.id","c.id=c.id","La condizione deve confrontare chiave della categoria e chiave esterna del record."]
 ],
 cte:[
 ["Definisci la CTE attivi con i record attivi.","WITH attivi ___ (SELECT * FROM @t WHERE stato='attivo')\nSELECT id FROM attivi","AS","FROM","WHERE","La sintassi è WITH nome AS (query), seguita dalla query esterna."],
 ["Leggi gli id dalla CTE già definita.","WITH attivi AS (SELECT * FROM @t WHERE stato='attivo')\nSELECT id FROM ___","attivi","@t","categorie","Usa il nome della CTE, altrimenti ignori il filtro interno."],
 ["Definisci due CTE separate.","WITH a AS (SELECT 1) ___ b AS (SELECT 2)\nSELECT * FROM b",",",";","AND","La virgola separa le definizioni nello stesso WITH."],
 ["Esponi nome e quantità dalla CTE.","WITH x AS (SELECT ___ FROM @t)\nSELECT nome, quantita FROM x","nome, quantita","nome","id, nome","La query esterna vede soltanto le colonne esposte dalla CTE."],
 ["Filtra le quantità maggiori di 4 dentro la CTE.","WITH grandi AS (SELECT * FROM @t ___)\nSELECT id FROM grandi","WHERE quantita > 4","WHERE quantita >= 4","WHERE quantita < 4","Il filtro interno definisce quali righe contiene grandi."],
 ["Conta le righe della CTE x.","WITH x AS (SELECT id FROM @t)\nSELECT ___ FROM x","COUNT(*)","SUM(id)","MAX(id)","COUNT(*) conta le righe disponibili nella CTE."],
 ["Filtra i totali già calcolati dalla CTE.","WITH totali AS (SELECT categoria_id,SUM(quantita) AS totale FROM @t GROUP BY categoria_id)\nSELECT categoria_id FROM totali ___","WHERE totale >= 5","WHERE SUM(totale) >= 5","HAVING SUM(totale) >= 5","totale è ormai una colonna della CTE; il WHERE esterno può leggerla."],
 ["Definisci la CTE mancanti per gli stati NULL.","WITH mancanti AS (SELECT id FROM @t WHERE ___)\nSELECT COUNT(*) FROM mancanti","stato IS NULL","stato = NULL","stato IS NOT NULL","IS NULL seleziona gli stati mancanti prima del conteggio."]
 ],
 window:[
 ["Numera i record per id crescente.","SELECT id, ROW_NUMBER() ___ (ORDER BY id ASC) FROM @t","OVER","GROUP BY","HAVING","OVER introduce la finestra, senza ridurre le righe."],
 ["Ricominci la numerazione per ogni categoria.","SELECT id, ROW_NUMBER() OVER (___ ORDER BY id ASC) FROM @t","PARTITION BY categoria_id","ORDER BY categoria_id","GROUP BY categoria_id","PARTITION BY crea una numerazione indipendente per categoria."],
 ["Mostra il totale quantità per categoria mantenendo le righe.","SELECT id, ___ FROM @t","SUM(quantita) OVER (PARTITION BY categoria_id)","SUM(quantita)","COUNT(*) OVER (PARTITION BY categoria_id)","La finestra calcola la somma del gruppo e la ripete su ogni riga."],
 ["Assegna lo stesso rango ai valori pari.","SELECT id, ___ OVER (ORDER BY valore DESC) FROM @t","RANK()","ROW_NUMBER()","SUM(valore)","RANK assegna lo stesso rango ai pari merito."],
 ["Mostra una numerazione deterministica per valore decrescente.","SELECT id, ROW_NUMBER() OVER (ORDER BY ___) FROM @t","valore DESC, id ASC","valore DESC","id ASC, valore DESC","id risolve i pareggi senza cambiare la chiave principale valore."],
 ["Mostra il totale complessivo su ogni riga.","SELECT id, SUM(quantita) ___ FROM @t","OVER ()","OVER (PARTITION BY categoria_id)","GROUP BY categoria_id","OVER () considera tutte le righe in un'unica finestra."],
 ["Ordina anche il risultato per id crescente.","SELECT id, ROW_NUMBER() OVER (ORDER BY valore DESC) FROM @t\n___","ORDER BY id ASC","ORDER BY valore DESC","LIMIT 1","L'ORDER BY esterno stabilisce l'ordine visibile, indipendentemente dalla finestra."],
 ["Calcola la media per stato mantenendo ogni record.","SELECT id, ___ FROM @t","AVG(valore) OVER (PARTITION BY stato)","SUM(valore) OVER (PARTITION BY stato)","AVG(valore) OVER ()","AVG calcola la media e PARTITION BY separa il calcolo per stato."]
 ]
};
const fill=(s:string,m:SqlMission)=>s.replaceAll("@t",m.table);
function make(question:string,options:[string,string,string],why:string,kind:SqlQuestion["kind"],seed:number,code?:string):SqlQuestion{
 const n=((seed%3)+3)%3,rotated=[...options.slice(n),...options.slice(0,n)];
 return {question,options:rotated,correctIndex:rotated.indexOf(options[0]),explanation:why,kind,code};
}
export function sqlClauseSolutions(m:SqlMission):string[]{
 return CLAUSES[m.id].map(([,template,correct])=>fill(template.replace("___",correct),m));
}
function clauseQuestion(m:SqlMission,attempt:number,i:number,debug:boolean):SqlQuestion{
 const idx=(i+(debug?4:0)+4*(attempt%2))%8;
 const [goal,template,correct,a,b,why]=CLAUSES[m.id][idx].map(s=>fill(s,m)) as Clause;
 const seed=attempt*7+i+(debug?1:0);
 if(!debug)return {...make(goal+"\nQuale parte manca nel punto ___?",[correct,a,b],why,"complete",seed,template),solutionCode:template.replace("___",correct)};
 // Replace the same well-defined part with a plausible wrong instruction.
 const faulty=attempt%4<2?a:b;
 return {...make(goal+"\nParte da correggere: "+faulty+"\nQuale sostituzione rispetta la richiesta?",[correct,a,b],why,"debug",seed,template.replace("___",faulty)),solutionCode:template.replace("___",correct)};
}

type Cell=string|number|null;
type Row={id:number;nome:string;categoria_id:number|null;quantita:number;valore:number;stato:string|null};
export type SqlReadCase={question:SqlQuestion;table:string;rows:Row[];categories:{id:number;nome:string}[];query:string;mode:"rows"|"columns"|"count"|"column-count";expected:string};
const show=(v:Cell)=>v===null?"NULL":String(v);
const result=(rows:Cell[][])=>rows.length?rows.map(r=>r.map(show).join(" | ")).join(", "):"Nessuna riga";
export function sqlReadCases(m:SqlMission,attempt:number):SqlReadCase[]{
 const shift=attempt%6,t=m.table;
 const a=2+attempt%7,b=a+3,c=a+1,d=0;
 const rows:Row[]=[
  {id:1,nome:m.names[shift],categoria_id:1,quantita:a,valore:a+4,stato:"attivo"},
  {id:2,nome:m.names[(shift+1)%6],categoria_id:1,quantita:b,valore:a+8,stato:"fermo"},
  {id:3,nome:m.names[(shift+2)%6],categoria_id:2,quantita:c,valore:a+8,stato:"attivo"},
  {id:4,nome:m.names[(shift+3)%6],categoria_id:null,quantita:d,valore:a+2,stato:null}
 ];
 const categories=[{id:1,nome:"Alfa"},{id:2,nome:"Beta"},{id:3,nome:"Gamma"}];
 const cases:SqlReadCase[]=[];
 const add=(ask:string,query:string,expected:string,others:string[],why:string,cols:(keyof Row)[],mode:SqlReadCase["mode"]="rows",withCats=false)=>{
   const data="Dati di esempio · "+t+"\n"+cols.join(" | ")+"\n"+rows.map(r=>cols.map(k=>show(r[k])).join(" | ")).join("\n")+(withCats?"\n\ncategorie\nid | nome\n1 | Alfa\n2 | Beta\n3 | Gamma":"");
   const opts=[...new Set([expected,...others,"Nessuna riga","NULL","0","4"])].slice(0,3) as [string,string,string];
   const q=make(data+"\n\n"+ask,opts,why,"read",attempt*5+cases.length,query);
   cases.push({question:q,table:t,rows,categories,query,mode,expected});
 };
 const ids=(...xs:number[])=>result(xs.map(x=>[x]));
 const num=String;
 switch(m.id){
 case "select":
  add("Quali colonne restituisce SELECT, nell'ordine indicato?","SELECT nome, quantita FROM "+t,"nome | quantita",["quantita | nome","id | nome | quantita"],"SELECT elenca prima nome e poi quantita, indipendentemente dall'ordine nella tabella.",["id","nome","quantita"],"columns");
  add("Quante righe ha il risultato, se la tabella contiene solo questi dati?","SELECT nome FROM "+t,"4",["1","3"],"SELECT sceglie una colonna, non riduce il numero di record. Nel campione ci sono quattro righe.",["id","nome"],"count");
  add("Quali intestazioni compaiono nel risultato?","SELECT valore, id, nome FROM "+t,"valore | id | nome",["id | nome | valore","valore | nome"],"L'ordine delle tre intestazioni segue esattamente il SELECT.",["id","nome","valore"],"columns");
  add("Quante colonne restituisce questa query?","SELECT id, stato FROM "+t,"2",["4","1"],"Le due colonne richieste sono id e stato. Le righe rimangono quattro.",["id","stato"],"column-count");
  break;
 case "where":
  add("Quali ID rimangono? (L’ordine non conta.)","SELECT id FROM "+t+"\nWHERE stato='attivo' AND quantita >= "+c,ids(3),[ids(1,3),ids(2,3)],"Solo la riga 3 è attiva e raggiunge "+c+". La riga 1 non raggiunge la soglia.",["id","stato","quantita"]);
  add("Quali ID sono selezionati dal filtro OR? (L’ordine non conta.)","SELECT id FROM "+t+"\nWHERE quantita=0 OR stato='fermo'",ids(2,4),[ids(2),ids(4)],"La riga 2 è ferma, la 4 è vuota: basta una condizione vera.",["id","stato","quantita"]);
  add("Quale ID contiene uno stato mancante?","SELECT id FROM "+t+"\nWHERE stato IS NULL",ids(4),[ids(1),ids(2,4)],"IS NULL trova la riga 4, nella quale lo stato non è disponibile.",["id","stato"]);
  add("Quante righe rispettano entrambi i limiti inclusivi?","SELECT id FROM "+t+"\nWHERE quantita >= "+a+" AND quantita <= "+c,"2",["1","3"],"Le quantità "+a+" e "+c+" rientrano nei limiti; "+b+" e 0 no.",["id","quantita"],"count");
  break;
 case "order":
  add("Quali sono i primi due ID per valore decrescente, poi per id crescente?","SELECT id FROM "+t+"\nORDER BY valore DESC,id ASC\nLIMIT 2",ids(2,3),[ids(3,2),ids(1,2)],"Le righe 2 e 3 sono a pari valore. id crescente fa precedere 2.",["id","valore"]);
  add("Quanti valori distinti sono presenti?","SELECT DISTINCT valore FROM "+t,"3",["4","2"],"Le righe 2 e 3 hanno lo stesso valore, quindi i valori distinti sono tre.",["id","valore"],"count");
  add("Quale valore viene restituito?","SELECT quantita FROM "+t+"\nORDER BY quantita ASC\nLIMIT 1","0",[num(a),num(b)],"La quantità minore è zero, quindi compare per prima.",["quantita"]);
  add("Qual è l'ordine degli ID?","SELECT id FROM "+t+"\nORDER BY quantita DESC",ids(2,3,1,4),[ids(1,2,3,4),ids(4,1,3,2)],"Si ordinano le quantità "+b+", "+c+", "+a+", 0 dal maggiore al minore.",["id","quantita"]);
  break;
 case "functions":
  add("Quale totale viene calcolato per il record 1?","SELECT quantita * valore AS totale FROM "+t+"\nWHERE id=1",num(a*(a+4)),[num(a+a+4),num(a+4)],"Il totale è "+a+" × "+(a+4)+" = "+a*(a+4)+".",["id","quantita","valore"]);
  add("Quale testo viene restituito per il record 4?","SELECT COALESCE(stato,'ignoto') FROM "+t+"\nWHERE id=4","ignoto",["NULL","fermo"],"Lo stato è NULL: COALESCE sceglie il secondo argomento, ignoto.",["id","stato"]);
  add("Quale risultato produce l'espressione per il record 2?","SELECT valore+2 FROM "+t+"\nWHERE id=2",num(a+10),[num(a+8),num((a+8)*2)],"Il valore "+(a+8)+" aumenta di due e diventa "+(a+10)+".",["id","valore"]);
  add("Quale intestazione viene assegnata alla colonna calcolata?","SELECT UPPER(nome) AS etichetta FROM "+t,"etichetta",["nome","UPPER(nome)"],"AS etichetta rinomina soltanto la colonna del risultato.",["nome"],"columns");
  break;
 case "groups":
  if(attempt%2){
   add("Quale conteggio restituisce COUNT(*)?","SELECT COUNT(*) FROM "+t,"4",["3","2"],"COUNT(*) conta tutte le quattro righe, anche quella con stato mancante.",["stato"]);
   add("Quante quantità sono diverse da NULL?","SELECT COUNT(quantita) FROM "+t,"4",["3","0"],"Zero è un numero valido e non è NULL: tutte e quattro le quantità vengono contate.",["quantita"]);
   add("Qual è il valore minimo?","SELECT MIN(valore) FROM "+t,num(a+2),[num(a+4),num(a+8)],"Il più piccolo dei valori disponibili è "+(a+2)+".",["valore"]);
   add("Quanti gruppi di stato si formano?","SELECT stato,COUNT(*) FROM "+t+"\nGROUP BY stato","3",["2","4"],"Attivo, fermo e NULL formano tre gruppi distinti.",["stato"],"count");
   break;
  }
  add("Quante righe vengono contate?","SELECT COUNT(stato) FROM "+t,"3",["4","1"],"COUNT(stato) ignora la riga 4, il cui stato è NULL.",["id","stato"]);
  add("Qual è la somma delle quantità di categoria 1?","SELECT SUM(quantita) FROM "+t+"\nWHERE categoria_id=1",num(a+b),[num(a+c),num(b)],"La categoria 1 contiene le righe 1 e 2: "+a+" + "+b+" = "+(a+b)+".",["categoria_id","quantita"]);
  add("Qual è il massimo delle quantità?","SELECT MAX(quantita) FROM "+t,num(b),[num(a),num(c)],"MAX confronta tutti i valori e restituisce "+b+".",["quantita"]);
  add("Quante righe produce il raggruppamento (incluso NULL)?","SELECT categoria_id, COUNT(*) FROM "+t+"\nGROUP BY categoria_id","3",["4","2"],"Si formano tre gruppi: categoria 1, categoria 2 e NULL.",["categoria_id"],"count");
  break;
 case "having":
  add("Quali categorie rimangono?","SELECT categoria_id FROM "+t+"\nGROUP BY categoria_id\nHAVING COUNT(*) >= 2","1",["2","NULL"],"Solo la categoria 1 contiene due record; gli altri gruppi ne hanno uno.",["categoria_id"]);
  add("Quali categorie note hanno somma quantità maggiore di "+b+"?","SELECT categoria_id FROM "+t+"\nWHERE categoria_id IS NOT NULL\nGROUP BY categoria_id\nHAVING SUM(quantita)>"+b,"1",["2","Nessuna riga"],"Il gruppo 1 somma "+(a+b)+", superiore a "+b+". Il gruppo 2 somma "+c+".",["categoria_id","quantita"]);
  add("Quante righe di risultato restano dopo il filtro di gruppo?","SELECT stato FROM "+t+"\nGROUP BY stato\nHAVING COUNT(*)=1","2",["1","3"],"I gruppi fermo e NULL hanno un record ciascuno; attivo ne ha due.",["stato"],"count");
  add("Quale stato ha somma quantità uguale a zero?","SELECT stato FROM "+t+"\nGROUP BY stato\nHAVING SUM(quantita)=0","NULL",["fermo","attivo"],"Il gruppo con stato NULL contiene solo la riga 4, che ha quantità zero.",["stato","quantita"]);
  break;
 case "inner":
  if(attempt%2){
   add("Quale categoria accompagna il record 1?","SELECT c.nome FROM "+t+" t\nINNER JOIN categorie c ON t.categoria_id=c.id\nWHERE t.id=1","Alfa",["Beta","Gamma"],"La categoria_id 1 del record 1 corrisponde ad Alfa.",["id","categoria_id"],"rows",true);
   add("Quanti record sono associati alla categoria Gamma?","SELECT t.id FROM "+t+" t\nINNER JOIN categorie c ON t.categoria_id=c.id\nWHERE c.nome='Gamma'","0",["1","3"],"Non esiste un record con categoria_id 3; INNER JOIN non crea righe senza match.",["id","categoria_id"],"count",true);
   add("Quale ID viene restituito per lo stato fermo?","SELECT t.id FROM "+t+" t\nINNER JOIN categorie c ON t.categoria_id=c.id\nWHERE t.stato='fermo'",ids(2),[ids(1),ids(4)],"Solo il record 2 è fermo e possiede una categoria.",["id","stato","categoria_id"],"rows",true);
   add("Quale categoria viene associata al record 2?","SELECT c.nome FROM "+t+" t\nINNER JOIN categorie c ON t.categoria_id=c.id\nWHERE t.id=2","Alfa",["Beta","Gamma"],"Il record 2 condivide il riferimento alla categoria 1 con il record 1.",["id","categoria_id"],"rows",true);
   break;
  }
  add("Quali ID hanno una categoria corrispondente?","SELECT t.id FROM "+t+" t\nINNER JOIN categorie c ON t.categoria_id=c.id\nORDER BY t.id",ids(1,2,3),[ids(1,2,3,4),ids(1,3)],"Le righe 1, 2 e 3 trovano una categoria; la 4 ha chiave NULL.",["id","categoria_id"],"rows",true);
  add("Quale nome di categoria accompagna il record 3?","SELECT c.nome FROM "+t+" t\nINNER JOIN categorie c ON t.categoria_id=c.id\nWHERE t.id=3","Beta",["Alfa","Gamma"],"La categoria_id 2 del record 3 corrisponde a Beta.",["id","categoria_id"],"rows",true);
  add("Quante righe restituisce il collegamento per categoria Alfa?","SELECT t.id FROM "+t+" t\nINNER JOIN categorie c ON t.categoria_id=c.id\nWHERE c.nome='Alfa'","2",["1","3"],"Alfa ha id 1 e due record collegati: 1 e 2.",["id","categoria_id"],"count",true);
  add("Quali ID attivi hanno una categoria associata?","SELECT t.id FROM "+t+" t\nINNER JOIN categorie c ON t.categoria_id=c.id\nWHERE t.stato='attivo'\nORDER BY t.id",ids(1,3),[ids(1,2),ids(2,4)],"Le righe 1 e 3 sono attive ed entrambe trovano una categoria.",["id","categoria_id","stato"],"rows",true);
  break;
 case "left":
  if(attempt%2){
   add("Quale valore viene mostrato per la categoria del record 4?","SELECT c.nome FROM "+t+" t\nLEFT JOIN categorie c ON t.categoria_id=c.id\nWHERE t.id=4","NULL",["Gamma","Nessuna riga"],"Il record 4 resta presente; la colonna c.nome vale NULL perché non ha una corrispondenza.",["id","categoria_id"],"rows",true);
   add("Quante righe restituisce LEFT JOIN partendo da tutte le categorie?","SELECT c.id,t.id FROM categorie c\nLEFT JOIN "+t+" t ON t.categoria_id=c.id","4",["3","2"],"Alfa produce due righe, Beta una, Gamma una riga senza record: in totale quattro.",["id","categoria_id"],"count",true);
   add("Quante righe ha Gamma se il filtro sugli attivi è in ON?","SELECT c.id,t.id FROM categorie c\nLEFT JOIN "+t+" t ON t.categoria_id=c.id AND t.stato='attivo'\nWHERE c.id=3","1",["0","2"],"Il filtro ON limita i match, ma Gamma resta come riga senza corrispondenze.",["id","categoria_id","stato"],"count",true);
   add("Quanti record associati ha la categoria Alfa?","SELECT COUNT(t.id) FROM categorie c\nLEFT JOIN "+t+" t ON t.categoria_id=c.id\nWHERE c.id=1","2",["1","0"],"I record 1 e 2 sono associati ad Alfa. COUNT(t.id) li conta entrambi.",["id","categoria_id"],"rows",true);
   break;
  }
  add("Quali ID compaiono dopo LEFT JOIN?","SELECT t.id FROM "+t+" t\nLEFT JOIN categorie c ON t.categoria_id=c.id\nORDER BY t.id",ids(1,2,3,4),[ids(1,2,3),ids(4)],"LEFT JOIN mantiene tutti i record a sinistra, compreso quello senza categoria.",["id","categoria_id"],"rows",true);
  add("Quale ID resta dopo aver filtrato le categorie mancanti?","SELECT t.id FROM "+t+" t\nLEFT JOIN categorie c ON t.categoria_id=c.id\nWHERE c.id IS NULL",ids(4),[ids(1),ids(3)],"c.id risulta NULL soltanto per il record 4.",["id","categoria_id"],"rows",true);
  add("Quale categoria non ha record associati?","SELECT c.nome FROM categorie c\nLEFT JOIN "+t+" t ON t.categoria_id=c.id\nWHERE t.id IS NULL","Gamma",["Beta","Alfa"],"Gamma ha id 3, non presente nelle chiavi esterne dei record.",["id","categoria_id"],"rows",true);
  add("Quanti record associati conta la categoria Gamma?","SELECT COUNT(t.id) FROM categorie c\nLEFT JOIN "+t+" t ON t.categoria_id=c.id\nWHERE c.id=3","0",["1","3"],"La riga Gamma è conservata con t.id NULL; COUNT(t.id) ignora quel NULL.",["id","categoria_id"],"rows",true);
  break;
 case "case":
  add("Quale classe viene assegnata alla riga 2?","SELECT CASE WHEN quantita >= "+b+" THEN 'Alta' ELSE 'Bassa' END FROM "+t+"\nWHERE id=2","Alta",["Bassa","NULL"],"La quantità è esattamente "+b+". >= include il valore uguale.",["id","quantita"]);
  add("Quale classe viene assegnata alla riga 4?","SELECT CASE WHEN stato IS NULL THEN 'Assente' ELSE 'Presente' END FROM "+t+"\nWHERE id=4","Assente",["Presente","NULL"],"Il primo WHEN è vero perché lo stato della riga 4 è NULL.",["id","stato"]);
  add("Quale fascia ottiene la riga 3?","SELECT CASE WHEN valore >= "+(a+8)+" THEN 'A' WHEN valore >= "+(a+4)+" THEN 'B' ELSE 'C' END FROM "+t+"\nWHERE id=3","A",["B","C"],"Il valore "+(a+8)+" soddisfa entrambi i confronti, ma CASE sceglie il primo WHEN vero.",["id","valore"]);
  add("Quale flag viene assegnato alla riga 4?","SELECT CASE WHEN quantita>0 THEN 1 ELSE 0 END FROM "+t+"\nWHERE id=4","0",["1","NULL"],"La quantità 0 non è positiva, quindi si usa ELSE 0.",["id","quantita"]);
  break;
 case "subquery":
  if(attempt%2){
   add("Quale ID ha il valore minimo?","SELECT id FROM "+t+"\nWHERE valore = (SELECT MIN(valore) FROM "+t+")",ids(4),[ids(1),ids(2)],"Il valore minimo "+(a+2)+" appartiene al record 4.",["id","valore"]);
   add("Quale ID ha la quantità massima?","SELECT id FROM "+t+"\nWHERE quantita = (SELECT MAX(quantita) FROM "+t+")",ids(2),[ids(1),ids(3)],"La quantità massima "+b+" appartiene soltanto al record 2.",["id","quantita"]);
   add("Quali categorie hanno almeno un record associato?","SELECT c.nome FROM categorie c\nWHERE EXISTS (SELECT 1 FROM "+t+" t WHERE t.categoria_id=c.id)\nORDER BY c.id","Alfa, Beta",["Alfa, Beta, Gamma","Gamma"],"EXISTS è vero per Alfa e Beta, falso per Gamma.",["id","categoria_id"],"rows",true);
   add("Quale ID non trova una categoria esistente?","SELECT t.id FROM "+t+" t\nWHERE NOT EXISTS (SELECT 1 FROM categorie c WHERE c.id=t.categoria_id)",ids(4),[ids(1),ids(2,3)],"La sottoquery non trova una categoria per il record 4, la cui chiave esterna è NULL.",["id","categoria_id"],"rows",true);
   break;
  }
  add("Quali ID hanno il valore massimo?","SELECT id FROM "+t+"\nWHERE valore = (SELECT MAX(valore) FROM "+t+")\nORDER BY id",ids(2,3),[ids(2),ids(3,4)],"Il massimo è "+(a+8)+" e compare in due righe. = conserva entrambi i pareggi.",["id","valore"]);
  add("Quale ID ha la quantità minima?","SELECT id FROM "+t+"\nWHERE quantita = (SELECT MIN(quantita) FROM "+t+")",ids(4),[ids(1),ids(2)],"La subquery restituisce 0, presente soltanto nel record 4.",["id","quantita"]);
  add("Quali record appartengono a categorie esistenti?","SELECT id FROM "+t+"\nWHERE categoria_id IN (SELECT id FROM categorie)\nORDER BY id",ids(1,2,3),[ids(1,2,3,4),ids(4)],"L'insieme delle categorie contiene 1, 2 e 3. NULL non corrisponde a nessuna.",["id","categoria_id"],"rows",true);
  add("Quale categoria non ha corrispondenze?","SELECT c.nome FROM categorie c\nWHERE NOT EXISTS (SELECT 1 FROM "+t+" t WHERE t.categoria_id=c.id)","Gamma",["Alfa","Beta"],"La sottoquery correlata non trova righe con categoria_id 3.",["id","categoria_id"],"rows",true);
  break;
 case "cte":
  add("Quali ID contiene la CTE attivi?","WITH attivi AS (SELECT id FROM "+t+" WHERE stato='attivo')\nSELECT id FROM attivi ORDER BY id",ids(1,3),[ids(2,4),ids(1,2,3)],"Il filtro interno conserva 1 e 3, poi la query esterna legge la CTE.",["id","stato"]);
  add("Quante righe rimangono nella CTE grandi?","WITH grandi AS (SELECT id FROM "+t+" WHERE quantita >= "+c+")\nSELECT COUNT(*) FROM grandi","2",["1","3"],"Le quantità "+b+" e "+c+" raggiungono la soglia. COUNT(*) conta due righe.",["id","quantita"]);
  add("Quale categoria nota supera la soglia di somma "+b+"?","WITH totali AS (SELECT categoria_id,SUM(quantita) AS totale FROM "+t+" WHERE categoria_id IS NOT NULL GROUP BY categoria_id)\nSELECT categoria_id FROM totali WHERE totale>"+b,"1",["2","Nessuna riga"],"La CTE calcola le somme "+(a+b)+" e "+c+"; soltanto la prima supera la soglia.",["categoria_id","quantita"]);
  add("Quale ID viene letto dalla CTE mancanti?","WITH mancanti AS (SELECT id FROM "+t+" WHERE stato IS NULL)\nSELECT id FROM mancanti",ids(4),[ids(2),ids(1,3)],"La CTE seleziona il record con stato NULL, quindi l'output è 4.",["id","stato"]);
  break;
 case "window":
  add("Qual è la sequenza degli ID ordinati per ROW_NUMBER?","SELECT id FROM "+t+"\nORDER BY ROW_NUMBER() OVER (ORDER BY valore DESC,id ASC)",ids(2,3,1,4),[ids(3,2,1,4),ids(1,2,3,4)],"I valori maggiori sono quelli di 2 e 3; id crescente risolve il pareggio.",["id","valore"]);
  add("Quali ranghi compaiono in ordine di id?","SELECT RANK() OVER (ORDER BY valore DESC) FROM "+t+"\nORDER BY id",ids(3,1,1,4),[ids(2,1,1,3),ids(3,1,2,4)],"Le righe 2 e 3 condividono il rango 1, poi si salta al rango 3.",["id","valore"]);
  add("Quale somma di finestra appare per la categoria 1?","SELECT DISTINCT SUM(quantita) OVER (PARTITION BY categoria_id) FROM "+t+"\nWHERE categoria_id=1",num(a+b),[num(a),num(b)],"La partizione 1 somma "+a+" + "+b+". Ogni record del gruppo riceve la stessa somma.",["categoria_id","quantita"]);
  add("Quante righe produce la funzione finestra?","SELECT ROW_NUMBER() OVER (PARTITION BY categoria_id ORDER BY id) FROM "+t,"4",["3","1"],"La finestra non riduce il numero delle righe, a differenza di GROUP BY.",["id","categoria_id"],"count");
  break;
 }
 return cases;
}

export function revisedSqlQuestions(m:SqlMission,attempt:number,prior:SqlQuestion[]):SqlQuestion[]{
 const concepts=prior.filter(q=>q.kind==="concept");
 const reads=sqlReadCases(m,attempt).map(x=>x.question);
 const items:SqlQuestion[]=[];
 for(let i=0;i<4;i++){
   // Four rounds, each with a concept, a read, completion, debug, and puzzle.
   // Preserve the familiar progression but switch the conceptual order per attempt.
   const theory=concepts[(i+attempt)%concepts.length];
   const batch=[theory,reads[i],clauseQuestion(m,attempt,i,false),clauseQuestion(m,attempt,i,true)];
   const rotation=(i+attempt)%4;
   items.push(...batch.slice(rotation),...batch.slice(0,rotation),sqlPuzzle(m,attempt,i));
 }
 return items;
}
