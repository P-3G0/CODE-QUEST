import { useEffect, useState } from "react";

const lucideasLogo = new URL("../../../LUCIDEAS.png", import.meta.url).href;
const supermarketBackground = new URL("../../../Supermercato pixel art rétro 16-bit.png", import.meta.url).href;

type Stage = "character" | "intro" | "hq" | "briefing" | "market" | "lesson" | "quiz" | "challenge" | "complete";
type HeroId = "nerd" | "genius" | "office" | "rebel";

const STAGE_KEY = "codequest.turn-zero.stage.v1";
const HERO_KEY = "codequest.turn-zero.hero.v1";
const heroes: { id: HeroId; name: string; tag: string; portrait: string }[] = [
  { id: "nerd", name: "Il gamer", tag: "Ragazzo A · strategia e pazienza", portrait: "🎮" },
  { id: "genius", name: "La mente brillante", tag: "Ragazza B · logica e intuizione", portrait: "🧠" },
  { id: "office", name: "L'impiegato", tag: "Precisione · metodo e ordine", portrait: "👔" },
  { id: "rebel", name: "La ribelle", tag: "Creatività · soluzioni fuori schema", portrait: "⚡" },
];

type Props = {
  onBack: () => void;
  onOpenLab: (code: string) => void;
  onComplete: () => void;
  output: string;
};

function readStage(): Stage {
  try {
    const value = sessionStorage.getItem(STAGE_KEY);
    return value && ["character", "intro", "hq", "briefing", "market", "lesson", "quiz", "challenge", "complete"].includes(value) ? value as Stage : "character";
  } catch { return "character"; }
}

