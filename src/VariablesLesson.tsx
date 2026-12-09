import { useState } from "react";

type Props = {
  onBack: () => void;
  onOpenLab: (code: string) => void;
  onNext: () => void;
  onComplete: () => void;
};

const dataExamples = [
  { id: "str", label: "TESTO · str", code: '"Campione A-104"', value: "Campione A-104", description: "Testo racchiuso tra virgolette. Utile per nomi, codici e descrizioni." },
  { id: "int", label: "INTERO · int", code: "24", value: "24", description: "Numero intero, senza parte decimale. Per esempio: numero di campioni." },
  { id: "float", label: "DECIMALE · float", code: "98.6", value: "98.6", description: "Numero con la parte decimale, scritta con il punto. Per esempio: una misura." },
];

export default function VariablesLesson({ onBack, onOpenLab, onNext, onComplete }: Props) {
  const [value, setValue] = useState("Analisi");
  const [previousValue, setPreviousValue] = useState<string | null>(null);
  const [answer, setAnswer] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState("str");
  const [practiceCode, setPracticeCode] = useState("");
  const practiceExample = 'campione = "A-104"\nrisultato = 98.6\nprint(campione)\nprint("Risultato:", risultato)';

  function reassignValue(next: string) {
    setPreviousValue(value);
    setValue(next);
  }

  const selectedExample = dataExamples.find((item) => item.id === selectedType) ?? dataExamples[0];

  return (
    <main className="app-shell">
      <header className="topbar">
        <button className="back-button" onClick={onBack} type="button">← Missione 1</button>
        <a className="brand" href="/" onClick={(event) => event.preventDefault()}><span className="brand-mark">CQ</span><span>CODE<span className="brand-accent">QUEST</span></span></a>
        <span className="beta-label">MISSIONE 02</span>
      </header>
      <section className="lesson-wrap">
        <div className="lesson-progress"><span className="progress-variables" /></div>
        <p className="eyebrow">MONDO 1 · LE BASI DI PYTHON</p>
        <div className="lesson-kicker">🐍 <span>SECONDA MISSIONE · 8–10 MIN</span></div>
        <h1 className="lesson-title">Dai un nome<br /><span>a un valore.</span></h1>
        <p className="lesson-intro">Una <strong>variabile</strong> è un nome a cui associ un valore, così il programma può riutilizzarlo. Immaginala come una scatola con un'etichetta.</p>

        <section className="variable-visual" aria-live="polite">
          <div className="variable-visual-heading"><span>MEMORIA DEL PROGRAMMA</span><span className="memory-live">● VALORE ATTUALE</span></div>
          {previousValue && <div className="previous-value"><span>VALORE PRECEDENTE</span><del>{previousValue}</del><span className="change-arrow">↓ sostituito da</span></div>}
          <div className="variable-box"><span className="variable-label">nome</span><span className="variable-equals">=</span><span className="variable-value">{value}</span></div>
          <p>La variabile <code>nome</code> contiene il testo <strong>{value}</strong>. Quando assegni un nuovo valore, quello precedente viene sostituito.</p>
          <div className="variable-controls"><button type="button" onClick={() => reassignValue("Analisi")}>ANALISI</button><button type="button" onClick={() => reassignValue("Qualità")}>RIASSEGNA → QUALITÀ</button><button type="button" onClick={() => reassignValue("Produzione")}>PRODUZIONE</button></div>
        </section>

        <div className="code-demo"><div className="code-demo-bar"><span /><span /><span /><small>variabili.py</small></div><pre><span className="code-function">nome</span> = <span className="code-string">"{value}"</span>{"\n"}<span className="code-function">print</span>(nome)</pre><div className="code-output"><span>OUTPUT</span><strong>{value}</strong></div></div>

        <section className="types-section">
          <p className="eyebrow">TRE TIPI DI VALORE DA CONOSCERE</p>
          <h2>Non tutti i dati sono uguali.</h2>
          <p className="section-copy">Seleziona un esempio per vedere come Python rappresenta testo e numeri.</p>
          <div className="type-tabs">{dataExamples.map((item) => <button key={item.id} className={selectedType === item.id ? "type-tab type-tab-active" : "type-tab"} onClick={() => setSelectedType(item.id)} type="button">{item.label}</button>)}</div>
          <div className="type-example" aria-live="polite">
            <div className="type-example-code"><span className="variable-label">valore</span> = <strong>{selectedExample.code}</strong></div>
            <div className="type-example-value"><span>VALORE CONTENUTO</span><strong>{selectedExample.value}</strong></div>
            <p>{selectedExample.description}</p>
          </div>
          <div className="type-reminder"><strong>Attenzione ai decimali</strong><p>In Python si usa il punto: <code>98.6</code>, non la virgola <code>98,6</code>.</p></div>
        </section>

        <div className="concept-note"><strong>💡 Ricorda</strong><p>Il simbolo <code>=</code> assegna un valore: non è un confronto. A sinistra scrivi il nome della variabile, a destra il valore da conservare. Per verificare il tipo puoi usare <code>type(risultato)</code>.</p></div>

        <section className="quiz-card">
          <p className="eyebrow">CHECKPOINT · METTI ALLA PROVA LE TUE CONOSCENZE</p>
          <h2>Che cosa succede con queste istruzioni?</h2>
          <pre className="question-code">misura = 12{"\n"}misura = 15</pre>
          <div className="answer-list">{[{id:"old",label:"La variabile conserva entrambi i numeri."},{id:"new",label:"La variabile contiene 15: il nuovo valore sostituisce 12."},{id:"sum",label:"Python somma automaticamente 12 e 15."}].map(option => <button className={answer === option.id ? "answer-option answer-selected" : "answer-option"} key={option.id} onClick={() => { setAnswer(option.id); if (option.id === "new") onComplete(); }} type="button"><span className="answer-radio">{answer === option.id ? "●" : "○"}</span>{option.label}</button>)}</div>
          {answer && <div className={answer === "new" ? "feedback feedback-correct" : "feedback feedback-wrong"} role="status"><strong>{answer === "new" ? "✓ Esatto! Hai capito la riassegnazione." : "Non ancora: osserva la seconda assegnazione."}</strong><p>{answer === "new" ? "Dopo la seconda riga, misura contiene 15. Il valore 12 non è più quello associato alla variabile." : "La seconda riga assegna un nuovo valore alla stessa variabile: non somma e non conserva una cronologia."}</p></div>}
        </section>

        <section className="practice-card">
          <p className="eyebrow">MINI LAB · TOCCA A TE</p>
          <h2>Crea due variabili.</h2>
          <div className="mini-lab-task"><strong>LA TUA CONSEGNA</strong><p>Crea una variabile <code>campione</code> con il valore <code>"A-104"</code> e una variabile <code>temperatura</code> con il valore <code>23.5</code>. Stampa entrambe le variabili, una per riga.</p></div>
          <p className="section-copy">Scrivi il programma nell’area qui sotto. Quando hai finito, premi il pulsante per eseguirlo davvero con Python.</p>
          <div className="code-demo editor-example"><div className="code-demo-bar"><span/><span/><span/><small>esempio · solo da consultare</small></div><pre>{practiceExample}</pre></div>
          <label className="practice-label" htmlFor="variables-practice">IL TUO CODICE PYTHON</label>
          <textarea id="variables-practice" className="practice-editor" value={practiceCode} placeholder="Scrivi qui il tuo codice…" onChange={(event) => setPracticeCode(event.target.value)} spellCheck={false} autoCapitalize="off" autoCorrect="off" />
          <button className="primary-button" disabled={!practiceCode.trim()} onClick={() => onOpenLab(practiceCode)} type="button">TESTA IL TUO CODICE →</button>
          <button className="secondary-button" onClick={onNext} type="button">PROSEGUI · IMPARA LE OPERAZIONI →</button>
        </section>
      </section>
    </main>
  );
}
