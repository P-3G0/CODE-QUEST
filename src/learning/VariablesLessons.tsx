// The teaching content is shared by the live lesson and read-only review.
import { getMissionVariant, money, type MissionVariant } from "./missionVariants";
export function MissionBriefing({variant = getMissionVariant(0), characterName = "Il Nerd"}: {variant?: MissionVariant; characterName?: string}) {
  return <>
    <div className="boss-label">BRIEFING · INGRESSO</div>
    <h3>Lo scontrino che non torna</h3>
    <div className="briefing-dialogue">
      <span className="speaker-name">Lucia · Cliente</span>
      <blockquote>«Aiutami, per favore! Ho preso {variant.guided.qty} {variant.guided.label} da €{money(variant.guided.price)} l'una, ma sullo scontrino compare soltanto il prezzo di una. La cassa non tiene conto della quantità! E se sbagliasse anche il resto della spesa?»</blockquote>
    </div>
    <div className="briefing-dialogue nerd-dialogue">
      <span className="speaker-name">{characterName}</span>
      <blockquote>«Ci penso io! Devo capire come conservare i dati dei prodotti e far calcolare il totale al programma.»</blockquote>
    </div>
    <div className="mission-callout"><strong>Missione:</strong> impara a usare le variabili Python per memorizzare prodotto, prezzo e quantità; verifica i calcoli nei reparti e dimostra al direttore che la cassa può calcolare correttamente la spesa.</div>
  </>;
}

export function VariablesLesson() {
  return <>
              <h3>Lezione: che cos'è una variabile?</h3>
              <p>Una variabile è un nome a cui associamo un valore. È come un'etichetta applicata a una cassetta: ci permette di sapere che cosa contiene.</p>
              <pre className="lesson-code"><code>prodotto = "Mela"{"\n"}prezzo = 2.50{"\n"}quantita = 2</code></pre>
              <ul className="lesson-points">
                <li><strong>prodotto</strong> contiene un testo (stringa).</li>
                <li><strong>prezzo</strong> contiene un numero decimale (float).</li>
                <li><strong>quantita</strong> contiene un numero intero (int).</li>
              </ul>
              <p>Il simbolo <code>=</code> assegna un valore. Non è un confronto: quello si scrive con <code>==</code>.</p>
  </>;
}

export function MethodLesson() {
  return <>
              <div className="boss-label">LEZIONE · COME SI SCRIVE UN PROGRAMMA</div>
              <h3>Dal problema al codice</h3>
              <p>Prima di scrivere, leggi con attenzione la richiesta e individua che cosa deve ottenere il programma.</p>
              <ol className="lesson-points">
                <li><strong>Capisci il problema:</strong> qual è il risultato richiesto?</li>
                <li><strong>Individua i dati:</strong> quali valori conosci già?</li>
                <li><strong>Scegli le variabili:</strong> dai un nome chiaro a ogni dato.</li>
                <li><strong>Definisci le operazioni:</strong> quali calcoli servono?</li>
                <li><strong>Scrivi ed esegui:</strong> controlla se il risultato è quello atteso.</li>
              </ol>
              <div className="mission-callout">Suggerimento: non partire scrivendo a caso. Prima traduci la richiesta in piccoli passaggi.</div>
  </>;
}
