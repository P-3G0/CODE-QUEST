import {describe,it,expect} from "vitest";
import {assembledCode,puzzleBlocks,solutionBlocks,validSelection} from "./codePuzzleLogic";
import {SQL_MISSIONS} from "./sqlCurriculum";
import {getModule,ALL_EXTRA_TOPIC_IDS} from "./pythonModules";
describe("code puzzles",()=>{
 it("preserves Python indentation and supports alternative assembly",()=>{
  const code='if x > 0:\n    print("SÌ")\nelse:\n    print("NO")';
  const blocks=puzzleBlocks(code,"python",0);
  expect(assembledCode(blocks,[0,1,2,3])).toBe(code);
  expect(assembledCode(blocks,[0,3,2,1])).not.toBe(code);
  expect(validSelection([0,0,9,2,1,4,3],blocks,4)).toEqual([0,2,1,4]);
  expect(blocks).toEqual(puzzleBlocks(code,"python",0));
 });
 it("provides at least two real blocks for every available Python guided exercise",()=>{
  for(const id of ALL_EXTRA_TOPIC_IDS)for(const run of [0,1,7]){
   const code=getModule(id)!.practices(run).guided.solution;
   const lines=solutionBlocks(code,"python"),blocks=puzzleBlocks(code,"python",run);
   expect(lines.length).toBeGreaterThanOrEqual(2);
   expect(blocks.length).toBe(lines.length+1);
   expect(blocks.filter(b=>b.id<lines.length).map(b=>b.id)).not.toEqual(lines.map((_,i)=>i));
   expect(assembledCode(blocks,lines.map((_,i)=>i))).toBe(lines.join("\n"));
  }
 });
 it("keeps all guided SQL clauses and nested expressions intact",()=>{
  for(const mission of SQL_MISSIONS){
   const code=mission.tasks[0].query,lines=solutionBlocks(code,"sql"),blocks=puzzleBlocks(code,"sql",3);
   expect(lines.length).toBeGreaterThanOrEqual(2);
   expect(assembledCode(blocks,lines.map((_,i)=>i)).replace(/\s+/g," ")).toBe(code.replace(/\s+/g," "));
   expect(blocks.length).toBe(lines.length+1);
  }
  expect(solutionBlocks("SELECT a FROM t WHERE a > (SELECT AVG(a) FROM t)","sql")).toEqual(["SELECT a","FROM t","WHERE a > (SELECT AVG(a) FROM t)"]);
  expect(solutionBlocks("SELECT a FROM t LEFT JOIN u ON t.id=u.id","sql")).toEqual(["SELECT a","FROM t","LEFT JOIN u","ON t.id=u.id"]);
 });
});
