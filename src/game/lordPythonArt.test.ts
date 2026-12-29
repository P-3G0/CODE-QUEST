import {describe,expect,it} from "vitest";
import {LORD_FORMS,lordAtlasFile,lordFrame,lordQuizPose,lordFinalPose} from "./lordPythonArt";
describe("Lord Python art",()=>{
 it("maps the four encounters and final boss to distinct evolution atlases",()=>{
  expect([1,2,3,4,5].map(n=>LORD_FORMS[n as keyof typeof LORD_FORMS])).toEqual(["Scienziato Pazzo","Genio Bionico","Professor Cyber","Tiranno Cibernetico","Cyber-Imperatore"]);
  expect(new Set(([1,2,3,4,5] as const).map(lordAtlasFile)).size).toBe(5);
  expect(["idle","taunt","triumph","defeat"].map(p=>lordFrame(p as Parameters<typeof lordFrame>[0]))).toEqual([0,1,2,3]);
 });
 it("reacts to wins, wrong answers, failed encounters and retries",()=>{
  expect(lordQuizPose(false,false,false,null)).toBe("idle");
  expect(lordQuizPose(false,false,false,1,1)).toBe("taunt");
  expect(lordQuizPose(false,false,false,0,1)).toBe("triumph");
  expect(lordQuizPose(false,true,false,null)).toBe("triumph");
  expect(lordQuizPose(true,true,true,null)).toBe("defeat");
  expect(lordFinalPose(false,false,true)).toBe("taunt");
  expect(lordFinalPose(false,true,false)).toBe("triumph");
  expect(lordFinalPose(true,false,false)).toBe("defeat");
 });
});
