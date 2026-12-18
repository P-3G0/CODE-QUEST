import { useState } from "react";
import { PLACEMENT_QUESTIONS, PLACEMENT_KEY, PLACEMENT_PASS, TIER_NAMES, placementResult, placementScore, readPlacement, type PlacementTier, type PlacementResult } from "./placement";

const courses = [
  { title: "Python", icon: "Py", description: "Programmazione, logica e automazione.", available: true },
  { title: "SQL", icon: "SQL", description: "Interroga e organizza i database." },
  { title: "Data Analytics", icon: "DA", description: "Trasforma i dati in informazioni." },
  { title: "Excel", icon: "XL", description: "Formule, tabelle e automazione." },
  { title: "Power BI", icon: "BI", description: "Analisi e dashboard interattive." },
  { title: "Statistica", icon: "Σ", description: "Comprendi e interpreta i dati." },
  { title: "AI", icon: "AI", description: "Impara a usare l’intelligenza artificiale." }
] as const;

export default function CourseMenu({ onPlay, hasProgress }: { onPlay: () => void; hasProgress: boolean }) {
  const [result, setResult] = useState<PlacementResult | null>(readPlacement);
  const [testing, setTesting] = useState(false);
  const [tier, setTier] = useState<PlacementTier>("medium");
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [mediumScore, setMediumScore] = useState<number | null>(null);
  const [regressing, setRegressing] = useState(false);
  const questions = PLACEMENT_QUESTIONS[tier];
  const index = answers.length;
  const question = questions[index];

  function start() {
    setTesting(true); setTier("medium"); setAnswers([]); setSelected(null); setConfirmed(false); setMediumScore(null); setRegressing(false);
  }
  function next() {
    if (selected === null || !confirmed) return;
    const updated = [...answers, selected];
    setSelected(null); setConfirmed(false);
    if (updated.length < questions.length) { setAnswers(updated); return; }
    const score = placementScore(tier, updated);
    if (tier === "medium" && score < PLACEMENT_PASS) {
      setMediumScore(score); setRegressing(true); return;
    }
    const assessed = placementResult(tier === "medium" ? score : mediumScore!, tier === "basic" ? score : null);
    if (!assessed) return;
    setResult(assessed); setTesting(false);
    try { localStorage.setItem(PLACEMENT_KEY, JSON.stringify(assessed)); } catch { /* storage unavailable */ }
  }

  return (
    <main className="app-shell course-shell">
      <header className="course-top"><span className="course-wordmark">CODE QUEST <span>2.0</span></span>{testing && <button className="scene-back" onClick={() => setTesting(false)}>← Menu corsi</button>}</header>
      {testing ? <section className="placement-panel mission-card" aria-label="Test di livello Python">
        <header className="mission-header"><div><p className="eyebrow">PYTHON · TEST DI LIVELLO</p><h2>{TIER_NAMES[tier]}</h2></div></header>
        <div className="mission-content">
        {regressing ? <>
          <h3>{mediumScore}/10 · Valutiamo le basi</h3>
          <p>La soglia per Modalità provvisoria è 9/10. Passiamo a 10 domande di base per individuare il punto di partenza più adatto. Non perdi alcun progresso.</p>
          <button className="mission-primary" onClick={() => { setTier("basic"); setAnswers([]); setRegressing(false); }}>Continua con Spegni e riavvia</button>
        </> : <>
          <div className="placement-progress"><span>Domanda {index + 1} di 10</span><progress max={10} value={index + Number(confirmed)} /></div>
          {confirmed ? <>
            <div className="quiz-feedback" role="status">
              <span className={"quiz-result " + (selected === question.correct ? "correct" : "incorrect")}>{selected === question.correct ? "✓ Risposta corretta!" : "✕ Risposta errata"}</span>
              <div className="quiz-correct-answer"><span>Risposta corretta</span><strong>{question.options[question.correct]}</strong></div>
              <div className="quiz-explanation"><h3>Spiegazione</h3><p>{question.explanation}</p></div>
            </div>
            <button className="mission-primary" onClick={next}>{index === 9 ? "Vedi risultato" : "Prossima domanda"}</button>
          </> : <>
            <h3>{question.question}</h3>
            {question.code && <pre className="lesson-code"><code>{question.code}</code></pre>}
            <div className="quiz-options">{question.options.map((option, i) => <button key={i} className={"quiz-option" + (selected === i ? " selected" : "")} aria-pressed={selected === i} onClick={() => setSelected(i)}>{String.fromCharCode(65 + i)}. {option}</button>)}</div>
            <button className="mission-primary" disabled={selected === null} onClick={() => setConfirmed(true)}>Conferma risposta</button>
          </>}
        </>}
        </div>
      </section> : <>
        <section className="course-hero">
          <div className="course-hero-copy"><p className="eyebrow">TURNO ZERO</p><h1>Impara. Risolvi. Evolvi.</h1><p>Entra in un’avventura dove il codice è il tuo superpotere. Affronta missioni reali, impara attraverso lezioni e laboratori, supera le verifiche e sfida i Boss per far crescere il tuo personaggio.</p><div className="course-loop">Lezione → Laboratorio → Verifica → Codice → Boss</div></div>
          <img src={import.meta.env.BASE_URL + "assets/worlds/supermarket/01-ingresso.webp"} alt="Il supermercato pixel art, prima missione di Python" />
        </section>
        <div className="course-section-heading"><h2>Scegli il tuo corso</h2><p>Il test di ingresso individua il punto di partenza, non assegna XP né sblocca le prove.</p></div>
        <section className="course-grid" aria-label="Corsi">
          <article className="course-card course-active">
            <div className="course-card-heading"><span className="course-icon">Py</span><div><h3>Python</h3><span className="course-available">Disponibile · Prima missione</span></div></div>
            <p>Programmazione, logica e automazione. Inizia dalle variabili nel supermercato.</p>
            {result ? <div className="placement-summary">
              <span>Livello consigliato</span><strong>{TIER_NAMES[result.recommended]}</strong>
              <span>Medio: {result.mediumScore}/10{result.basicScore !== null ? " · Base: " + result.basicScore + "/10" : ""}</span>
              {result.recommended === "medium" ? <p>Il percorso medio non è ancora giocabile. Puoi provare la missione base senza perdere il risultato del test.</p> : result.basicScore !== null && result.basicScore < PLACEMENT_PASS ? <p>Ti consigliamo di iniziare dalle basi con lezioni e laboratorio guidato.</p> : <p>Inizia dalla missione disponibile per dimostrare la competenza pratica.</p>}
            </div> : <p className="placement-summary">Test adattivo: si parte dal medio, si passa alle basi se necessario. 10 domande per prova, soglia 9/10.</p>}
            <div className="course-actions">
              {result ? <><button className="mission-primary" onClick={onPlay}>{hasProgress ? "Riprendi la missione" : "Inizia la missione"}</button><button className="scene-back" onClick={start}>Ripeti test di livello</button></> : <button className="mission-primary" onClick={start}>Fai il test di livello →</button>}
            </div>
          </article>
          {courses.slice(1).map(course => <article key={course.title} className="course-card course-locked"><div className="course-card-heading"><span className="course-icon">{course.icon}</span><div><h3>{course.title}</h3><span className="course-coming">COMING SOON</span></div></div><p>{course.description}</p></article>)}
        </section>
      </>}
    </main>
  );
}
