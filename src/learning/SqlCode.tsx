import {formatSql,sqlTokens} from "./sqlFormat";
export function SqlTokens({text}:{text:string}){return <>{sqlTokens(text).map((token,i)=>token.kind==="plain"?token.text:<span key={i} className={"sql-token-"+token.kind}>{token.text}</span>)}</>;}
export function SqlCode({text,className=""}:{text:string;className?:string}){return <pre className={"lesson-code sql-code "+className}><code><SqlTokens text={formatSql(text)}/></code></pre>;}
