import { useState } from "react";

type Props = { onBack: () => void; onOpenLab: (code: string) => void; onComplete: () => void };

export default function LoopsLesson({ onBack, onOpenLab, onComplete }: Props) {
  const [count, setCount] = useState(4);
  const [kind, setKind] = useState<"for" | "while">("for");
  const [answer, setAnswer] = useState<string | null>(null);
  const [practiceCode, setPracticeCode] = useState("");
  const example = 'campioni = [12, 15, 9, 18]\n\nfor campione in campioni:\n    print("Analizzo:", campione)';
  const whileExample = 'contatore = 1\n\nwhile contatore <= 4:\n    print("Controllo", contatore)\n    contatore += 1';
  const loopCode = kind === "for"
    ? `for numero in range(1, ${count + 1}):\n    print("Campione", numero)`
    : `contatore = 1\nwhile contatore <= ${count}:\n    print("Campione", contatore)\n    contatore += 1`;
  function choose(id: string) { setAnswer(id); if (id === "for") onComplete(); }
  return <main className="app-shell">
    <header className="topbar"><button className="back-button" onClick={onBack} type="button">← Missione 4</button><a className="brand" href="/" onClick={(event) => event.preventDefault()}><span className="brand-mark">CQ</span><span>CODE<span className="brand-accent">QUEST</span></span></a><span className="beta-label">MISSIONE 05</span></header>
    <section className="lesson-wrap">
      <div className="lesson-progress"><span className="progress-loops" /></div>
      <p className="eyebrow">MONDO 1 · LE BASI DI PYTHON</p>
      <div className="lesson-kicker">🐍 <span>QUINTA MISSIONE · 10–12 MIN</span></div>
      <h1 className="lesson-title">Ripeti le istruzioni<br/><span>senza riscriverle.</span></h1>
      <p className="lesson-intro">I cicli permettono di eseguire più volte le stesse istruzioni. Sono utili quando devi analizzare molti campioni, leggere una lista o ripetere un controllo.</p>
      <section className="loop-explorer">
        <p className="eyebrow">ESPLORA UN CICLO</p><h2>Quante volte ripetiamo il controllo?</h2>
        <p className="section-copy">Sposta il cursore e osserva quante iterazioni esegue il programma.</p>
        <div className="loop-controls"><label htmlFor="loop-count">NUMERO DI CAMPIONI<input id="loop-count" type="range" min="1" max="8" value={count} onChange={(event) => setCount(Number(event.target.value))}/></label><output className="loop-count" htmlFor="loop-count">{count}</output></div>
        <div className="loop-tabs"><button className={kind === "for" ? "loop-tab loop-tab-active" : "loop-tab"} onClick={() => setKind("for")} type="button">CICLO FOR</button><button className={kind === "while" ? "loop-tab loop-tab-active" : "loop-tab"} onClick={() => setKind("while")} type="button">CICLO WHILE</button></div>
        <div className="code-demo"><div className="code-demo-bar"><span/><span/><span/><small>{kind === "for" ? "ciclo_for.py" : "ciclo_while.py"}</small></div><pre>{loopCode}</pre></div>
        <div className="loop-steps" aria-label={`${count} iterazioni`}>{Array.from({length:count},(_,i)=><span className="loop-step" key={i}>{i+1}</span>)}</div>
        <p className="loop-summary">{kind === "for" ? `for esegue il blocco una volta per ogni elemento: in questo esempio ${count} iterazioni.` : `while ripete il blocco finché la condizione contatore <= ${count} rimane vera. Dopo ogni passaggio il contatore aumenta di 1.`}</p>
      </section>
      <section className="loop-visual">
        <p className="eyebrow">FOR O WHILE?</p><h2>Due strumenti, due modi di ripetere.</h2>
        <div className="loop-visual-grid"><div><strong>FOR · per ogni elemento</strong><p>Usalo quando sai su quali elementi vuoi lavorare: per esempio ogni campione presente in una lista o un numero definito di ripetizioni con <code>range()</code>.</p></div><div><strong>WHILE · finché è vero</strong><p>Usalo quando la ripetizione dipende da una condizione. Ricorda di aggiornare qualcosa nel ciclo, altrimenti rischi un ciclo infinito.</p></div></div>
      </section>
      <div className="concept-note"><strong>💡 Ricorda tre cose</strong><p><code>range(1, 5)</code> genera i numeri da 1 a 4: il limite finale è escluso. L'indentazione identifica le istruzioni da ripetere. In un <code>while</code> devi fare in modo che la condizione possa diventare falsa.</p></div>
      <section className="quiz-card">
        <p className="eyebrow">CHECKPOINT · 1 DOMANDA</p><h2>Devi eseguire un controllo su ogni elemento di una lista di campioni. Quale ciclo è la scelta più diretta?</h2>
        <div className="answer-list">{[{id:"for",label:"for, perché attraversa gli elementi della lista."},{id:"while",label:"while, anche se non serve una condizione da controllare."},{id:"if",label:"if, perché ripete automaticamente le istruzioni."}].map(item=><button key={item.id} className={answer===item.id?"answer-option answer-selected":"answer-option"} onClick={()=>choose(item.id)} type="button"><span className="answer-radio">{answer===item.id?"●":"○"}</span>{item.label}</button>)}</div>
        {answer && <div className={answer==="for"?"feedback feedback-correct":"feedback feedback-wrong"} role="status"><strong>{answer==="for"?"✓ Esatto!":"Non ancora: ripensa alla lista."}</strong><p>{answer==="for"?"for permette di visitare ogni elemento della lista, uno alla volta.":"Quando devi passare su tutti gli elementi di una sequenza, for è normalmente la scelta più semplice."}</p></div>}
      </section>
      <section className="practice-card">
        <p className="eyebrow">MINI LAB · TOCCA A TE</p><h2>Analizza una serie di campioni.</h2><div className="mini-lab-task"><strong>LA TUA CONSEGNA</strong><p>Parti dalla lista <code>campioni = [12, 15, 9, 18]</code>. Scrivi un ciclo <code>for</code> che stampi ogni valore con la scritta <code>"Analizzo:"</code>. Alla fine stampa anche quanti campioni sono presenti nella lista.</p></div><p className="section-copy">Scrivi il tuo programma nell’area qui sotto e poi testalo con Python.</p>
        <div className="code-demo editor-example"><div className="code-demo-bar"><span/><span/><span/><small>esempio · solo da consultare</small></div><pre>{example}{"\n\n"}{whileExample}</pre></div>
        <label className="practice-label" htmlFor="loops-practice">IL TUO CODICE PYTHON</label>
        <textarea id="loops-practice" className="practice-editor" value={practiceCode} placeholder="Scrivi qui il tuo codice…" onChange={(event)=>setPracticeCode(event.target.value)} spellCheck={false} autoCapitalize="off" autoCorrect="off"/>
        <button className="primary-button" disabled={!practiceCode.trim()} onClick={()=>onOpenLab(practiceCode)} type="button">TESTA IL TUO CODICE →</button>
      </section>
    </section>
  </main>;
}
