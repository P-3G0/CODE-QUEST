export type EditorCommand="indent"|"outdent"|"newline";
export type Edit={value:string;start:number;end:number};
const INDENT="    ";
const block=/^\s*(?:(?:async\s+)?(?:def|for|with)|if|elif|else|while|class|try|except\*?|finally|match|case)\b.*:\s*(?:#.*)?$/;

export function editPython(value:string,start:number,end:number,command:EditorCommand):Edit {
 start=Math.max(0,Math.min(start,value.length));end=Math.max(start,Math.min(end,value.length));
 const first=start===0?0:value.lastIndexOf("\n",start-1)+1;
 if(command==="newline"){
   const prefix=value.slice(first,start);
   const indentation=(prefix.match(/^[ \t]*/)?.[0]??"");
   // Preserve the existing style if a pasted source already uses tabs. New
   // code always gets four spaces, never literal tabs.
   const extra=block.test(prefix)?(indentation.includes("\t")?"\t":INDENT):"";
   const insertion="\n"+indentation+extra;
   const cursor=start+insertion.length;
   return {value:value.slice(0,start)+insertion+value.slice(end),start:cursor,end:cursor};
 }
 const last=end>start&&value[end-1]==="\n"?end-1:end;
 const changes:{at:number;remove:number;insert:string}[]=[];
 for(let at=first;at<=last;){
   const lineEnd=value.indexOf("\n",at);
   const line=value.slice(at,lineEnd===-1?undefined:lineEnd);
   const remove=command==="outdent"?(line.startsWith("\t")?1:line.match(/^ {1,4}/)?.[0].length??0):0;
   const insert=command==="indent"?(line.startsWith("\t")?"\t":INDENT):"";
   changes.push({at,remove,insert});
   if(lineEnd===-1||lineEnd>=last)break;
   at=lineEnd+1;
 }
 let result=value;
 for(const c of [...changes].reverse())result=result.slice(0,c.at)+c.insert+result.slice(c.at+c.remove);
 const move=(pos:number)=>pos+changes.reduce((delta,c)=>c.at>pos?delta:delta+c.insert.length-Math.min(c.remove,pos-c.at),0);
 return {value:result,start:move(start),end:move(end)};
}

/** Some mobile keyboards emit only an input event rather than keydown for Enter. */
export function mobileNewline(previous:string,next:string,caret:number):Edit|null {
 const start=caret-1;
 if(start<0||next[start]!=="\n"||next.slice(0,start)!==previous.slice(0,start))return null;
 const suffix=next.slice(caret);
 const end=previous.length-suffix.length;
 if(end<start||previous.slice(end)!==suffix)return null;
 return editPython(previous,start,end,"newline");
}
