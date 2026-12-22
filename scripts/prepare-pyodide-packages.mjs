import {readFile,writeFile,access} from "node:fs/promises";
const root="public/test-python/";
const lock=JSON.parse(await readFile(root+"pyodide-lock.json","utf8"));
const done=new Set();
async function ensure(name){
 if(done.has(name))return;done.add(name);
 const p=lock.packages[name];if(!p)throw Error("Missing Pyodide package "+name);
 for(const d of p.depends??[])await ensure(d);
 try{await access(root+p.file_name);return;}catch{}
 const url="https://cdn.jsdelivr.net/pyodide/v0.27.7/full/"+p.file_name;
 for(let i=0;i<3;i++){try{const r=await fetch(url);if(!r.ok)throw Error(String(r.status));await writeFile(root+p.file_name,Buffer.from(await r.arrayBuffer()));return;}catch(e){if(i===2)throw e;}}
}
await ensure("sqlite3");
