import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import QuizInteraction from "./QuizInteraction";

const base = { question: "Quale confronto è vero?", code:"3 < 3", options:["True","False","Errore"], correctIndex:1,
  explanation:"Il confronto è strettamente minore, quindi è falso.", example:{expression:"3 < 3",result:"False"},
  index:11, total:20, label:"ESERCIZIO" as const, attempt:1, onAnswer:()=>{}, onNext:()=>{}, nextLabel:"Prossimo esercizio" };
describe("shared quiz interaction",()=>{
  it("shows question, code and immediate answer buttons before answering",()=>{
    const html=renderToStaticMarkup(<QuizInteraction {...base} selectedIndex={null}/>);
    expect(html).toContain("Quale confronto");
    expect(html).toContain("3 &lt; 3");
    expect(html.match(/class="quiz-option"/g)).toHaveLength(3);
    expect(html).toContain('value="11"');
    expect(html).not.toContain("class=\"quiz-feedback\"");
    expect(html).not.toContain("Conferma");
  });
  it("keeps the original question and shows a single green answer and explanation",()=>{
    const html=renderToStaticMarkup(<QuizInteraction {...base} selectedIndex={1}/>);
    expect(html).toContain("RISPOSTA CORRETTA");
    expect(html).toContain("Quale confronto");
    expect(html.match(/quiz-answer-tile/g)).toHaveLength(1);
    expect(html).toContain("quiz-answer-tile is-correct");
    expect(html).toContain("Il confronto è strettamente minore");
    expect(html).toContain("quiz-example");
    expect(html).toContain('value="12"');
    expect(html).toContain("Prossimo esercizio");
  });
  it("distinguishes the user's wrong answer and the correct answer, without relying on color alone",()=>{
    const html=renderToStaticMarkup(<QuizInteraction {...base} selectedIndex={0}/>);
    expect(html).toContain("RISPOSTA ERRATA");
    expect(html).toContain('quiz-answer-tile is-incorrect"><span>La tua risposta</span><strong>True');
    expect(html).toContain('quiz-answer-tile is-correct"><span>Risposta corretta</span><strong>False');
    expect(html).toContain("Spiegazione");
    expect(html).not.toContain('class="quiz-option"');
  });
  it("supports the entry test and omits examples when not authored",()=>{
    const html=renderToStaticMarkup(<QuizInteraction {...base} label="DOMANDA" attempt={undefined} example={undefined} selectedIndex={2}/>);
    expect(html).toContain("DOMANDA");
    expect(html).not.toContain("Tentativo");
    expect(html).not.toContain("quiz-example");
    expect(html).toContain("Spiegazione");
  });
});

it("renders multiline feedback as individual points and highlights type names",()=>{
  const html=renderToStaticMarkup(<QuizInteraction {...base} selectedIndex={1} explanation={"\x60float\x60 indica un numero decimale.\nIn Python si usa il punto."}/>);
  expect(html).toContain('class="explanation-points"');
  expect(html).toContain('class="concept-code type-decimal">float</code>');
  expect(html).toContain("In Python si usa il punto.");
});


it("separates the data, rule and final question, preserving code and line breaks",()=>{
  const question="Dati del cliente:\n`tessera = True`\n`totale = 3`\n\nRegola: tessera valida E totale almeno 5.\n\nIl cliente ha diritto allo sconto?";
  const html=renderToStaticMarkup(<QuizInteraction {...base} question={question} code={undefined} options={["No","Sì","Sempre","Errore"]} correctIndex={0} selectedIndex={null}/>);
  expect(html).toContain('class="quiz-question quiz-question-multiline"');
  expect(html.match(/class="quiz-question-context"/g)).toHaveLength(2);
  expect(html).toContain('tessera = True</code>\n<code');
  expect(html).toContain('totale = 3</code>');
  expect(html).toContain('class="quiz-question-request">Il cliente ha diritto allo sconto?');
  expect(html).not.toContain('quiz-feedback');
});
