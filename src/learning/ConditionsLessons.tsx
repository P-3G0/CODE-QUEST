import { ConceptCode, TeachingBlock } from "./TeachingContent";
import { MISSION_SCENARIOS } from "./missionContract";
export function ConditionsBriefing({characterName}:{characterName:string}) {
  return <>
    <div className="boss-label">BRIEFING · CENTRO ESTETICO X MANICHINI</div>
    <h3>{MISSION_SCENARIOS.conditions.title}</h3>
    <div className="briefing-dialogue"><span className="speaker-name">{MISSION_SCENARIOS.conditions.presenter.name}</span><blockquote>«Il sistema ordina teste di ricambio anche quando il magazzino ne è pieno! E i clienti ricevono sconti a caso. Abbiamo cento teste e neanche una regola che funzioni.»</blockquote></div>
    <div className="briefing-dialogue nerd-dialogue"><span className="speaker-name">{characterName}</span><blockquote>«Questa volta i dati non bastano. Il programma deve saper prendere decisioni.»</blockquote></div>
    <div className="mission-callout"><strong>Missione:</strong> usa confronti, condizioni e operatori logici per ripristinare il sistema di riordino dei pezzi e le regole degli sconti sulle spedizioni.</div>
  </>;
}
export function ConditionsLesson() {
  return <div className="teaching-lesson">
    <h3>Lezione: prendere decisioni in Python</h3>
    <p className="lesson-intro">Una condizione produce un valore <ConceptCode>bool</ConceptCode>: <ConceptCode>True</ConceptCode> oppure <ConceptCode>False</ConceptCode>.</p>
    <TeachingBlock title="Le istruzioni if ed else">
      <ul className="teaching-points">
        <li><ConceptCode>if</ConceptCode> esegue il blocco se la condizione è vera.</li>
        <li><ConceptCode>else</ConceptCode> gestisce il caso alternativo.</li>
        <li>Scrivi i due punti <ConceptCode>:</ConceptCode> e indenta le istruzioni del blocco.</li>
      </ul>
      <pre className="lesson-code"><code>{'temperatura = 8\nif temperatura > 5:\n    print("Controlla il deposito")\nelse:\n    print("Temperatura OK")'}</code></pre>
      <div className="teaching-note"><strong>Output:</strong> Controlla il deposito, perché 8 è maggiore di 5.</div>
    </TeachingBlock>
    <TeachingBlock title="Operatori di confronto">
      <ul className="operator-grid">
        <li><ConceptCode>==</ConceptCode><span>Uguale a</span></li>
        <li><ConceptCode>!=</ConceptCode><span>Diverso da</span></li>
        <li><ConceptCode>&lt;</ConceptCode><span>Minore di</span></li>
        <li><ConceptCode>&gt;</ConceptCode><span>Maggiore di</span></li>
        <li><ConceptCode>&lt;=</ConceptCode><span>Minore o uguale</span></li>
        <li><ConceptCode>&gt;=</ConceptCode><span>Maggiore o uguale</span></li>
      </ul>
      <div className="teaching-note"><ConceptCode>=</ConceptCode> assegna un valore. <ConceptCode>==</ConceptCode> lo confronta.</div>
    </TeachingBlock>
    <TeachingBlock title="Più alternative: elif ed else">
      <pre className="lesson-code"><code>{'voto = 7\nif voto < 0:\n    print("Non valido")\nelif voto >= 6:\n    print("Superato")\nelse:\n    print("Riprova")'}</code></pre>
      <ul className="teaching-points">
        <li><ConceptCode>elif</ConceptCode> verifica un'altra condizione solo se le precedenti sono false.</li>
        <li><ConceptCode>else</ConceptCode> gestisce tutti i casi rimanenti.</li>
        <li>Viene eseguito <strong>un solo ramo</strong>: il primo valido. Qui stampa "Superato".</li>
      </ul>
    </TeachingBlock>
    <TeachingBlock title="Combinare le condizioni">
      <ul className="teaching-points">
        <li><ConceptCode>and</ConceptCode> — entrambe vere. <ConceptCode>True and False</ConceptCode> → <strong>False</strong>.</li>
        <li><ConceptCode>or</ConceptCode> — almeno una vera. <ConceptCode>True or False</ConceptCode> → <strong>True</strong>.</li>
        <li><ConceptCode>not</ConceptCode> — inverte il valore. <ConceptCode>not True</ConceptCode> → <strong>False</strong>.</li>
      </ul>
    </TeachingBlock>
    <TeachingBlock title="Controlla i casi limite" variant="check">
      <ul className="teaching-points"><li>Valore sotto la soglia.</li><li>Valore esattamente uguale alla soglia.</li><li>Valore sopra la soglia.</li><li>Gestisci i dati non validi prima delle regole normali.</li></ul>
    </TeachingBlock>
  </div>;
}
export function ConditionsMethod() {
  return <div className="teaching-lesson"><h3>Dal regolamento al codice</h3><TeachingBlock title="Metodo in 5 passaggi" variant="task"><ol className="teaching-points"><li><strong>Individua i dati e la soglia.</strong></li><li>Trasforma ogni regola in una condizione booleana.</li><li>Metti prima gli errori, poi i requisiti e l'alternativa.</li><li>Indenta ogni blocco e stampa un solo esito.</li><li>Prova i valori ai confini della soglia.</li></ol></TeachingBlock></div>;
}
