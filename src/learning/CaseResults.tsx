import type { CaseReport } from "./codeVerification";

export default function CaseResults({reports}:{reports:readonly CaseReport[]}){
 if(!reports.length)return null;
 const passed=reports.filter(c=>c.passed).length;
 return <section className="case-results" aria-label="Dettaglio casi di prova">
  <h4>Test eseguiti: {passed}/{reports.length} superati</h4>
  {reports.map((c,i)=><details key={i} open={!c.passed} className={"case-result "+(c.passed?"case-pass":"case-fail")}>
    <summary>{c.passed?"✓":"✗"} Caso {i+1} · {c.passed?"Superato":"Non superato"}</summary>
    <div className="case-result-grid">
     <div><strong>Dati del test</strong><pre>{c.data}</pre></div>
     <div><strong>Atteso</strong><pre>{c.expected}</pre></div>
     <div><strong>Ottenuto</strong><pre>{c.actual||"(nessun output)"}</pre></div>
    </div>
    {c.error&&<pre className="python-output error">{c.error}</pre>}
  </details>)}
 </section>;
}
