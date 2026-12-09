const learningWorlds = [
  { icon: "🐍", title: "Python", detail: "Il tuo primo percorso", status: "IN ARRIVO", active: true },
  { icon: "🗃️", title: "SQL", detail: "Interroga i dati", status: "PROSSIMAMENTE", active: false },
  { icon: "📊", title: "Data Analytics", detail: "Dai dati alle decisioni", status: "PROSSIMAMENTE", active: false },
];

export default function App() {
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
        <p className="hero-copy">
          Piccole missioni, concetti visuali e pratica concreta.
          Costruisci le tue competenze un livello alla volta.
        </p>
        <div className="hero-meta">
          <span>⚡ SESSIONI DA 10–15 MIN</span>
          <span>◈ PERCORSI INTERATTIVI</span>
        </div>
      </section>

      <section className="worlds-section" aria-labelledby="worlds-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SCEGLI IL TUO MONDO</p>
            <h2 id="worlds-title">La tua Academy</h2>
          </div>
          <span className="world-count">01 / 06</span>
        </div>
        <div className="world-grid">
          {learningWorlds.map((world) => (
            <article className={world.active ? "world-card world-card-active" : "world-card"} key={world.title}>
              <div className="world-card-top">
                <span className="world-icon" aria-hidden="true">{world.icon}</span>
                <span className={world.active ? "status status-active" : "status"}>{world.status}</span>
              </div>
              <h3>{world.title}</h3>
              <p>{world.detail}</p>
              {world.active ? (
                <button className="start-button" type="button" disabled>
                  PERCORSO IN PREPARAZIONE <span aria-hidden="true">↗</span>
                </button>
              ) : (
                <div className="locked-note">🔒 In arrivo</div>
              )}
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
