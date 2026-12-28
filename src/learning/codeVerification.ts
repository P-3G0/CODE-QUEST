import { conditionCaseProgram } from "./conditions";
import { practiceProgram, type Practice } from "./pythonModules";
import { matchesMoneyOutput } from "./missionVariants";

export type TestProgram={code:string;data:string;expected:string;numeric?:boolean};
export type CaseExecution={ok:true;output:string}|{ok:false;error:string};
export type CaseReport={data:string;expected:string;actual:string;passed:boolean;error?:string};

export const singleTest=(code:string,data:string,expected:string,numeric=false):TestProgram[]=>[{code,data,expected,numeric}];
export function conditionTests(code:string,cases:{inputs:Record<string,number|boolean>;expected:string}[],constants:Record<string,number|boolean>={}):TestProgram[]{
 return cases.map(c=>({code:conditionCaseProgram(code,[c]),expected:c.expected,
  data:[...Object.entries(c.inputs).map(([name,value])=>name+" = "+(typeof value==="boolean"?(value?"True":"False"):value)),...Object.entries(constants).map(([name,value])=>name+" (regola) = "+value)].join("\n")}));
}
export function practiceTests(code:string,exercise:Practice):TestProgram[]{
 return exercise.cases.map(c=>({code:practiceProgram(code,{...exercise,cases:[c]}),data:c.setup||"Nessun dato iniziale",expected:c.expected}));
}
export function compareTests(tests:readonly TestProgram[],results:readonly CaseExecution[]):CaseReport[]{
 return tests.map((test,i)=>{
   const result=results[i];
   if(!result||!result.ok)return {data:test.data,expected:test.expected,actual:"—",passed:false,error:result&&!result.ok?result.error:"Caso non eseguito"};
   return {data:test.data,expected:test.expected,actual:result.output.trim(),passed:test.numeric?matchesMoneyOutput(result.output,Number(test.expected)):result.output.trim().replace(/\r/g,"")===test.expected.trim()};
 });
}