export default function SupermarketAdventure({ onBack, onOpenLab, onComplete, output }: Props) {
  const [stage, setStage] = useState<Stage>(readStage);
  const [hero, setHero] = useState<HeroId>(() => {
    try { return (localStorage.getItem(HERO_KEY) as HeroId) || "nerd"; } catch { return "nerd"; }
  });
  const [quizAnswer, setQuizAnswer] = useState("");
  const [wrongOutput, setWrongOutput] = useState(false);
  const [rewarded, setRewarded] = useState(false);

  function advance(next: Stage) {
    setStage(next);
    try { sessionStorage.setItem(STAGE_KEY, next); } catch { /* Session progress is optional. */ }
  }

  useEffect(() => {
    if (stage !== "challenge" || !output || output.startsWith("Codice pronto") || output.startsWith("Avvio di Python") || output.startsWith("Il risultato")) return;
    if (output.trim() === "Inventario pronto") {
      advance("complete");
      if (!rewarded) {
        onComplete();
        setRewarded(true);
      }
    } else {
      setWrongOutput(true);
    }
  }, [output, stage]);

  function chooseHero(id: HeroId) {
    setHero(id);
    try { localStorage.setItem(HERO_KEY, id); } catch { /* The selection remains active for this session. */ }
  }

  const selectedHero = heroes.find((item) => item.id === hero) ?? heroes[0];

  return (
    <main className="app-shell adventure-shell">
      <header className="topbar adventure-topbar">
        <button className="back-button" type="button" onClick={onBack}>← Academy</button>
        <a className="brand" href="/" onClick={(event) => event.preventDefault()}><span className="brand-mark">CQ</span><span>CODE<span className="brand-accent">QUEST</span></span></a>
        <span className="beta-label">TURNO ZERO · 16-BIT</span>
      </header>

      {stage === "character" && (
        <section className="adventure-intro">
          <p className="eyebrow">PRIMA DI INIZIARE · SCEGLI IL TUO PROTAGONISTA</p>
          <h1 className="adventure-title">La squadra<br /><span>sei tu.</span></h1>
          <p className="adventure-copy">Scegli chi affronterà il Turno Zero. Il personaggio crescerà insieme alle tue competenze.</p>
          <div className="hero-select-grid">
            {heroes.map((item) => <button key={item.id} type="button" className={hero === item.id ? "hero-select-card hero-select-active" : "hero-select-card"} onClick={() => chooseHero(item.id)}>
              <span className="hero-select-portrait">{item.portrait}</span><strong>{item.name}</strong><small>{item.tag}</small>{hero === item.id && <span className="hero-selected-mark">✓ SELEZIONATO</span>}
            </button>)}
          </div>
          <button className="primary-button adventure-cta" type="button" onClick={() => advance("intro")}>CONFERMA E INIZIA →</button>
        </section>
      )}

      {stage === "intro" && (
        <section className="adventure-intro adventure-logo-intro">
          <img className="lucideas-logo" src={lucideasLogo} alt="LUCIDEAS, creatore di CODE QUEST" />
          <p className="eyebrow">UNA PRODUZIONE LUCIDEAS</p>
          <h1 className="adventure-title">CODE QUEST<br /><span>TURNO ZERO</span></h1>
          <p className="adventure-copy">Non sei qui per guardare un tutorial. Sei qui per risolvere problemi veri, un bug alla volta.</p>
          <button className="primary-button adventure-cta" type="button" onClick={() => advance("hq")}>ENTRA NEL QUARTIER GENERALE →</button>
        </section>
      )}

      {stage === "hq" && (
        <section className="adventure-panel hq-panel">
          <p className="eyebrow">QUARTIER GENERALE · ORE 08:07</p>
          <div className="hq-scene">
            <div className="hq-terminal">CQ<span>_</span></div>
            <div className="hq-briefing"><span className="ada-avatar">A</span><div><strong>ADA · COORDINAMENTO MISSIONI</strong><p>«Finalmente. Abbiamo un problema urgente: un supermercato ha aperto le porte, ma il gestionale è completamente fuori uso. E il direttore sta già perdendo la pazienza.»</p></div></div>
          </div>
          <div className="adventure-dialogue"><strong>ADA</strong><p>«Ti guiderò io. Niente panico: useremo Python per rimettere in ordine le cose. Prima, però, dobbiamo arrivare sul posto.»</p></div>
          <div className="adventure-footer-actions"><span className="hero-chip">{selectedHero.portrait} {selectedHero.name}</span><button className="primary-button" type="button" onClick={() => advance("briefing")}>ASCOLTA IL BRIEFING →</button></div>
        </section>
      )}

      {stage === "briefing" && (
        <section className="adventure-panel">
          <p className="eyebrow">MISSIONE 01 · BRIEFING OPERATIVO</p>
          <h1 className="adventure-title">Il turno<br /><span>impossibile.</span></h1>
          <p className="adventure-copy">Un supermercato di quartiere, un inventario nel caos e un terminale che non riconosce più nemmeno il proprio nome.</p>
          <div className="mission-brief-card"><span className="mission-stamp">OBIETTIVO</span><strong>Riattivare il terminale inventario.</strong><p>Il primo passo è semplice: impartire un'istruzione a Python e verificare che il terminale risponda.</p><div className="mission-meta"><span>DIFFICOLTÀ · 1/5</span><span>RICOMPENSA · +50 XP</span><span>ABILITÀ · print()</span></div></div>
          <button className="primary-button adventure-cta" type="button" onClick={() => advance("market")}>RAGGIUNGI IL SUPERMERCATO →</button>
        </section>
      )}

      {stage === "market" && (
        <section className="market-world">
          <div className="market-world-heading"><div><p className="eyebrow">MONDO 01 · IL TURNO IMPOSSIBILE</p><h1>Supermercato <span>Pixel</span></h1></div><span className="market-status">● TERMINALE OFFLINE</span></div>
          <div className="market-art" role="img" aria-label="Ambientazione pixel art del supermercato">
            <img src={supermarketBackground} alt="Supermercato in stile pixel art 16-bit" />
            <div className="market-overlay-label">08:23 · APERTURA TRA 7 MINUTI</div>
          </div>
          <div className="market-interaction"><div className="market-npc"><span className="market-npc-avatar">🧑‍💼</span><div><strong>RESPONSABILE DEL NEGOZIO</strong><p>«Meno male che siete arrivati! Il terminale è bloccato. Se non riparte, oggi vendiamo a memoria!»</p></div></div><button className="primary-button" type="button" onClick={() => advance("lesson")}>AVVICINATI AL TERMINALE →</button></div>
          <div className="market-zones"><span className="zone-locked">🔒 ORTOFRUTTA</span><span className="zone-locked">🔒 MAGAZZINO</span><span className="zone-locked">🔒 CASSE</span></div>
        </section>
      )}

      {stage === "lesson" && (
        <section className="adventure-panel">
          <p className="eyebrow">TUTORIAL IN CONTESTO · PYTHON 01</p>
          <h1 className="adventure-title">Un'istruzione.<br /><span>Un risultato.</span></h1>
          <p className="adventure-copy">Il terminale aspetta un comando. In Python, <code>print()</code> mostra nell'output il testo o il valore che gli passi.</p>
          <div className="adventure-code"><span>TERMINALE · ESEMPIO</span><pre>print("Turno iniziato!")</pre><div>OUTPUT <strong>Turno iniziato!</strong></div></div>
          <div className="adventure-dialogue"><strong>ADA</strong><p>«La funzione <code>print()</code> visualizza un risultato. Non memorizza il testo: lo mostra. Ora controlliamo se hai capito.»</p></div>
          <button className="primary-button adventure-cta" type="button" onClick={() => advance("quiz")}>HO CAPITO · VERIFICA →</button>
        </section>
      )}

      {stage === "quiz" && (
        <section className="adventure-panel">
          <p className="eyebrow">CHECKPOINT · CONTROLLO DEL TERMINALE</p>
          <h1 className="adventure-title">Cosa fa <span>print()</span>?</h1>
          <div className="adventure-answer-list">
            {[["output", "Mostra il risultato nell'output."], ["variable", "Crea automaticamente una variabile."], ["delete", "Cancella il testo dal programma."]].map(([id, label]) => <button key={id} type="button" className={quizAnswer === id ? "adventure-answer selected" : "adventure-answer"} onClick={() => setQuizAnswer(id)}><span>{quizAnswer === id ? "●" : "○"}</span>{label}</button>)}
          </div>
          {quizAnswer === "output" && <p className="adventure-feedback">✓ Esatto. Il terminale ha ricevuto il primo comando.</p>}
          {quizAnswer !== "" && quizAnswer !== "output" && <p className="adventure-feedback adventure-feedback-wrong">Non ancora. Ripensa a cosa compare nell'esempio.</p>}
          <button className="primary-button adventure-cta" type="button" disabled={quizAnswer !== "output"} onClick={() => advance("challenge")}>SBLOCCA IL LABORATORIO →</button>
        </section>
      )}

      {stage === "challenge" && (
        <section className="adventure-panel">
          <p className="eyebrow">LABORATORIO · PROVA REALE</p>
          <h1 className="adventure-title">Riavvia il <span>terminale.</span></h1>
          <div className="mission-brief-card"><strong>La tua consegna</strong><p>Scrivi ed esegui un programma Python che mostri esattamente il testo:</p><pre className="expected-output">Inventario pronto</pre><p>Puoi partire dall'esempio già preparato e modificarlo nel laboratorio.</p></div>
          {wrongOutput && <p className="adventure-feedback adventure-feedback-wrong">Il terminale non ha ricevuto il messaggio atteso. Correggi il codice e riprova.</p>}
          <button className="primary-button adventure-cta" type="button" onClick={() => onOpenLab('print("Inventario pronto")')}>APRI IL LABORATORIO PYTHON →</button>
          <p className="adventure-hint">Dopo l'esecuzione, torna qui con il pulsante «← Lezione» per verificare la missione.</p>
        </section>
      )}

      {stage === "complete" && (
        <section className="adventure-panel adventure-complete">
          <div className="mission-complete-mark">✓</div>
          <p className="eyebrow">MISSIONE 01 · COMPLETATA</p>
          <h1 className="adventure-title">Terminale <span>riattivato!</span></h1>
          <p className="adventure-copy">Il gestionale è di nuovo online. Il responsabile tira un sospiro di sollievo. Ma sul monitor compare un messaggio inatteso…</p>
          <div className="mystery-clue"><span>NUOVO INDIZIO · FILE TROVATO</span><strong>turno_zero.log</strong><p>«Se il magazzino è vuoto, cercate dove nessuno guarda mai.»</p></div>
          <div className="mission-meta"><span>+50 XP</span><span>NUOVA ZONA · ORTOFRUTTA</span><span>SKILL · OUTPUT PYTHON</span></div>
          <button className="primary-button adventure-cta" type="button" onClick={() => { try { sessionStorage.setItem(STAGE_KEY, "market"); } catch { /* no-op */ } setStage("market"); }}>ESPLORA IL MONDO →</button>
          <button className="secondary-button adventure-cta" type="button" onClick={onBack}>TORNA ALL'ACADEMY</button>
        </section>
      )}
    </main>
  );
}
