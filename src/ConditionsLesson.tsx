import { useState } from "react";

type Props = { onBack: () => void; onOpenLab: (code: string) => void; onComplete: () => void; onNext: () => void };

const comparisons = [
  { id: ">", label: "MAGGIORE DI", symbol: ">", meaning: "vero solo se il primo valore è strettamente maggiore del secondo." },
  { id: ">=", label: "MAGGIORE O UGUALE", symbol: ">=", meaning: "vero se il primo valore è maggiore oppure uguale al secondo." },
  { id: "==", label: "UGUALE", symbol: "==", meaning: "confronta due valori. Attenzione: == confronta, = assegna." },
  { id: "!=", label: "DIVERSO", symbol: "!=", meaning: "vero quando i due valori non sono uguali." },
  { id: "<", label: "MINORE DI", symbol: "<", meaning: "vero solo se il primo valore è strettamente minore del secondo." },
  { id: "<=", label: "MINORE O UGUALE", symbol: "<=", meaning: "vero se il primo valore è minore oppure uguale al secondo." },
];

export default function ConditionsLesson({ onBack, onOpenLab, onComplete, onNext }: Props) {
  const [left, setLeft] = useState(8);
  const [right, setRight] = useState(5);
  const [operator, setOperator] = useState(">");
  const [answer, setAnswer] = useState<string | null>(null);
  const [practiceCode, setPracticeCode] = useState("");
  const active = comparisons.find((item) => item.id === operator) ?? comparisons[0];
  const result = operator === ">" ? left > right : operator === ">=" ? left >= right : operator === "==" ? left === right : operator === "!=" ? left !== right : operator === "<" ? left < right : left <= right;
  const practiceExample = 'scarto = 8\nsoglia = 5\n\nif scarto > soglia:\n    print("Controllo necessario")\nelse:\n    print("Nella norma")';

  function chooseAnswer(id: string) {
    setAnswer(id);
    if (id === "else") onComplete();
  }

  return (
    <main className="app-shell">
      <header className="topbar"><button className="back-button" onClick={onBack} type="button">← Missione 3</button><a className="brand" href="/" onClick={(event) => event.preventDefault()}><span className="brand-mark">CQ</span><span>CODE<span className="brand-accent">QUEST</span></span></a><span className="beta-label">MISSIONE 04</span></header>
      <section className="lesson-wrap">
        <div className="lesson-progress"><span className="progress-conditions" /></div>
        <p className="eyebrow">MONDO 1 · LE BASI DI PYTHON</p>
        <div className="lesson-kicker">🐍 <span>QUARTA MISSIONE · 8–10 MIN</span></div>
        <h1 className="lesson-title">Fai prendere<br /><span>decisioni al codice.</span></h1>
        <p className="lesson-intro">Un programma non deve limitarsi a eseguire sempre le stesse istruzioni. Con <code>if</code> e <code>else</code> può scegliere cosa fare in base ai dati che riceve.</p>

        <section className="condition-explorer">
          <p className="eyebrow">ESPLORA I CONFRONTI</p>
          <h2>Quando una condizione è vera?</h2>
          <p className="section-copy">Modifica i valori e scegli un confronto: Python restituisce <code>True</code> oppure <code>False</code>.</p>
          <div className="condition-controls">
            <label>VALORE DA CONTROLLARE<input aria-label="Valore da controllare" type="number" value={left} onChange={(event) => setLeft(Number(event.target.value))} /></label>
            <label>SOGLIA<input aria-label="Soglia" type="number" value={right} onChange={(event) => setRight(Number(event.target.value))} /></label>
          </div>
          <div className="condition-tabs">{comparisons.map((item) => <button key={item.id} className={operator === item.id ? "condition-tab condition-tab-active" : "condition-tab"} onClick={() => setOperator(item.id)} type="button"><strong>{item.symbol}</strong><br />{item.label}</button>)}</div>
          <div className="condition-result" aria-live="polite"><span>{left} {operator} {right}</span><strong>{result ? "VERO · True" : "FALSO · False"}</strong></div>
          <p className="section-copy">{active.meaning}</p>
        </section>

        <section className="condition-visual">
          <p className="eyebrow">COME FUNZIONA IF / ELSE</p>
          <h2>Il programma sceglie un percorso.</h2>
          <div className="code-demo"><div className="code-demo-bar"><span/><span/><span/><small>controllo_qualita.py</small></div><pre>scarto = 8{"\n"}soglia = 5{"\n"}{"\n"}<span className="code-function">if</span> scarto &gt; soglia:{"\n"}    print(<span className="code-string">"Controllo necessario"</span>){"\n"}<span className="code-function">else</span>:{"\n"}    print(<span className="code-string">"Nella norma"</span>)</pre><div className="code-output"><span>OUTPUT · SCARTO 8, SOGLIA 5</span><strong>Controllo necessario</strong></div></div>
          <div className="condition-branches"><div className="condition-branch"><strong>IF · condizione vera</strong><p>Se lo scarto supera la soglia, viene eseguito il blocco indentato sotto <code>if</code>.</p></div><div className="condition-branch"><strong>ELSE · condizione falsa</strong><p>Se la condizione non è vera, viene eseguito il blocco sotto <code>else</code>.</p></div></div>
        </section>

        <div className="concept-note"><strong>💡 Tre dettagli fondamentali</strong><p><code>if</code> apre il controllo; <code>else</code> gestisce il caso contrario. I due punti <code>:</code> terminano la riga della condizione e l'indentazione (gli spazi iniziali) indica quali istruzioni appartengono al blocco. Per confrontare si usa <code>==</code>, non <code>=</code>.</p></div>

        <section className="quiz-card">
          <p className="eyebrow">CHECKPOINT · METTI ALLA PROVA LE TUE CONOSCENZE</p>
          <h2>La temperatura è 22 °C. Il programma controlla <code>if temperatura &gt; 25:</code>. Quale blocco viene eseguito?</h2>
          <div className="answer-list">{[{ id: "if", label: "Il ramo if, perché 22 è minore di 25." },{ id: "else", label: "Viene eseguito il ramo else, perché la condizione è falsa." },{ id: "both", label: "Entrambi i rami vengono eseguiti." }].map((item) => <button key={item.id} className={answer === item.id ? "answer-option answer-selected" : "answer-option"} onClick={() => chooseAnswer(item.id)} type="button"><span className="answer-radio">{answer === item.id ? "●" : "○"}</span>{item.label}</button>)}</div>
          {answer && <div className={answer === "else" ? "feedback feedback-correct" : "feedback feedback-wrong"} role="status"><strong>{answer === "else" ? "✓ Esatto! La condizione è falsa." : "Non ancora: confronta 22 con 25."}</strong><p>{answer === "else" ? "22 > 25 è falso. Python salta il blocco if ed esegue il blocco else." : "Il simbolo > significa strettamente maggiore. 22 non è maggiore di 25, quindi la condizione risulta False."}</p></div>}
          {answer === "else" && <button className="primary-button" onClick={onNext} type="button">PROSEGUI · IMPARA I CICLI →</button>}
        </section>

        <section className="practice-card">
          <p className="eyebrow">MINI LAB · TOCCA A TE</p><h2>Automatizza un controllo qualità.</h2>
          <div className="mini-lab-task"><strong>LA TUA CONSEGNA</strong><p>Imposta <code>scarto = 8</code> e <code>soglia = 5</code>. Usa <code>if</code> ed <code>else</code>: se lo scarto supera la soglia stampa <code>"Controllo necessario"</code>, altrimenti stampa <code>"Nella norma"</code>.</p></div>
          <p className="section-copy">Scrivi il codice nell’area qui sotto. Il laboratorio eseguirà proprio quello che hai scritto.</p>
          <div className="code-demo editor-example"><div className="code-demo-bar"><span/><span/><span/><small>esempio · solo da consultare</small></div><pre>{practiceExample}</pre></div>
          <label className="practice-label" htmlFor="conditions-practice">IL TUO CODICE PYTHON</label>
          <textarea id="conditions-practice" className="practice-editor" value={practiceCode} placeholder="Scrivi qui il tuo codice…" onChange={(event) => setPracticeCode(event.target.value)} spellCheck={false} autoCapitalize="off" autoCorrect="off"/>
          <button className="primary-button" disabled={!practiceCode.trim()} onClick={() => onOpenLab(practiceCode)} type="button">TESTA IL TUO CODICE →</button>
        </section>
      </section>
    </main>
  );
}
