import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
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
