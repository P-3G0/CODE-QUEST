import { ConceptCode, ExerciseBrief } from "./TeachingContent";
import { conditionThreshold, discountThreshold, type Topic } from "./conditions";
import { cycleBatch } from "./cycles";
import { money, productTotal, type MissionVariant } from "./missionVariants";

type Props={topic:Topic;run:number;variant:MissionVariant};

export function GuidedExercise({topic,run,variant}:Props) {
  if(topic==="cycles") return <ExerciseBrief title="Conta il lotto" objective="Esegui il ciclo guidato per verificare quanti pezzi contiene il lotto."
    variables={[{name:"lotto",source:"fixed",description:"Numero iniziale di pezzi: "+cycleBatch(run)+". Il codice guidato contiene già il valore."},{name:"contati",source:"create",description:"Contatore inizializzato a zero nel codice guidato."},{name:"numero",source:"create",description:"Indice utilizzato dal ciclo for."}]}
    data={[<>Lotto iniziale: <strong>{cycleBatch(run)} pezzi</strong>.</>,<>Contatore: <ConceptCode>contati = 0</ConceptCode>.</>]}
    steps={[<>Ricomponi le istruzioni del ciclo, rispettando i rientri.</>,<>Esegui il ciclo <ConceptCode>for</ConceptCode> e osserva il risultato.</>,<>Modifica il numero di pezzi per sperimentare, anche con un lotto vuoto.</>]}
    output={<>Un solo numero. Con i dati iniziali: <strong>{cycleBatch(run)}</strong>.</>}
    checks={[<>Per superare il laboratorio ripristina il lotto iniziale.</>,<>Usa <ConceptCode>for</ConceptCode>, <ConceptCode>range</ConceptCode> e <ConceptCode>print()</ConceptCode>.</>]}/>;
  if(topic==="conditions") return <ExerciseBrief title="Riordino automatico" objective="Osserva come la condizione decide se ordinare nuovi pezzi di ricambio."
    variables={[{name:"scorta",source:"fixed",description:"Quantità iniziale nel codice guidato: "+(conditionThreshold(run)-1)+". Puoi cambiarla per provare le alternative."},{name:"soglia",source:"fixed",description:"Limite di riordino: "+conditionThreshold(run)+". Il codice usa direttamente il valore numerico."}]}
    data={[<>Scorta: <strong>{conditionThreshold(run)-1} pezzi di ricambio</strong>.</>,<>Soglia di riordino: <strong>{conditionThreshold(run)}</strong>.</>]}
    steps={[<>Ricomponi la condizione e i suoi due rami.</>,<>Se la scorta è inferiore alla soglia, stampa <ConceptCode>RIORDINA</ConceptCode>.</>,<>Altrimenti stampa <ConceptCode>OK</ConceptCode>.</>,<>Prova a cambiare la scorta e osserva entrambi i rami.</>]}
    output={<>Con i dati iniziali: <ConceptCode>RIORDINA</ConceptCode>.</>}
    checks={[<>Ripristina la scorta iniziale per completare il laboratorio.</>,<>Mantieni i blocchi <ConceptCode>if</ConceptCode> ed <ConceptCode>else</ConceptCode>.</>]}/>;
  const p=variant.guided;
  return <ExerciseBrief title="Calcola il totale" objective="Calcola la spesa di Lucia ricomponendo le istruzioni del programma."
    variables={[{name:"prodotto",source:"fixed",description:"Nome del prodotto nel codice guidato: "+p.name},{name:"prezzo",source:"fixed",description:"Prezzo unitario iniziale: "+p.price},{name:"quantita",source:"fixed",description:"Quantità iniziale: "+p.qty},{name:"totale",source:"create",description:"Risultato da calcolare nel codice guidato."}]}
    data={[<>Prodotto: <strong>{p.label}</strong>.</>,<>Prezzo unitario: <strong>€{money(p.price)}</strong> (<ConceptCode>float</ConceptCode>).</>,<>Quantità: <strong>{p.qty}</strong> (<ConceptCode>int</ConceptCode>).</>]}
    steps={[<>Individua le variabili che contengono i dati.</>,<>Osserva come <ConceptCode>*</ConceptCode> moltiplica prezzo e quantità.</>,<>Esegui <ConceptCode>print()</ConceptCode> e verifica il valore.</>]}
    output={<>Il totale numerico. Con i dati iniziali: <strong>€{money(productTotal(p))}</strong> (in console solo il numero, con il punto decimale).</>}
    checks={[<>Puoi cambiare i valori e sperimentare.</>,<>Ripristina i dati iniziali per completare il laboratorio.</>]}/>;
}

