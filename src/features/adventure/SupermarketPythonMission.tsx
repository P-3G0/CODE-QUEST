import { useState } from "react";
import type { InventoryChallenge } from "./SupermarketScene";

type Props = { challenge: InventoryChallenge; output: string; runtimeStatus: string; running: boolean; onRun: (code: string) => void; onBack: () => void; onComplete: () => void; };

export default function SupermarketPythonMission({ challenge, output, runtimeStatus, running, onRun, onBack, onComplete }: Props) {
  const [code, setCode] = useState("");
  const passed = runtimeStatus === "Python pronto" && output.trim() === String(challenge.answer);
  const example = challenge.products.map((product, index) => `quantita_${index + 1} = ${product.quantity}`).join("\\n")
    + "\\ntotale = " + challenge.products.map((_, index) => `quantita_${index + 1}`).join(" + ") + "\\nprint(totale)";
  return (
    <main className="app-shell adventure-python-screen cq-lab-screen">
      <header className="topbar"><button className="back-button" onClick={onBack} type="button">← TORNA ALL'INDAGINE</button><span className="beta-label">TERMINALE OPERATIVO · PYTHON</span></header>
      <section className="adventure-python-wrap">
        <div className="cq-lab-heading"><span className="adventure-chip">CASO 001 · REPARTO {challenge.label}</span><h1>Il registro non <span>torna.</span></h1><p className="lesson-intro">Ada ti ha inviato i dati. Il direttore aspetta una risposta: quante unità ci sono davvero in questo reparto?</p></div>
        <section className="cq-learning-card">
          <span className="adventure-task-kicker">STRUMENTO NECESSARIO · VARIABILI E SOMMA</span>
          <strong>Prima di intervenire, prepara il calcolo.</strong>
          <p>Una variabile conserva un valore. Puoi assegnare a ogni prodotto la sua quantità e sommare i valori per ottenere il totale.</p>
          <pre className="cq-example-code">{challenge.products.map((product, index) => `quantita_${index + 1} = ${product.quantity}`).join("\\n")}\\n\\ntotale = {challenge.products.map((_, index) => `quantita_${index + 1}`).join(" + ")}\\nprint(totale)</pre>
        </section>
        <section className="adventure-python-task cq-data-panel">
          <span className="adventure-task-kicker">DATI RICEVUTI DAL DIRETTORE</span>
          {challenge.products.map(product => <div className="adventure-python-product" key={product.name}><span>{product.name}</span><strong>{product.quantity}</strong></div>)}
          <div className="adventure-python-target"><span>OBIETTIVO</span><strong>Calcola il totale senza usare il calcolo mentale.</strong></div>
        </section>
        <section className="cq-editor-instructions"><strong>LA TUA OPERAZIONE</strong><ol><li>Crea una variabile per ogni prodotto.</li><li>Somma le variabili e salva il risultato in <code>totale</code>.</li><li>Stampa il totale con <code>print(totale)</code>.</li></ol></section>
        <section className="editor-card"><div className="editor-toolbar"><div className="editor-file"><span className="file-dot" /> inventario.py</div><span className="runtime-state">{runtimeStatus}</span></div>
          <label className="sr-only" htmlFor="adventure-python-code">Il tuo codice Python</label><textarea id="adventure-python-code" className="python-editor" value={code} onChange={event => setCode(event.target.value)} placeholder="Scrivi qui il tuo programma Python…" spellCheck={false} autoCapitalize="off" autoCorrect="off" />
          <div className="editor-actions"><span>Il programma deve stampare soltanto il totale.</span><button className="run-button" type="button" disabled={running || !code.trim()} onClick={() => onRun(code)}>{running ? "ESECUZIONE…" : "▶ ESEGUI E VERIFICA"}</button></div>
        </section>
        <section className="output-card" aria-live="polite"><div className="output-heading"><span>TERMINALE · OUTPUT</span><span>{running ? "IN ESECUZIONE" : "PRONTO"}</span></div><pre className="output-content">{output}</pre></section>
        <details className="adventure-python-hint"><summary>Serve un indizio?</summary><p>Puoi usare variabili separate per ogni prodotto, sommarle e stampare il risultato.</p><pre>{example}</pre></details>
        {passed && <section className="adventure-python-success" role="status"><strong>CONTROLLO SUPERATO!</strong><p>Il totale coincide con il registro. Hai usato variabili, addizione e output per verificare un inventario reale.</p><button className="primary-button" type="button" onClick={() => { onComplete(); onBack(); }}>COMPLETA IL CONTROLLO E TORNA AL DIRETTORE</button></section>}
      </section>
    </main>
  );
}
