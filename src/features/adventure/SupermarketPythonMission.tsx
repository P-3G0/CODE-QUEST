import { useState } from "react";
import type { InventoryChallenge } from "./SupermarketScene";

type Props = {
  challenge: InventoryChallenge;
  output: string;
  runtimeStatus: string;
  running: boolean;
  onRun: (code: string) => void;
  onBack: () => void;
  onComplete: () => void;
};

export default function SupermarketPythonMission({ challenge, output, runtimeStatus, running, onRun, onBack, onComplete }: Props) {
  const [code, setCode] = useState("");
  const passed = runtimeStatus === "Python pronto" && output.trim() === String(challenge.answer);
  const example = challenge.products.map((product, index) => `quantita_${index + 1} = ${product.quantity}`).join("\n")
    + "\ntotale = " + challenge.products.map((_, index) => `quantita_${index + 1}`).join(" + ")
    + "\nprint(totale)";
  return (
    <main className="app-shell adventure-python-screen">
      <header className="topbar">
        <button className="back-button" onClick={onBack} type="button">← Supermercato</button>
        <span className="beta-label">MISSIONE PYTHON · 01</span>
      </header>
      <section className="adventure-python-wrap">
        <p className="eyebrow">MONDO 01 · SUPERMERCATO · LABORATORIO</p>
        <h1>Le scorte non si contano <span>a mente.</span></h1>
        <p className="lesson-intro">Ora sei l'addetto all'inventario. Scrivi un programma Python che calcoli il totale delle scorte nel reparto {challenge.label.toLowerCase()}.</p>
        <section className="adventure-python-task">
          <span className="adventure-task-kicker">DATI DEL REPARTO</span>
          {challenge.products.map(product => <div className="adventure-python-product" key={product.name}><span>{product.name}</span><strong>{product.quantity}</strong></div>)}
          <div className="adventure-python-target"><span>RISULTATO ATTESO</span><strong>{challenge.answer} pezzi</strong></div>
        </section>
        <section className="adventure-python-instructions">
          <strong>LA TUA SFIDA</strong>
          <ol>
            <li>Crea una variabile per ogni prodotto e assegnale la quantità indicata.</li>
            <li>Somma le variabili e salva il risultato in <code>totale</code>.</li>
            <li>Usa <code>print(totale)</code> per mostrare il totale.</li>
          </ol>
        </section>
        <section className="editor-card">
          <div className="editor-toolbar"><div className="editor-file"><span className="file-dot" /> inventario.py</div><span className="runtime-state">{runtimeStatus}</span></div>
          <label className="sr-only" htmlFor="adventure-python-code">Il tuo codice Python</label>
          <textarea id="adventure-python-code" className="python-editor" value={code} onChange={event => setCode(event.target.value)} placeholder="Scrivi qui il tuo programma Python…" spellCheck={false} autoCapitalize="off" autoCorrect="off" />
          <div className="editor-actions"><span>Il programma deve stampare soltanto il totale.</span><button className="run-button" type="button" disabled={running || !code.trim()} onClick={() => onRun(code)}>{running ? "ESECUZIONE…" : "▶ ESEGUI E VERIFICA"}</button></div>
        </section>
        <section className="output-card" aria-live="polite"><div className="output-heading"><span>TERMINALE · OUTPUT</span><span>{running ? "IN ESECUZIONE" : "PRONTO"}</span></div><pre className="output-content">{output}</pre></section>
        <details className="adventure-python-hint"><summary>Serve un indizio?</summary><p>Puoi usare variabili separate per ogni prodotto, sommarle e stampare il risultato. Ecco un esempio completo da cui imparare:</p><pre>{example}</pre></details>
        {passed && <section className="adventure-python-success" role="status"><strong>MISSIONE COMPLETATA!</strong><p>Hai usato variabili, addizione e output per risolvere un problema reale di inventario.</p><button className="primary-button" type="button" onClick={() => { onComplete(); onBack(); }}>COMPLETA E TORNA AL SUPERMERCATO</button></section>}
      </section>
    </main>
  );
}
