// The teaching content is shared by the live lesson and read-only review.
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
              <p>Il tipo <code>bool</code> rappresenta vero o falso: <code>disponibile = True</code>. Anche un numero tra virgolette è testo (str).</p>
              <p>Per i nomi usa lettere, cifre non iniziali e underscore: <code>prezzo_prodotto</code>. Evita spazi e trattini.</p>
              <p>Il simbolo <code>=</code> assegna un valore. Non è un confronto: quello si scrive con <code>==</code>.</p>
              <h3>Leggere valori e fare calcoli</h3>
              <p><code>print(prezzo)</code> mostra il valore; <code>print("prezzo")</code> mostra la parola prezzo. Usa + per sommare, - per sottrarre, * per moltiplicare. Fra due stringhe + unisce il testo.</p>
              <pre className="lesson-code"><code>{"scorta = 10\nscorta = scorta - 2\nprint(scorta)  # 8"}</code></pre>
              <p>Python esegue le righe in ordine: il lato destro viene calcolato prima dell’assegnazione. Se assegni <code>b = a</code> e poi modifichi a, b conserva il valore precedente (per i numeri e testi). Allo stesso modo un totale già calcolato non cambia automaticamente quando cambia la quantità.</p>
              <p>Per acquistare 3 prodotti da €2, moltiplica 2 × 3. Se acquisti anche altri 2 prodotti da €1, somma i subtotali: 6 + 2 = 8.</p>
  </>;
}

export function MethodLesson() {
  return <>
              <div className="boss-label">LABORATORIO · COME SI SCRIVE UN PROGRAMMA</div>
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

