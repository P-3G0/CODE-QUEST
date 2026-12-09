import { useState } from "react";

type Props = { onBack: () => void; onOpenLab: (code: string) => void; onComplete: () => void; onNext: () => void; };

const operators = [
  { op: "+", name: "ADDIZIONE", meaning: "Somma due valori.", a: 12, b: 5, result: 17, example: "campioni_buoni + campioni_totali" },
  { op: "-", name: "SOTTRAZIONE", meaning: "Calcola la differenza tra due valori.", a: 20, b: 3, result: 17, example: "campioni_totali - campioni_scartati" },
  { op: "*", name: "MOLTIPLICAZIONE", meaning: "Moltiplica due valori.", a: 8, b: 4, result: 32, example: "pezzi_per_confezione * confezioni" },
  { op: "/", name: "DIVISIONE", meaning: "Divide il primo valore per il secondo. In Python il risultato è un numero decimale, quando necessario.", a: 17, b: 2, result: 8.5, example: "massa_totale / numero_campioni" },
];

export default function OperationsLesson({ onBack, onOpenLab, onComplete, onNext }: Props) {
  const [selected, setSelected] = useState("+");
  const [left, setLeft] = useState(12);
  const [right, setRight] = useState(5);
  const [answer, setAnswer] = useState<string | null>(null);
  const [practiceCode, setPracticeCode] = useState("");
  const practiceExample = 'campioni_totali = 120\ncampioni_scartati = 8\ncampioni_buoni = campioni_totali - campioni_scartati\npercentuale_scarto = campioni_scartati / campioni_totali * 100\n\nprint("Campioni buoni:", campioni_buoni)\nprint("Scarto %:", percentuale_scarto)';
  const active = operators.find((item) => item.op === selected) ?? operators[0];
  const result = selected === "+" ? left + right : selected === "-" ? left - right : selected === "*" ? left * right : right === 0 ? null : left / right;
  const correct = answer === "b";

  return (
    <main className="app-shell">
      <header className="topbar"><button className="back-button" onClick={onBack} type="button">← Missione 2</button><a className="brand" href="/" onClick={(event) => event.preventDefault()}><span className="brand-mark">CQ</span><span>CODE<span className="brand-accent">QUEST</span></span></a><span className="beta-label">MISSIONE 03</span></header>
      <section className="lesson-wrap">
        <div className="lesson-progress"><span className="progress-operations" /></div>
        <p className="eyebrow">MONDO 1 · LE BASI DI PYTHON</p>
        <div className="lesson-kicker">🐍 <span>TERZA MISSIONE · 8–10 MIN</span></div>
        <h1 className="lesson-title">Fai calcolare<br /><span>Python.</span></h1>
        <p className="lesson-intro">Python può fare calcoli proprio come una calcolatrice. Gli operatori matematici permettono di trasformare i dati in risultati utili: quantità, differenze, medie e percentuali.</p>

        <section className="operator-explorer">
          <div className="operator-heading"><div><p className="eyebrow">ESPLORA GLI OPERATORI</p><h2>Scegli un'operazione.</h2></div><span className="operator-live">● INTERATTIVO</span></div>
          <div className="operator-tabs">{operators.map(item => <button key={item.op} className={selected === item.op ? "operator-tab operator-tab-active" : "operator-tab"} onClick={() => setSelected(item.op)} type="button"><strong>{item.op}</strong><span>{item.name}</span></button>)}</div>
          <div className="calculator-panel" aria-live="polite">
            <div className="calculator-title">PROVA A CAMBIARE I NUMERI</div>
            <div className="calculator-inputs"><label>PRIMO VALORE<input type="number" value={left} onChange={event => setLeft(Number(event.target.value))}/></label><span className="calculator-operator">{selected}</span><label>SECONDO VALORE<input type="number" value={right} onChange={event => setRight(Number(event.target.value))}/></label></div>
            <div className="calculator-result"><span>RISULTATO</span><strong>{result === null ? "Non puoi dividere per zero" : Number.isInteger(result) ? result : Number(result.toFixed(4))}</strong></div>
            <p className="calculator-explanation">{active.meaning}</p>
          </div>
          <div className="operator-example"><span>ESEMPIO NEL MONDO REALE</span><code>{active.example}</code></div>
        </section>

        <section className="concept-note"><strong>💡 Due regole da ricordare</strong><p><code>*</code> significa moltiplicazione e <code>/</code> divisione. Le parentesi <code>()</code> permettono di rendere esplicito l'ordine dei calcoli. Come in matematica, moltiplicazioni e divisioni vengono eseguite prima di addizioni e sottrazioni.</p></section>

        <section className="operator-extra">
          <p className="eyebrow">UN DETTAGLIO IMPORTANTE</p><h2>La divisione può restituire un decimale.</h2>
          <div className="code-demo"><div className="code-demo-bar"><span/><span/><span/><small>calcolo.py</small></div><pre><span className="code-function">risultato</span> = 17 / 2{"\n"}<span className="code-function">print</span>(risultato)</pre><div className="code-output"><span>OUTPUT</span><strong>8.5</strong></div></div>
          <p className="section-copy">Anche se dividi due numeri interi, l'operatore <code>/</code> restituisce un risultato decimale (float).</p>
        </section>

        <section className="quiz-card">
          <p className="eyebrow">CHECKPOINT · METTI ALLA PROVA LE TUE CONOSCENZE</p><h2>Un laboratorio analizza 50 campioni e ne scarta 4. Quale espressione calcola i campioni validi?</h2>
          <div className="answer-list">{[{id:"a",label:"50 + 4"},{id:"b",label:"50 - 4"},{id:"c",label:"50 * 4"}].map(item => <button key={item.id} className={answer === item.id ? "answer-option answer-selected" : "answer-option"} onClick={() => { setAnswer(item.id); if (item.id === "b") onComplete(); }} type="button"><span className="answer-radio">{answer === item.id ? "●" : "○"}</span>{item.label}</button>)}</div>
          {answer && <div className={correct ? "feedback feedback-correct" : "feedback feedback-wrong"} role="status"><strong>{correct ? "✓ Corretto! 46 campioni validi." : "Non ancora: pensa a cosa significa scartare."}</strong><p>{correct ? "Sottrai i campioni scartati dal totale: 50 - 4 = 46." : "I campioni scartati vanno tolti dal totale, non aggiunti né moltiplicati."}</p></div>}
        </section>

        <section className="practice-card">
          <p className="eyebrow">MINI LAB · TOCCA A TE</p><h2>Calcola la percentuale di scarto.</h2>
          <div className="mini-lab-task"><strong>LA TUA CONSEGNA</strong><p>Hai analizzato <code>200</code> campioni e ne hai scartati <code>14</code>. Crea le variabili, calcola quanti campioni sono validi e la percentuale di scarto. Stampa entrambi i risultati.</p></div>
          <p className="section-copy">Scrivi il tuo programma nell’area qui sotto e poi eseguilo per controllare i risultati.</p>
          <div className="code-demo editor-example"><div className="code-demo-bar"><span/><span/><span/><small>esempio · solo da consultare</small></div><pre>{practiceExample}</pre></div>
          <label className="practice-label" htmlFor="operations-practice">IL TUO CODICE PYTHON</label>
          <textarea id="operations-practice" className="practice-editor" value={practiceCode} placeholder="Scrivi qui il tuo codice…" onChange={event => setPracticeCode(event.target.value)} spellCheck={false} autoCapitalize="off" autoCorrect="off"/>
          <button className="primary-button" disabled={!practiceCode.trim()} onClick={() => onOpenLab(practiceCode)} type="button">TESTA IL TUO CODICE →</button>
          <button className="secondary-button" onClick={onNext} type="button">PROSEGUI · IMPARA LE CONDIZIONI →</button>
        </section>
      </section>
    </main>
  );
}