export function AutonomousExercise({topic,run,variant}:Props) {
  if(topic==="cycles") return <ExerciseBrief title="Numeri di serie" objective="Scrivi un programma che sommi i numeri identificativi di tutti i pezzi del lotto."
    variables={[{name:"lotto",source:"system",description:"Numero di pezzi fornito dal sistema (int). Non assegnarlo."},{name:"totale",source:"create",description:"Somma progressiva, da inizializzare a zero."},{name:"i",source:"create",description:"Numero identificativo elaborato dal ciclo."}]}
    data={[<><ConceptCode>lotto</ConceptCode> — intero non negativo (<ConceptCode>int</ConceptCode>) già fornito dal sistema.</>]}
    steps={[<>Inizializza un accumulatore.</>,<>Usa un ciclo <ConceptCode>for</ConceptCode> con <ConceptCode>range</ConceptCode> da 1 a lotto incluso.</>,<>Aggiungi ogni numero alla somma.</>,<>Stampa il totale fuori dal ciclo con <ConceptCode>print()</ConceptCode>.</>]}
    output={<>Un solo numero. Per un lotto vuoto, il risultato deve essere <ConceptCode>0</ConceptCode>.</>}
    checks={[<><strong>Non assegnare</strong> un valore a <ConceptCode>lotto</ConceptCode>.</>,<>Il sistema prova il programma con 4 lotti diversi.</>,<>Devono riuscire tutti e quattro i casi.</>]}/>;
  if(topic==="conditions") return <ExerciseBrief title="Il magazzino intelligente" objective="Scrivi una regola che decida se riordinare i pezzi di ricambio."
    variables={[{name:"quantita",source:"system",description:"Quantità di pezzi in magazzino (int). Il gioco cambia questo valore per ogni test. Non assegnarlo nel codice."},{name:"soglia",source:"fixed",description:"Limite di riordino: "+conditionThreshold(run)+". Puoi usare il numero direttamente oppure creare una variabile soglia."}]}
    data={[<><ConceptCode>quantita</ConceptCode> — valore già fornito dal sistema.</>,<>Soglia di riordino: <strong>{conditionThreshold(run)}</strong>.</>]}
    steps={[<>Usa <ConceptCode>if</ConceptCode> per verificare se <ConceptCode>quantita</ConceptCode> è inferiore alla soglia. Confronta la variabile che cambia con il limite fisso.</>,<>Se la condizione è vera, stampa <ConceptCode>RIORDINA</ConceptCode>.</>,<>Con <ConceptCode>else</ConceptCode> stampa <ConceptCode>OK</ConceptCode> negli altri casi.</>]}
    output={<>Un solo esito, esattamente <ConceptCode>RIORDINA</ConceptCode> oppure <ConceptCode>OK</ConceptCode>.</>}
    checks={[<><strong>Non assegnare</strong> un valore a <ConceptCode>quantita</ConceptCode>.</>,<>Il sistema verifica 4 quantità, inclusa quella uguale alla soglia.</>,<>Tutti i casi devono riuscire.</>]}/>;
  const p=variant.bakery;
  return <ExerciseBrief title="Il cartellino del reparto" objective="Scrivi da zero un programma che calcoli il costo complessivo del prodotto."
    variables={[{name:"prezzo",source:"create",description:"Prezzo unitario (float): "+p.price},{name:"quantita",source:"create",description:"Numero di pezzi (int): "+p.qty},{name:"totale",source:"create",description:"Risultato della moltiplicazione."}]}
    data={[<>Prodotto: <strong>{p.label}</strong>.</>,<>Prezzo unitario: <strong>€{money(p.price)}</strong> (<ConceptCode>float</ConceptCode>).</>,<>Quantità: <strong>{p.qty}</strong> (<ConceptCode>int</ConceptCode>).</>]}
    steps={[<>Assegna il prezzo e la quantità a due variabili.</>,<>Calcola il costo complessivo con una moltiplicazione <ConceptCode>*</ConceptCode>.</>,<>Salva il risultato in una terza variabile.</>,<>Stampa il risultato con <ConceptCode>print()</ConceptCode>.</>]}
    output={<>Un solo numero: il costo complessivo. Non scrivere simboli di valuta o altro testo.</>}
    checks={[<>Usa il <strong>punto</strong> per i decimali in Python.</>,<>Il programma deve contenere almeno 3 assegnazioni, la moltiplicazione e la stampa.</>,<>Il totale calcolato deve essere corretto.</>]}/>;
}

