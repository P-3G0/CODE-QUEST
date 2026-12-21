import { ConceptCode, TeachingBlock } from "./TeachingContent";
export function CyclesBriefing({characterName}:{characterName:string}){
 return <><p className="eyebrow">VIVAIO PIANTE FINTE</p><h3>Il vivaio delle piante che non crescono</h3><div className="mission-callout"><strong>Ornella · Vivaista</strong><p>«Sono venuta a controllare il vivaio: numerano i pezzi a mano, perdono il conto e scartano piante perfette. Puoi automatizzare la verifica del lotto?»</p></div><div className="mission-callout"><strong>{characterName}</strong><p>«Un ciclo per ripetere l'operazione senza perdere il conto. Ci penso io!»</p></div></>;
}
export function CyclesLesson(){
  return <div className="teaching-lesson">
    <h3>Ripetere senza riscrivere il codice</h3>
    <TeachingBlock title="Il ciclo for">
      <ul className="teaching-points"><li><ConceptCode>for</ConceptCode> esegue un blocco per ogni valore della sequenza.</li><li>Le istruzioni da ripetere sono indentate.</li><li>La riga del ciclo termina con <ConceptCode>:</ConceptCode>.</li></ul>
      <pre className="lesson-code"><code>{"for i in range(4):\n    print(i)\n# 0, 1, 2, 3"}</code></pre>
    </TeachingBlock>
    <TeachingBlock title="range(): inizio, fine e passo">
      <ul className="teaching-points"><li><ConceptCode>range(4)</ConceptCode> genera 0, 1, 2, 3.</li><li><ConceptCode>range(1, 4)</ConceptCode> genera 1, 2, 3.</li><li><ConceptCode>range(2, 7, 2)</ConceptCode> genera 2, 4, 6. Il terzo argomento è il passo.</li><li>Il limite finale è <strong>escluso</strong>.</li><li>Per arrivare a n incluso usa <ConceptCode>range(1, n+1)</ConceptCode>.</li></ul>
    </TeachingBlock>
    <TeachingBlock title="Contare e sommare">
      <pre className="lesson-code"><code>{"totale = 0\nfor i in range(1, 4):\n    totale = totale + i\nprint(totale)  # 6"}</code></pre>
      <ol className="teaching-points"><li>Inizializza l'accumulatore a 0 <strong>prima del ciclo</strong>.</li><li>Aggiorna il totale a ogni iterazione.</li><li>Stampa il risultato finale <strong>fuori dal ciclo</strong>.</li></ol>
      <div className="teaching-note">Esempio: 0 + 1 + 2 + 3 = <strong>6</strong>.</div>
    </TeachingBlock>
    <TeachingBlock title="Selezionare con una condizione">
      <ul className="teaching-points"><li><ConceptCode>%</ConceptCode> calcola il resto di una divisione.</li><li><ConceptCode>i % 3 == 0</ConceptCode> è vero quando i è divisibile per 3.</li><li>Un <ConceptCode>if</ConceptCode> nel ciclo conta solo i pezzi che rispettano la condizione.</li></ul>
      <pre className="lesson-code"><code>{"difetti = 0\nfor i in range(1, 7):\n    if i % 3 == 0:\n        difetti = difetti + 1\nprint(difetti)  # 2"}</code></pre>
      <div className="teaching-note">Vengono contate soltanto le posizioni 3 e 6.</div>
    </TeachingBlock>
    <TeachingBlock title="Casi limite" variant="check"><ul className="teaching-points"><li>Un lotto da 0 pezzi non entra nel ciclo.</li><li>Il contatore deve restare 0.</li><li>Controlla sempre che l'ultimo pezzo sia incluso quando richiesto.</li></ul></TeachingBlock>
  </div>;
}
export function CyclesMethod(){
  return <div className="teaching-lesson"><h3>Dal lotto al programma</h3><TeachingBlock title="Metodo in 4 passaggi" variant="task"><ol className="teaching-points"><li>Individua quanti pezzi devi trattare.</li><li>Inizializza a zero il contatore.</li><li>Ripeti la verifica e aggiorna il contatore.</li><li>Stampa il risultato finale fuori dal ciclo.</li></ol></TeachingBlock></div>;
}
