export type PuzzleLanguage = "python" | "sql";
export type CodeBlock = {id:number; text:string};

export function solutionBlocks(solution:string,language:PuzzleLanguage,fine=false):string[]{
 if(language==="python"){
  const lines=solution.split("\n");
  // A single print expression still makes a meaningful puzzle: keep the
  // function, expression and closing bracket separate. Newlines inside the
  // parentheses are legal Python; the indentation is shown explicitly.
  const call=lines.length===1?/^print\((.+)\)$/.exec(solution):null;
  if(call)return ["print(","    "+call[1],")"];
  return lines.filter(line=>line.trim()!=="");
 }
 // Split SQL at top-level clause boundaries only. Parentheses and quoted
 // literals remain intact, including window expressions and nested SELECTs.
 const parts:string[]=[];let start=0,depth=0,quote="";
 for(let i=0;i<solution.length;i++){
  const c=solution[i];
  if(quote){if(c===quote){if(solution[i+1]===quote)i++;else quote="";}continue;}
  if(c==="'"||c==='"'){quote=c;continue;}
  if(c==="("){depth++;continue;}if(c===")"){depth--;continue;}
  if(depth===0&&i>start&&/\s/.test(solution[i-1])&&/^(?:SELECT|FROM|WHERE|(?:INNER |LEFT |RIGHT |CROSS |FULL )?JOIN|ON|GROUP BY|HAVING|ORDER BY|LIMIT|OFFSET)\b/i.test(solution.slice(i))){
   const part=solution.slice(start,i).trim();if(part)parts.push(part);start=i;
  }
 }
 if(solution.slice(start).trim())parts.push(solution.slice(start).trim());
 // JOIN is already part of INNER/LEFT/etc.; keep the compound keyword together.
 const clauses=parts.reduce<string[]>((out,part)=>{if(out.length&&/^(INNER|LEFT|RIGHT|CROSS|FULL)$/i.test(out[out.length-1]))out[out.length-1]+=" "+part;else out.push(part);return out;},[]);
 if(!fine)return clauses;
 return clauses.flatMap(clause=>{
  if(/^SELECT\s/i.test(clause))return clause.split(/\s+(?=CASE WHEN\b|THEN\b|ELSE\b|END\b|OVER\s*\()/i).flatMap((part,i)=>i===0?part.split(/^(SELECT)\s+/i).filter(Boolean):[part]);
  if(/^WITH\s/i.test(clause))return clause.split(/\s+(?=\(SELECT\b)/i);
  return [clause];
 });
}
export function puzzleBlocks(solution:string,language:PuzzleLanguage,seed:number,fine=false):CodeBlock[]{
 const lines=solutionBlocks(solution,language,fine);
 const alternative=lines.find(line=>/ [*+%] /.test(line));
 const changed=alternative?.replace(/ [*+%] /," - ");
 const sqlSelect=lines.find(line=>/^SELECT /i.test(line));
 const where=lines.find(line=>/^WHERE\s/i.test(line));
 const sqlDecoy=fine?(where&&!lines.includes("WHERE 1 = 0")?"WHERE 1 = 0":lines.includes("*")?"id":"*"):(sqlSelect&&!lines.includes("SELECT *")?"SELECT *":"LIMIT 0");
 const decoy=language==="python"?(changed&&!lines.includes(changed)?changed:lines.includes("print(None)")?'print("ERRORE")':"print(None)"):sqlDecoy;
 const blocks=[...lines,decoy].map((text,id)=>({text,id}));
 // Deterministic shuffle survives refresh; avoid displaying the solution in order.
 let state=(seed+1)>>>0;
 // Different exercises of the same length must not reuse a positional pattern.
 for(let i=0;i<solution.length;i++)state=Math.imul(state^solution.charCodeAt(i),16777619)>>>0;
 for(let i=blocks.length-1;i>0;i--){state=(Math.imul(state,1664525)+1013904223)>>>0;const j=state%(i+1);[blocks[i],blocks[j]]=[blocks[j],blocks[i]];}
 if(blocks.filter(b=>b.id<lines.length).every((b,i)=>b.id===i))blocks.reverse();
 return blocks;
}
export function validSelection(value:unknown,blocks:CodeBlock[],target:number):number[]{
 if(!Array.isArray(value))return [];
 const ids=new Set(blocks.map(b=>b.id));
 return [...new Set(value.filter((id):id is number=>typeof id==="number"&&ids.has(id)))].slice(0,target);
}
export function assembledCode(blocks:CodeBlock[],ids:number[]):string{
 return ids.map(id=>blocks.find(b=>b.id===id)?.text??"").join("\n");
}
