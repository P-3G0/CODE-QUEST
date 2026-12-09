import { useState } from "react";

type Props = {
  onBack: () => void;
  onOpenLab: (code: string) => void;
};

export default function VariablesLesson({ onBack, onOpenLab }: Props) {
  const [value, setValue] = useState("Analisi");
  const [answer, setAnswer] = useState<string | null>(null);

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
        <div className="lesson-kicker">🐍 <span>SECONDA MISSIONE · 5–7 MIN</span></div>
        <h1 className="lesson-title">Dai un nome<br /><span>a un valore.</span></h1>
        <p className="lesson-intro">Una <strong>variabile</strong> è un nome che permette al programma di conservare e riutilizzare un valore. Immaginala come una scatola con un'etichetta.</p>
        <section className="variable-visual" aria-live="polite">
          <div className="variable-visual-heading"><span>MEMORIA DEL PROGRAMMA</span><span className="memory-live">● VALORE SALVATO</span></div>
          <div className="variable-box"><span className="variable-label">nome</span><span className="variable-equals">=</span><span className="variable-value">{value}</span></div>
          <p>La scatola si chiama <code>nome</code>. Al suo interno c'è il testo <strong>{value}</strong>.</p>
          <div className="variable-controls"><button type="button" onClick={() => setValue("Analisi")}>TESTO A</button><button type="button" onClick={() => setValue("Qualità")}>CAMBIA VALORE</button><button type="button" onClick={() => setValue("Produzione")}>TESTO B</button></div>
        </section>
        <div className="code-demo"><div className="code-demo-bar"><span /><span /><span /><small>variabili.py</small></div><pre><span className="code-function">nome</span> = <span className="code-string">"{value}"</span>{"\n"}<span className="code-function">print</span>(nome)</pre><div className="code-output"><span>OUTPUT</span><strong>{value}</strong></div></div>
        <div className="concept-note"><strong>💡 Ricorda</strong><p>Il simbolo <code>=</code> assegna un valore: non significa "è uguale a" come in matematica. A sinistra scrivi il nome della variabile, a destra il valore da conservare.</p></div>
        <section className="quiz-card">
          <p className="eyebrow">CHECKPOINT · 1 DOMANDA</p><h2>Che cosa fa questa istruzione?</h2><pre className="question-code">campione = "A-104"</pre>
          <div className="answer-list">{[{id:"save",label:"Salva il testo A-104 nella variabile campione."},{id:"print",label:"Mostra subito A-104 sullo schermo."},{id:"compare",label:"Confronta due valori."}].map(option => <button className={answer === option.id ? "answer-option answer-selected" : "answer-option"} key={option.id} onClick={() => setAnswer(option.id)} type="button"><span className="answer-radio">{answer === option.id ? "●" : "○"}</span>{option.label}</button>)}</div>
          {answer && <div className={answer === "save" ? "feedback feedback-correct" : "feedback feedback-wrong"} role="status"><strong>{answer === "save" ? "✓ Esatto! +15 XP" : "Non ancora: riprova."}</strong><p>{answer === "save" ? "L'assegnazione conserva il testo nella variabile. Per visualizzarlo useresti print(campione)." : "Osserva il simbolo =: qui assegna il valore alla variabile, non lo stampa."}</p></div>}
          {answer === "save" && <button className="primary-button" onClick={() => onOpenLab('campione = "A-104"\nprint(campione)\n\nrisultato = 98.6\nprint("Risultato analisi:", risultato)')} type="button">PROVA LE VARIABILI NEL LAB →</button>}
        </section>
      </section>
    </main>
  );
}
