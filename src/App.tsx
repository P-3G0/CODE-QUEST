import { useState } from "react";

type Screen = "home" | "lesson";

const worlds = [
  { icon: "🐍", title: "Python", detail: "Il tuo primo percorso", status: "PRIMO CORSO", active: true },
  { icon: "🗃️", title: "SQL", detail: "Interroga i dati", status: "PROSSIMAMENTE", active: false },
  { icon: "📊", title: "Data Analytics", detail: "Dai dati alle decisioni", status: "PROSSIMAMENTE", active: false },
];

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [answer, setAnswer] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const isCorrect = answer === "output";

  function openLesson() {
    setAnswer(null);
    setCompleted(false);
    setScreen("lesson");
  }

  function finishLesson() {
    setCompleted(true);
  }

  if (screen === "lesson") {
    return (
      <main className="app-shell">
        <header className="topbar">
          <button className="back-button" onClick={() => setScreen("home")}>← Academy</button>
          <a className="brand" href="/" onClick={(event) => { event.preventDefault(); setScreen("home"); }}>
            <span className="brand-mark">CQ</span>
            <span>CODE<span className="brand-accent">QUEST</span></span>
          </a>
          <span className="beta-label">MISSIONE 01</span>
        </header>

        <section className="lesson-wrap">
          <div className="lesson-progress"><span /></div>
          <p className="eyebrow">MONDO 1 · LE BASI DI PYTHON</p>
          <div className="lesson-kicker">🐍 <span>PRIMA MISSIONE</span></div>
          <h1 className="lesson-title">Dai un'istruzione<br /><span>al computer.</span></h1>
          <p className="lesson-intro">Un programma è una sequenza di istruzioni. In Python, <code>print()</code> serve a mostrare un risultato.</p>

          <div className="code-demo" aria-label="Esempio di codice Python">
            <div className="code-demo-bar"><span /><span /><span /> <small>esempio.py</small></div>
            <pre><span className="code-function">print</span>(<span className="code-string">"Ciao, mondo!"</span>)</pre>
            <div className="code-output"><span>OUTPUT</span><strong>Ciao, mondo!</strong></div>
          </div>

          <div className="concept-note">
            <strong>💡 Ricorda</strong>
            <p><code>print()</code> non salva il testo in una variabile: lo visualizza nell'output, cioè nell'area dei risultati.</p>
          </div>

          <section className="quiz-card">
            <p className="eyebrow">CHECKPOINT · 1 DOMANDA</p>
            <h2>Cosa succede quando esegui <code>print("Analisi")</code>?</h2>
            <div className="answer-list">
              {[
                { id: "output", label: "La parola Analisi viene mostrata nell'output." },
                { id: "variable", label: "Viene creata automaticamente una variabile." },
                { id: "delete", label: "Il programma cancella la parola Analisi." },
              ].map((option) => (
                <button
                  className={answer === option.id ? "answer-option answer-selected" : "answer-option"}
                  key={option.id}
                  onClick={() => { setAnswer(option.id); setCompleted(false); }}
                  type="button"
                >
                  <span className="answer-radio">{answer === option.id ? "●" : "○"}</span>
                  {option.label}
                </button>
              ))}
            </div>
            {answer && (
              <div className={isCorrect ? "feedback feedback-correct" : "feedback feedback-wrong"} role="status">
                <strong>{isCorrect ? "✓ Esatto! +10 XP" : "Non ancora: riprova."}</strong>
                <p>{isCorrect ? "print() mostra il contenuto tra parentesi nell'area di output." : "Pensa alla funzione vista nell'esempio: serve a visualizzare un risultato."}</p>
              </div>
            )}
            {isCorrect && (
              <button className="primary-button" onClick={finishLesson} type="button">
                {completed ? "MISSIONE COMPLETATA ✓" : "CONCLUDI LA MISSIONE →"}
              </button>
            )}
            {completed && <p className="completion-note">Prima missione completata. Il prossimo passo sarà scrivere e provare il tuo primo codice.</p>}
          </section>
        </section>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="CODE-QUEST home">
          <span className="brand-mark">CQ</span>
          <span>CODE<span className="brand-accent">QUEST</span></span>
        </a>
        <span className="beta-label">ALPHA · 0.1</span>
      </header>

      <section className="hero">
        <p className="eyebrow">LA TUA PROSSIMA SKILL INIZIA QUI</p>
        <h1>Impara. Prova.<br /><span>Fai level up.</span></h1>
        <p className="hero-copy">Piccole missioni, concetti visuali e pratica concreta. Costruisci le tue competenze un livello alla volta.</p>
        <div className="hero-meta"><span>⚡ SESSIONI DA 10–15 MIN</span><span>◈ PERCORSI INTERATTIVI</span></div>
      </section>

      <section className="worlds-section" aria-labelledby="worlds-title">
        <div className="section-heading">
          <div><p className="eyebrow">SCEGLI IL TUO MONDO</p><h2 id="worlds-title">La tua Academy</h2></div>
          <span className="world-count">01 / 06</span>
        </div>
        <div className="world-grid">
          {worlds.map((world) => (
            <article className={world.active ? "world-card world-card-active" : "world-card"} key={world.title}>
              <div className="world-card-top">
                <span className="world-icon" aria-hidden="true">{world.icon}</span>
                <span className={world.active ? "status status-active" : "status"}>{world.status}</span>
              </div>
              <h3>{world.title}</h3><p>{world.detail}</p>
              {world.active ? <button className="start-button" onClick={openLesson} type="button">INIZIA LA PRIMA MISSIONE <span>↗</span></button> : <div className="locked-note">🔒 In arrivo</div>}
            </article>
          ))}
        </div>
      </section>
      <footer className="footer">
        <span>CODE-QUEST <span className="footer-muted">· BUILDING YOUR NEXT LEVEL</span></span>
        <span className="offline-indicator"><i /> OFFLINE FIRST</span>
      </footer>
    </main>
  );
}
