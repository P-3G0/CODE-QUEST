// Isolated UI test: mock both authentication and Firestore; never contact Firebase.
import { mkdtemp, writeFile, rm } from 'node:fs/promises';
import { join, relative, resolve } from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { createServer } from 'vite';
import react from '@vitejs/plugin-react';

const root=process.cwd();
const dir=await mkdtemp(join(root,'.cloud-panel-test-'));
let server,browser;
const key='code-quest:variables-mission:v3', snapshot=v=>({schema:1,entries:{[key]:v}});
const mock=String.raw`
const user={uid:'test-uid',displayName:'Profilo di collaudo'};
const auth={currentUser:user};
let callbacks=[];
export const onAuthStateChanged=(_a,cb)=>{callbacks.push(cb);queueMicrotask(()=>cb(auth.currentUser));return()=>{callbacks=callbacks.filter(x=>x!==cb)}};
const remoteKey='harness-remote';
export const firebaseClient=()=>({auth,login:async()=>{auth.currentUser=user;callbacks.forEach(c=>c(user));},logout:async()=>{auth.currentUser=null;callbacks.forEach(c=>c(null));},remoteFor:()=>({
 read:async()=>JSON.parse(localStorage.getItem(remoteKey)??'null'),
 write:async(expected,snapshot)=>{const prev=JSON.parse(localStorage.getItem(remoteKey)??'null');if((prev?.revision??null)!==expected)throw Error('Conflitto revisione');const v={revision:(expected??0)+1,snapshot};localStorage.setItem(remoteKey,JSON.stringify(v));return v;}
})});
`;
try{
 await writeFile(join(dir,'mock.ts'),mock);
 await writeFile(join(dir,'index.html'),'<div id="root"></div><script type="module" src="./main.tsx"></script>');
 await writeFile(join(dir,'main.tsx'),`import React from 'react';import {createRoot} from 'react-dom/client';import CloudSaveGate from '../src/learning/CloudSaveGate';createRoot(document.getElementById('root')!).render(<CloudSaveGate renderGame={(open,status)=><><h1>Gioco di test</h1><p>{status}</p><button onClick={open}>Apri salvataggi</button><button onClick={()=>localStorage.setItem('${key}','newer')}>Avanza</button></>}/>);`);
 server=await createServer({configFile:false,plugins:[react(),{name:'mock-cloud',enforce:'pre',resolveId(id,importer){if(importer?.includes('CloudSaveGate.tsx')&&(id==='firebase/auth'||id==='../game/firebaseClient'))return resolve(dir,'mock.ts');}}],server:{host:'127.0.0.1',port:4189,strictPort:true}});
 await server.listen();
 browser=await chromium.launch({headless:true});
 for(const viewport of [{width:390,height:844},{width:1280,height:800}]){
  const context=await browser.newContext({viewport});
  // No external requests (including Firebase), even if the alias regresses.
  await context.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
  await context.addInitScript(({key,snap})=>{if(localStorage.getItem('harness-remote')===null){
   localStorage.setItem(key,'old');localStorage.setItem('code-quest:sync:active','test-uid');
   localStorage.setItem('code-quest:sync:guest',JSON.stringify({schema:1,entries:{}}));
   const remote=JSON.stringify({revision:1,snapshot:snap});
   localStorage.setItem('code-quest:sync:base:test-uid',remote);localStorage.setItem('harness-remote',remote);
  }},{key,snap:snapshot('old')});
  const p=await context.newPage(), button=name=>p.getByRole('button',{name,exact:true});
  await p.goto('http://127.0.0.1:4189/'+relative(root,dir)+'/index.html');
  await p.getByText('Gioco di test',{exact:true}).waitFor();await p.getByText('Sincronizzato',{exact:true}).waitFor();
  await button('Avanza').click();await button('Apri salvataggi').click();
  assert.equal(await button('Esporta una copia locale').isVisible(),false);
  await button('Sincronizza ora').click();await p.getByText('Gioco di test',{exact:true}).waitFor();
  assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('harness-remote')).snapshot.entries),{[key]:'newer'});
  await button('Apri salvataggi').click();await p.getByText('Impostazioni avanzate',{exact:true}).click();
  await button('Esporta una copia locale').waitFor();
  const input=p.locator('input[type=file]');
  await input.setInputFiles({name:'bad.json',mimeType:'application/json',buffer:Buffer.from('not json')});
  await p.getByText('Il file non contiene un salvataggio JSON valido.',{exact:true}).waitFor();
  const good={name:'good.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(snapshot('restored')))};
  await input.setInputFiles(good);await button('Conferma ripristino').waitFor();await button('Annulla').click();
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),'newer');
  await input.setInputFiles(good);await button('Conferma ripristino').click();
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),'restored');
  await button('Recupera la versione precedente').click();await button('Conferma ripristino').click();
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),'newer');
  await p.evaluate(({key,snap})=>{localStorage.setItem(key,'local edit');localStorage.setItem('harness-remote',JSON.stringify({revision:3,snapshot:snap}));},{key,snap:snapshot('remote edit')});
  await button('Sincronizza ora').click();await button('Conferma sincronizzazione').waitFor();
  assert.equal(await button('Conferma sincronizzazione').isEnabled(),false);
  await p.getByRole('radio').nth(1).check();await button('Conferma sincronizzazione').click();
  await p.getByText('Gioco di test',{exact:true}).waitFor();
  assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),'remote edit');
  await context.close();
  console.log(viewport.width+'px: startup, one-click sync, advanced options, backup reject/cancel/restore/undo, conflict resolution OK');
 }
}finally{await browser?.close();await server?.close();await rm(dir,{recursive:true,force:true});}
