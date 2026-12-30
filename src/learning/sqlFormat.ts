// Presentation only. Preserve every non-whitespace token; never touch saved answers.
const lex=/'(?:''|[^'])*'|"(?:""|[^"])*"|\x60(?:\x60\x60|[^\x60])*\x60|\[[^\]]*\]|--[^\r\n]*|\/\*[\s\S]*?\*\/|\s+|[A-Za-z_][A-Za-z_0-9]*|\d+(?:\.\d+)?|./g;
const keyword=/^(SELECT|FROM|WHERE|AND|OR|NOT|AS|IN|IS|NULL|DISTINCT|ORDER|BY|GROUP|HAVING|LIMIT|OFFSET|JOIN|INNER|LEFT|RIGHT|FULL|CROSS|OUTER|ON|ASC|DESC|WITH|CASE|WHEN|THEN|ELSE|END|OVER|PARTITION|EXISTS|UNION|ALL|BETWEEN|LIKE|COUNT|SUM|AVG|MIN|MAX|COALESCE|ROW_NUMBER|RANK|DENSE_RANK|UPPER|LOWER|ROUND|LENGTH)$/i;
export function sqlTokens(text:string){return (text.match(lex)??[]).map(text=>({text,kind:keyword.test(text)?"keyword":/^['"]/.test(text)?"string":/^\d/.test(text)?"number":"plain"}));}
export function formatSql(source:string):string{
 if(!source.trim())return source;
 if(/--|\/\*/.test(source))return source; // avoid modifying the meaning of comments
 const tokens=(source.match(lex)??[]).filter(t=>!/^\s+$/.test(t)); 
 // Work with original whitespace as much as possible, inserting a newline only before a clause.
 const original=source.match(lex)??[];let out="",depth=0,caseDepth=0,prev="",pending="",index=0;
 for(const token of original){
  if(/^\s+$/.test(token)){pending+=token;continue;}
  const up=token.toUpperCase(),next=tokens[index+1]?.toUpperCase()??"";
  const clause=/^(FROM|WHERE|HAVING|LIMIT|OFFSET|ON|UNION|WITH|JOIN|INNER|LEFT|RIGHT|FULL|CROSS)$/.test(up)||(up==="SELECT"&&(prev==="("||prev===")"||prev==="UNION"))||((up==="ORDER"||up==="GROUP")&&next==="BY")||up==="WHEN"||up==="ELSE"||up==="END";
  const joined=up==="JOIN"&&/^(INNER|LEFT|RIGHT|FULL|CROSS|OUTER)$/.test(prev);
  if(up==="END")caseDepth=Math.max(0,caseDepth-1);
  if(up===")")depth=Math.max(0,depth-1);
  // Window ORDER BY belongs inside OVER(...); indent rather than flatten.
  if(clause&&!joined&&out.trim())out=out.trimEnd()+"\n"+"  ".repeat(Math.min(5,depth+caseDepth+(up==="ON"?1:0)));
  else out+=pending;
  out+=token;
  if(up==="(")depth++;
  if(up==="CASE")caseDepth++;
  prev=up;pending="";index++;
 }
 return out.trim();
}
