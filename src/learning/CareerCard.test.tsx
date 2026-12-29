import {describe,it,expect} from "vitest";
import {renderToStaticMarkup} from "react-dom/server";
import CareerCard,{CharacterProfile} from "./CareerCard";
import {aggregateAcademy,type CourseProgress} from "../game/academy";
import {careerSnapshot} from "../game/career";
const course=(id:CourseProgress["course"],xp:number,completed:number,awards:CourseProgress["awards"]):CourseProgress=>({course:id,xp,completed,total:12,level:2,rank:"Apprendista",certified:false,bossWon:false,started:true,checkpoint:"Briefing",awards});
describe("character dossier",()=>{
 it("exposes the portrait as a button and displays the actual evolution and course-grouped trophies",()=>{
  const py=course("python",200,2,[{id:"python:variables",course:"python",symbol:"VAR",name:"Chip",description:"Variabili"},{id:"python:conditions",course:"python",symbol:"IF",name:"Chiave",description:"Condizioni"}]);
  const sql=course("sql",100,1,[{id:"sql:select",course:"sql",symbol:"SQL",name:"Tavoletta",description:"SELECT e FROM"}]);
  const academy=aggregateAcademy([py,sql]),career=careerSnapshot();
  const summary=renderToStaticMarkup(<CareerCard character="impiegato" career={career} academy={academy} compact/>);
  expect(summary).toContain('aria-label="Apri scheda personaggio"');
  const html=renderToStaticMarkup(<CharacterProfile character="impiegato" career={career} academy={academy} awards={academy.awards} onClose={()=>{}}/>);
  expect(html).toContain("impiegato/evolution-2-portrait.webp");
  expect(html).toContain("Rivedi evoluzione");expect(html).toContain("300 XP");expect(html).toContain("Evoluzione 2/5");
  expect(html).toContain('aria-label="Oggetti Python"');expect(html).toContain('aria-label="Oggetti SQL"');
  expect(html.match(/data-reward-art=/g)).toHaveLength(3);
  expect(html).toContain('aria-label="Avanzamento Python"');expect(html).toContain('aria-label="Avanzamento SQL"');
 });
 it("shows meaningful empty states for a new character",()=>{
  const academy=aggregateAcademy([]),career=careerSnapshot();
  const html=renderToStaticMarkup(<CharacterProfile character="hacker" career={career} academy={academy} awards={[]} onClose={()=>{}}/>);
  expect(html).not.toContain("Rivedi evoluzione");expect(html).toContain("hacker/portrait.png");expect(html).toContain("Non hai ancora iniziato un corso.");expect(html).toContain("Non hai ancora conquistato oggetti.");
 });
});
