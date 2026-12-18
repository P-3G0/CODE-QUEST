import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import VariablesMission from "./VariablesMission";
import CharacterSelect from "./CharacterSelect";
import CourseMenu from "./CourseMenu";
import { MissionBriefing, VariablesLesson, MethodLesson } from "./VariablesLessons";

describe("optional placement and mission review content", () => {
  it("offers direct entry without a placement result", () => {
    const markup = renderToStaticMarkup(<CourseMenu onPlay={() => {}} hasProgress={false} />);
    expect(markup).toContain("Inizia senza test");
    expect(markup).toContain("Fai il test di livello");
    expect(markup).toContain("facoltativo");
  });
  it("renders all four heroes and restart controls", () => { const selection = renderToStaticMarkup(<CharacterSelect onChoose={() => {}} />); for (const name of ["Il Nerd","La Secchiona","Impiegato","Hacker"]) expect(selection).toContain(name); expect(renderToStaticMarkup(<CourseMenu onPlay={()=>{}} hasProgress onRestart={()=>true}/>)).toContain("RICOMINCIA MISSIONI"); });
  it("offers resume without a placement result", () => {
    expect(renderToStaticMarkup(<CourseMenu onPlay={() => {}} hasProgress />)).toContain("Riprendi la missione");
  });
  it("shares the briefing and both teaching modules", () => {
    const briefing = renderToStaticMarkup(<MissionBriefing />);
    expect(briefing).toContain("Lucia");
    expect(briefing).toContain("€2,50");
    expect(briefing).toContain("quantità");
    expect(renderToStaticMarkup(<VariablesLesson />)).toContain("float");
    expect(renderToStaticMarkup(<MethodLesson />)).toContain("Individua i dati");
  });
});

describe("independent mission screens",()=>{
  it("keeps the validated guided code and its result on step 3 until explicit continuation",()=>{
    vi.stubGlobal("localStorage",{getItem:()=>JSON.stringify({briefingDone:true,lessonDone:true,exercisePassed:true,guidedLabDone:true,guidedOutput:"5.0"})});
    const props={onAdvance:()=>{},onWorkingChanged:()=>{},onUnlockRoute:()=>{},onPriceUpdated:()=>{},onEncounterUpdated:()=>{}};
    try {
      const lab=renderToStaticMarkup(<VariablesMission stopId="shelves" {...props}/>);
      expect(lab).toContain("Risultato del codice");expect(lab).toContain("5.0");expect(lab).toContain("Laboratorio guidato Python");expect(lab).toContain("Vai alla scrittura autonoma");
      const lesson=renderToStaticMarkup(<VariablesMission stopId="lesson" {...props}/>);
      expect(lesson).toContain("che cos");expect(lesson).not.toContain("Laboratorio guidato Python");
      const briefing=renderToStaticMarkup(<VariablesMission stopId="entrance" {...props}/>);
      expect(briefing).toContain("Vai alla lezione");expect(briefing).not.toContain("Laboratorio guidato Python");
    } finally {vi.unstubAllGlobals();}
  });
});

it("renders answer buttons without an extra confirmation step",()=>{
  vi.stubGlobal("localStorage",{getItem:()=>JSON.stringify({briefingDone:true,lessonDone:true})});
  try {
    const quiz=renderToStaticMarkup(<VariablesMission stopId="produce" onAdvance={()=>{}} onWorkingChanged={()=>{}} onUnlockRoute={()=>{}} onPriceUpdated={()=>{}} onEncounterUpdated={()=>{}} />);
    expect(quiz).toContain('class="quiz-option"');
    expect(quiz).not.toContain("Conferma risposta");
    expect(quiz).toContain("ESERCIZIO");
  } finally {vi.unstubAllGlobals();}
});
