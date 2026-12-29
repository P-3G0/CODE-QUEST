import {describe,it,expect} from "vitest";
import {dialoguePages,briefingSpeech,speechDuration} from "./sceneDialogue";
import {MISSION_SCENARIOS} from "./missionContract";
import {getMissionVariant,money} from "./missionVariants";
describe("scene comic dialogue",()=>{
 it("preserves every word and speaker across phone-sized panels",()=>{
  const text="Questo è un dialogo molto lungo. ".repeat(12).trim();
  const pages=dialoguePages([{text,name:"NPC",actor:"boss",x:75}]);
  expect(pages.length).toBeGreaterThan(1);
  expect(pages.map(p=>p.text).join(" ")).toBe(text);
  expect(pages.every(p=>p.text.length<=105&&p.actor==="boss"&&p.x===75&&p.name==="NPC")).toBe(true);
 });
 it("keeps the active supermarket data and presenter consistent",()=>{
  const variant=getMissionVariant(2);
  const lines=briefingSpeech("variables",2,"Il Nerd",75,25);
  expect(lines[0].name).toBe(MISSION_SCENARIOS.variables.presenter.name);
  expect(lines[0].text).toContain(variant.guided.label);
  expect(lines[0].text).toContain(money(variant.guided.price));
  expect(lines[1].actor).toBe("hero");
 });
 it("bounds speech animation duration",()=>{
  expect(speechDuration("a")).toBe(1700);
  expect(speechDuration("a".repeat(200))).toBe(4200);
 });
});