export function MiniBossExercise({topic,run,variant}:Props) {
  if(topic==="cycles") return <ExerciseBrief title="Il lotto delle piante storte" objective="Conta quanti pezzi difettosi ci sono nel lotto."
    variables={[{name:"lotto",source:"system",description:"Numero totale di pezzi."},{name:"passo",source:"system",description:"Intervallo fra i pezzi difettosi."},{name:"conta",source:"create",description:"Contatore dei difetti."}]}
    data={[<><ConceptCode>lotto</ConceptCode> — numero di pezzi (<ConceptCode>int</ConceptCode> non negativo).</>,<><ConceptCode>passo</ConceptCode> — distanza tra i difetti (<ConceptCode>int</ConceptCode> positivo).</>,<>Entrambi i valori sono forniti dal sistema.</>]}
    steps={[<>Numera le posizioni da 1 a lotto incluso.</>,<>Usa <ConceptCode>for</ConceptCode> e <ConceptCode>range</ConceptCode> per visitarle.</>,<>Con <ConceptCode>if</ConceptCode> e l'operatore <ConceptCode>%</ConceptCode> individua i multipli di passo.</>,<>Conta soltanto i pezzi difettosi e stampa il conteggio finale.</>]}
    output={<>Un solo numero: il conteggio dei difetti.</>}
    checks={[<><strong>Non assegnare</strong> lotto o passo.</>,<>Il sistema esegue 6 casi, compreso il lotto vuoto.</>,<>Tutti e sei devono riuscire.</>]}/>;
  if(topic==="conditions") return <ExerciseBrief title="Le spedizioni degli sconti impossibili" objective="Ripristina le regole del capo magazzino per applicare lo sconto."
    variables={[{name:"totale",source:"system",description:"Importo dell’ordine, fornito dal gioco."},{name:"tessera",source:"system",description:"Validità della tessera (bool), fornita dal gioco."},{name:"soglia",source:"fixed",description:"Soglia dello sconto: "+discountThreshold(run)+". Puoi indicarla direttamente oppure creare una variabile."}]}
    data={[<><ConceptCode>totale</ConceptCode> — importo dell'ordine (numero).</>,<><ConceptCode>tessera</ConceptCode> — tessera cliente valida o no (<ConceptCode>bool</ConceptCode>).</>,<>Soglia di sconto: <strong>€{discountThreshold(run)}</strong>.</>]}
    steps={[<>Se il totale è negativo, stampa <ConceptCode>ERRORE</ConceptCode>.</>,<>Altrimenti, se il totale raggiunge almeno la soglia e la tessera è valida, stampa <ConceptCode>SCONTO</ConceptCode>.</>,<>Negli altri casi stampa <ConceptCode>NORMALE</ConceptCode>.</>]}
    output={<>Un solo testo, esattamente <ConceptCode>ERRORE</ConceptCode>, <ConceptCode>SCONTO</ConceptCode> o <ConceptCode>NORMALE</ConceptCode>.</>}
    checks={[<>Il sistema fornisce i dati. <strong>Non assegnarli nel codice.</strong></>,<>Usa <ConceptCode>if</ConceptCode>, <ConceptCode>elif</ConceptCode>, <ConceptCode>else</ConceptCode> e <ConceptCode>and</ConceptCode>.</>,<>Supera tutte le 6 combinazioni.</>]}/>;
  const [a,b]=variant.boss;
  return <ExerciseBrief title="La spesa fuori controllo" objective="Calcola il totale dello scontrino con due prodotti."
    variables={[{name:"prezzo1",source:"create",description:"Prezzo unitario del primo prodotto: "+a.price},{name:"quantita1",source:"create",description:"Quantità del primo prodotto: "+a.qty},{name:"prezzo2",source:"create",description:"Prezzo unitario del secondo prodotto: "+b.price},{name:"quantita2",source:"create",description:"Quantità del secondo prodotto: "+b.qty},{name:"parziale1",source:"create",description:"Subtotale del primo prodotto."},{name:"parziale2",source:"create",description:"Subtotale del secondo prodotto."},{name:"totale",source:"create",description:"Somma dei due subtotali."}]}
    data={[<><strong>{a.label}</strong> — {a.qty} pezzi × €{money(a.price)} l'uno.</>,<><strong>{b.label}</strong> — {b.qty} pezzi × €{money(b.price)} l'uno.</>]}
    steps={[<>Definisci le variabili per prezzi e quantità di entrambi i prodotti.</>,<>Calcola separatamente il subtotale di ciascun prodotto con <ConceptCode>*</ConceptCode>.</>,<>Somma i due subtotali con <ConceptCode>+</ConceptCode>.</>,<>Stampa il totale con <ConceptCode>print()</ConceptCode>.</>]}
    output={<>Un solo numero: l'importo complessivo della spesa, senza simboli o testo.</>}
    checks={[<>Usa il punto per i valori decimali.</>,<>Il programma deve includere le assegnazioni, moltiplicazioni, somma e stampa.</>,<>Il totale deve corrispondere allo scontrino.</>]}/>;
}

export function FinalBossExercise() {
  return <ExerciseBrief title="Il programma definitivo" objective="Il terminale centrale deve verificare gli ordini dei manichini e calcolare gli sconti."
    variables={[{name:"prezzo",source:"system",description:"Prezzo unitario (int)."},{name:"quantita",source:"system",description:"Numero di manichini (int)."},{name:"tessera",source:"system",description:"Validità tessera (bool)."},{name:"totale",source:"create",description:"Importo dell'ordine da calcolare."}]}
    data={[<><ConceptCode>prezzo</ConceptCode> — prezzo unitario (<ConceptCode>int</ConceptCode>).</>,<><ConceptCode>quantita</ConceptCode> — numero di manichini (<ConceptCode>int</ConceptCode>).</>,<><ConceptCode>tessera</ConceptCode> — tessera fedeltà (<ConceptCode>bool</ConceptCode>).</>,<>Soglia: <strong>20</strong>. Sconto fisso: <strong>3</strong>.</>]}
    steps={[<>Se il prezzo è negativo oppure la quantità è minore o uguale a zero, stampa <ConceptCode>ERRORE</ConceptCode>.</>,<>Altrimenti calcola il totale moltiplicando il prezzo per la quantità.</>,<>Se il totale è almeno 20 e la tessera è vera, sottrai 3.</>,<>Stampa il totale finale.</>]}
    output={<>Per ogni ordine, una sola riga: <ConceptCode>ERRORE</ConceptCode> oppure il totale numerico.</>}
    checks={[<>Il sistema fornisce i tre dati. <strong>Non assegnarli.</strong></>,<>Usa la moltiplicazione, <ConceptCode>if</ConceptCode>, <ConceptCode>else</ConceptCode>, <ConceptCode>and</ConceptCode> e <ConceptCode>print()</ConceptCode>.</>,<>Devono riuscire tutti gli 8 casi, inclusi quelli al limite.</>]}/>;
}


