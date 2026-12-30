import {describe,it,expect} from "vitest";
import {SQL_MISSIONS} from "./sqlCurriculum";
import {sqlDemos} from "./sqlLessonData";
import {moveLessonPosition,normalizeLessonPosition,lessonStepDuration} from "./sqlLessonNavigation";
import {formatSql,sqlTokens} from "./sqlFormat";
describe("SQL visual lessons",()=>{
 it("provides at least two multi-step examples per mission, with valid snapshots",()=>{
  for(const mission of SQL_MISSIONS){
   const demos=sqlDemos(mission);expect(demos.length).toBeGreaterThanOrEqual(2);
   for(const demo of demos){expect(demo.steps.length).toBeGreaterThanOrEqual(2);expect(demo.query).toContain("\n");expect(demo.goal).not.toBe("");expect(demo.tip).not.toBe("");
    for(const step of demo.steps){expect(step.lines.length).toBeGreaterThan(0);expect(step.lines.every(i=>i>=0&&i<demo.query.split("\n").length)).toBe(true);expect(step.table.rows.every(r=>r.length===step.table.columns.length)).toBe(true);}
   }
  }
 });
 it("shows actual changes in order, membership, and count",()=>{
  const order=sqlDemos(SQL_MISSIONS[2]);expect(order[0].steps.at(-1)?.table.rows.map(r=>r[2])).toEqual([5,9,12,12,16]);expect(order[1].steps.at(-1)?.table.rows).toEqual([[5],[9],[12],[16]]);expect(order[2].steps.at(-1)?.table.rows.length).toBe(2);
  const where=sqlDemos(SQL_MISSIONS[1]);expect(where[0].steps.at(-1)?.table.rows.length).toBe(3);expect(where[1].steps.at(-1)?.table.rows.length).toBe(2);
  const having=sqlDemos(SQL_MISSIONS[5]);expect(having[0].steps.at(-1)?.table.rows).toEqual([[2,7]]);
  const joins=[sqlDemos(SQL_MISSIONS[6])[0],sqlDemos(SQL_MISSIONS[7])[0]];expect(joins.map(x=>x.steps.at(-1)?.table.rows.length)).toEqual([4,5]);
 });
 it("navigates every lesson in sequence, backwards too, and restores a valid saved step",()=>{
  for(const mission of SQL_MISSIONS){
   const demos=sqlDemos(mission),total=demos.reduce((n,d)=>n+d.steps.length,0);
   let pos=normalizeLessonPosition(demos,undefined);expect(pos).toEqual({demo:0,step:0});let visited=1;
   while(true){const next=moveLessonPosition(demos,pos,1);if(!next)break;expect(moveLessonPosition(demos,next,-1)).toEqual(pos);expect(normalizeLessonPosition(demos,next)).toEqual(next);pos=next;visited++;}
   expect(visited).toBe(total);expect(moveLessonPosition(demos,pos,1)).toBeNull();expect(normalizeLessonPosition(demos,{demo:99,step:1})).toEqual({demo:0,step:0});expect(normalizeLessonPosition(demos,{demo:0,step:-1})).toEqual({demo:0,step:0});
  }
  expect(lessonStepDuration("Una frase.")).toBeGreaterThanOrEqual(5000);
  expect(lessonStepDuration("parola ".repeat(30))).toBeGreaterThan(lessonStepDuration("Una frase."));
 });
 it("formats clauses while preserving SQL literals and tokens",()=>{
  expect(formatSql("SELECT nome,valore FROM riprese ORDER BY valore DESC LIMIT 2")).toBe("SELECT nome,valore\nFROM riprese\nORDER BY valore DESC\nLIMIT 2");
  const source="SELECT 'FROM x WHERE y', nome FROM t LEFT JOIN c ON t.id = c.id WHERE t.nome = 'GROUP BY'";
  const formatted=formatSql(source);expect(formatted).toContain("'FROM x WHERE y'");expect(formatted).toContain("\nLEFT JOIN c");expect(formatted).toContain("'GROUP BY'");
  expect(sqlTokens(source).filter(x=>x.text.trim()).map(x=>x.text)).toEqual(sqlTokens(formatted).filter(x=>x.text.trim()).map(x=>x.text));
 });
});
