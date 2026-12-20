// The teaching content is shared by the live lesson and read-only review.
import { ConceptCode, DataTypes, TeachingBlock } from "./TeachingContent";
import { MISSION_SCENARIOS } from "./missionContract";
import { getMissionVariant, money, type MissionVariant } from "./missionVariants";
export function MissionBriefing({variant = getMissionVariant(0), characterName = "Il Nerd"}: {variant?: MissionVariant; characterName?: string}) {
  return <>
    <div className="boss-label">BRIEFING · INGRESSO</div>
    <h3>{MISSION_SCENARIOS.variables.title}</h3>
    <div className="briefing-dialogue">
      <span className="speaker-name">{MISSION_SCENARIOS.variables.presenter.name}</span>
      <blockquote>«Aiutami, per favore! Ho preso {variant.guided.qty} {variant.guided.label} da €{money(variant.guided.price)} l'una, ma sullo scontrino compare soltanto il prezzo di una. La cassa non tiene conto della quantità! E se sbagliasse anche il resto della spesa?»</blockquote>
    </div>
    <div className="briefing-dialogue nerd-dialogue">
      <span className="speaker-name">{characterName}</span>
      <blockquote>«Ci penso io! Devo capire come conservare i dati dei prodotti e far calcolare il totale al programma.»</blockquote>
    </div>
    <div className="mission-callout"><strong>Missione</strong><ul className="teaching-points"><li>Memorizza prodotto, prezzo e quantità con le variabili.</li><li>Verifica i calcoli nei reparti.</li><li>Ripristina il funzionamento della cassa.</li></ul></div>
  </>;
}

export function VariablesLesson() {
  return <div className="teaching-lesson">
    <h3>Lezione: che cos'è una variabile?</h3>
    <p className="lesson-intro">Una variabile è un nome associato a un valore. Pensa all'etichetta di una cassetta: ti aiuta a sapere che cosa contiene.</p>
    <TeachingBlock title="I 4 tipi di dato">
      <DataTypes/>
    </TeachingBlock>
    <TeachingBlock title="Dare un nome a una variabile">
      <ul className="teaching-points">
        <li><strong>Valido:</strong> <ConceptCode>prezzo_prodotto</ConceptCode> oppure <ConceptCode>prezzo2</ConceptCode>.</li>
        <li><strong>Non valido:</strong> <ConceptCode>2prezzo</ConceptCode>, <ConceptCode>prezzo prodotto</ConceptCode> o <ConceptCode>prezzo-prodotto</ConceptCode>.</li>
        <li>Usa lettere e underscore. Le cifre sono ammesse, ma non all'inizio.</li>
      </ul>
    </TeachingBlock>
    <TeachingBlock title="Assegnazione e confronto">
      <ul className="teaching-points">
        <li><ConceptCode>=</ConceptCode> assegna un valore: <ConceptCode>prezzo = 2.50</ConceptCode>.</li>
        <li><ConceptCode>==</ConceptCode> confronta due valori: <ConceptCode>prezzo == 2.50</ConceptCode> restituisce <ConceptCode>True</ConceptCode>.</li>
      </ul>
    </TeachingBlock>
    <TeachingBlock title="Leggere i valori con print()">
      <pre className="lesson-code"><code>{'prezzo = 2.50\nprint(prezzo)    # 2.5\nprint("prezzo")  # prezzo'}</code></pre>
      <ul className="teaching-points">
        <li><ConceptCode>print(prezzo)</ConceptCode> mostra il <strong>valore della variabile</strong>.</li>
        <li><ConceptCode>print("prezzo")</ConceptCode> mostra il <strong>testo</strong> prezzo.</li>
      </ul>
    </TeachingBlock>
    <TeachingBlock title="Fare calcoli">
      <ul className="teaching-points">
        <li><ConceptCode>+</ConceptCode> somma: <ConceptCode>6 + 2</ConceptCode> → <strong>8</strong>.</li>
        <li><ConceptCode>-</ConceptCode> sottrae: <ConceptCode>10 - 2</ConceptCode> → <strong>8</strong>.</li>
        <li><ConceptCode>*</ConceptCode> moltiplica: <ConceptCode>2 * 3</ConceptCode> → <strong>6</strong>.</li>
        <li>Con due stringhe, <ConceptCode>+</ConceptCode> unisce il testo: <ConceptCode>"2" + "3"</ConceptCode> → <strong>"23"</strong>.</li>
      </ul>
    </TeachingBlock>
    <TeachingBlock title="Aggiornare i valori">
      <pre className="lesson-code"><code>{"scorta = 10\nscorta = scorta - 2\nprint(scorta)  # 8"}</code></pre>
      <ol className="teaching-points">
        <li>Python esegue le righe in ordine.</li>
        <li>Calcola prima l'espressione a destra: 10 - 2 = 8.</li>
        <li>Salva 8 nella variabile <ConceptCode>scorta</ConceptCode>.</li>
      </ol>
      <pre className="lesson-code"><code>{"a = 3\nb = a\na = 4\nprint(b)  # 3"}</code></pre>
      <p>Per numeri e testi, riassegnare <ConceptCode>a</ConceptCode> non cambia il valore precedente di <ConceptCode>b</ConceptCode>.</p>
      <div className="teaching-note"><strong>Ricorda:</strong> un totale già calcolato non si aggiorna automaticamente se cambia il prezzo o la quantità. Devi ricalcolarlo.</div>
    </TeachingBlock>
    <TeachingBlock title="Esempio: lo scontrino" variant="output">
      <ul className="teaching-points">
        <li>3 prodotti da €2: <strong>€6</strong>.</li>
        <li>2 prodotti da €1: <strong>€2</strong>.</li>
        <li>Totale: <strong>€8</strong>.</li>
      </ul>
      <pre className="lesson-code"><code>{"totale = 2 * 3 + 1 * 2\nprint(totale)  # 8"}</code></pre>
    </TeachingBlock>
  </div>;
}

export function MethodLesson() {
  return <div className="teaching-lesson">
    <h3>Dal problema al codice</h3>
    <TeachingBlock title="Metodo in 5 passaggi" variant="task">
      <ol className="teaching-points">
        <li><strong>Capisci il problema:</strong> quale risultato devi ottenere?</li>
        <li><strong>Individua i dati:</strong> quali valori conosci già?</li>
        <li><strong>Scegli le variabili:</strong> dai un nome chiaro a ogni dato.</li>
        <li><strong>Definisci le operazioni:</strong> quali calcoli servono?</li>
        <li><strong>Scrivi ed esegui:</strong> controlla se il risultato è quello atteso.</li>
      </ol>
    </TeachingBlock>
  </div>;
}
