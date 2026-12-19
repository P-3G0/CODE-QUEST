import { MISSION_SCENARIOS } from "./missionContract";
export function ConditionsBriefing({characterName}:{characterName:string}) {
  return <>
    <div className="boss-label">BRIEFING · IL SUPERMERCATO</div>
    <h3>{MISSION_SCENARIOS.conditions.title}</h3>
    <div className="briefing-dialogue"><span className="speaker-name">{MISSION_SCENARIOS.conditions.presenter.name}</span><blockquote>«La cassa dà sconti a casaccio! E il reparto ordina prodotti anche quando gli scaffali sono pieni. Ho quasi ricevuto un premio per aver comprato zero banane.»</blockquote></div>
    <div className="briefing-dialogue nerd-dialogue"><span className="speaker-name">{characterName}</span><blockquote>«Questa volta i dati non bastano. Il programma deve saper prendere decisioni.»</blockquote></div>
    <div className="mission-callout"><strong>Missione:</strong> usa confronti, condizioni e operatori logici per ripristinare il sistema di riordino e le regole degli sconti.</div>
  </>;
}
export function ConditionsLesson() {
  return <>
    <h3>Lezione: prendere decisioni in Python</h3>
    <p>Una condizione è un'espressione che vale True o False. Un blocco if si esegue soltanto quando la condizione è vera. I due punti e l'indentazione sono obbligatori.</p>
    <pre className="lesson-code"><code>{'temperatura = 8\nif temperatura > 5:\n    print("Controlla il frigo")\nelse:\n    print("Temperatura OK")'}</code></pre>
    <p>Usa == per confrontare l'uguaglianza, != per la disuguaglianza, &lt; e &gt; per minore e maggiore, &lt;= e &gt;= per includere il limite. Un singolo = assegna.</p>
    <h3>Più alternative: elif ed else</h3>
    <pre className="lesson-code"><code>{'voto = 7\nif voto < 0:\n    print("Non valido")\nelif voto >= 6:\n    print("Superato")\nelse:\n    print("Riprova")'}</code></pre>
    <p>elif controlla un'altra condizione solo quando le precedenti sono false; else è il caso residuo. In una catena viene eseguito un solo ramo.</p>
    <h3>Combinare le condizioni</h3><ul className="lesson-points"><li><code>and</code> richiede entrambe le condizioni vere.</li><li><code>or</code> ne richiede almeno una vera.</li><li><code>not</code> inverte il valore logico.</li></ul>
    <p>Prova sempre un valore sotto la soglia, uno uguale e uno superiore. Verifica prima i dati non validi, poi le regole ordinarie.</p>
  </>;
}
export function ConditionsMethod() {
  return <><h3>Dal regolamento al codice</h3><ol className="lesson-points"><li>Identifica dati e soglia.</li><li>Traduci ogni regola in una condizione booleana.</li><li>Ordina i casi: errori prima, poi requisiti e alternativa.</li><li>Indenta ogni blocco e stampa un solo esito.</li><li>Verifica i casi al confine della soglia.</li></ol></>;
}

