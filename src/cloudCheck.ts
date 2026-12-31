import { onAuthStateChanged, type User } from 'firebase/auth';
import { doc, getFirestore, runTransaction } from 'firebase/firestore';
import { firebaseClient } from './game/firebaseClient';
import type { RemoteSave, SaveSnapshot } from './game/saveSync';

const service = firebaseClient();
const markKey='code-quest:diagnostic:v1';
type Marker={kind:'cloud-diagnostic-v1';code:string;step:number};
const el=<T extends HTMLElement>(id:string)=>document.getElementById(id) as T;
const account=el('account'), state=el('state');
const login=el<HTMLButtonElement>('login'), logout=el<HTMLButtonElement>('logout');
const read=el<HTMLButtonElement>('read'), create=el<HTMLButtonElement>('create');
const advance=el<HTMLButtonElement>('advance'), cleanup=el<HTMLButtonElement>('cleanup');
let user:User|null=null, ready=false, busy=false, latest:RemoteSave|null|undefined;
function marker(s:SaveSnapshot):Marker|null{
 try{
  if(Object.keys(s.entries).length!==1||typeof s.entries[markKey]!=='string')return null;
  const m=JSON.parse(s.entries[markKey]) as Marker;
  if(m.kind!=='cloud-diagnostic-v1'||!(/^[A-F0-9]{12}$/).test(m.code)||!Number.isSafeInteger(m.step)||m.step<1||m.step>100000)return null;
  return m;
 }catch{return null;}
}
function snapshot(m:Marker):SaveSnapshot{return {schema:1,entries:{[markKey]:JSON.stringify(m)}};}
function message(text:string,kind='info'){state.textContent=text;state.dataset.kind=kind;}
function controls(){
 login.disabled=busy||!ready||!!user;logout.disabled=busy||!user;
 read.disabled=busy||!user;create.disabled=busy||!user||latest!==null;
 const test=latest&&marker(latest.snapshot);advance.disabled=busy||!user||!test;cleanup.disabled=busy||!user||!test;
}
function show(value:RemoteSave|null){
 latest=value;
 if(!value){message('Accesso al cloud riuscito. Nessun salvataggio presente: ora puoi creare la prova.','ok');return;}
 const m=marker(value.snapshot);
 if(!m){message('Il tuo account contiene già un salvataggio non diagnostico. Nessuna modifica o cancellazione consentita.','ok');return;}
 message('Salvataggio di prova letto dal server.\nCodice: '+m.code+'\nPassaggio: '+m.step+'\nRevisione cloud: '+value.revision,'ok');
}
function failure(e:unknown){latest=undefined;const code=typeof e==='object'&&e!==null&&'code' in e?String(e.code):'';message('Operazione non riuscita. '+(code||'Riprova e verifica la connessione.')+'\nNessun salvataggio locale del gioco è stato modificato.','error');}
async function run(action:()=>Promise<void>){if(busy)return;busy=true;controls();try{await action();}catch(e){failure(e);}finally{busy=false;controls();}}
function current(){if(!user||service.auth.currentUser?.uid!==user.uid)throw Error('Accesso scaduto.');return user;}
onAuthStateChanged(service.auth,next=>{
 user=next;ready=true;latest=undefined;account.textContent=next?'Accesso riuscito'+(next.email?' · '+next.email:''):'Non connesso';
 message(next?'Accedi al cloud con il pulsante Leggi il cloud.':'In attesa di accesso.');controls();
},failure);
login.onclick=()=>void run(async()=>{await service.login();});
logout.onclick=()=>void run(async()=>{await service.logout();});
read.onclick=()=>void run(async()=>{const u=current();const result=await service.remoteFor(u).read();if(current().uid!==u.uid)throw Error('Account cambiato');show(result);});
create.onclick=()=>void run(async()=>{
 const u=current(), remote=service.remoteFor(u);
 if(await remote.read()!==null){message('Esiste già un salvataggio. Premi Leggi il cloud.','error');latest=undefined;return;}
 const code=Array.from(crypto.getRandomValues(new Uint8Array(6)),n=>n.toString(16).padStart(2,'0')).join('').toUpperCase();
 await remote.write(null,snapshot({kind:'cloud-diagnostic-v1',code,step:1}));
 show(await remote.read());
});
advance.onclick=()=>void run(async()=>{
 const u=current(),remote=service.remoteFor(u);const fresh=await remote.read(),m=fresh&&marker(fresh.snapshot);
 if(!fresh||!m){latest=undefined;message('Non è presente un salvataggio di prova modificabile.','error');return;}
 await remote.write(fresh.revision,snapshot({...m,step:m.step+1}));show(await remote.read());
});
cleanup.onclick=()=>{if(!confirm('Eliminare esclusivamente il salvataggio fittizio della prova? I salvataggi reali non verranno toccati.'))return;void run(async()=>{
 const u=current(),ref=doc(getFirestore(service.auth.app),'codequestSaves',u.uid);
 await runTransaction(getFirestore(service.auth.app),async tx=>{
   if(current().uid!==u.uid)throw Error('Account cambiato');
   const d=await tx.get(ref);if(!d.exists())return;
   const data=d.data();let parsed:SaveSnapshot;
   try{parsed=JSON.parse(data.payload);}catch{throw Error('Documento non diagnostico');}
   if(parsed.schema!==1||!marker(parsed))throw Error('Documento non diagnostico');
   if(current().uid!==u.uid)throw Error('Account cambiato');tx.delete(ref);
 });
 const fresh=await service.remoteFor(u).read();
 show(fresh);if(!fresh)message('Prova rimossa. Il cloud è nuovamente vuoto per questo account.','ok');
});};
