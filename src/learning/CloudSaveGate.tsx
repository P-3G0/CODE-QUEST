import {useEffect,useRef,useState,type ReactNode} from 'react';
import {onAuthStateChanged,type User} from 'firebase/auth';
import {firebaseClient} from '../game/firebaseClient';
import {captureSave,resolveMerge,type ConflictChoice,type SaveStorage,type SaveSnapshot} from '../game/saveSync';
import {prepareSync,commitSync,type SyncPreparation} from '../game/saveSyncSession';
import {parseBackupFile,prepareRestore,previousRestore,restoreLocal,MAX_BACKUP_FILE_BYTES,type RestorePreview} from '../game/saveRestore';
import {activeUid,activateAccount,cachedAccount,emptySave,leaveAccount,readBase,recoverWorkspace,sameSave,saveBackup,writeBase} from '../game/saveWorkspace';

type Props={renderGame:(open:()=>void,status:string)=>ReactNode};
type Mode='loading'|'game'|'panel';
const err=(e:unknown)=>e instanceof Error?e.message:'Operazione non riuscita.';
const virtualStorage=(s:SaveSnapshot):SaveStorage=>({length:Object.keys(s.entries).length,key:i=>Object.keys(s.entries)[i]??null,getItem:k=>s.entries[k]??null,setItem:()=>{throw Error('Copia di sola lettura');},removeItem:()=>{throw Error('Copia di sola lettura');}});
const groupName=(g:string)=>g.replace(/^python:/,'Python · ').replace(/^course:/,'Corso · ').replace(/^code-quest:/,'').replace(/:/g,' · ');
function brief(entries:Record<string,string>){
 if(!Object.keys(entries).length)return 'Nessun dato';
 const info:string[]=[];
 for(const [key,value] of Object.entries(entries)){
  if(key.endsWith(':draft'))continue;
  try{const p=JSON.parse(value);if(p&&typeof p==='object'){
   if(typeof p.completed==='number')info.push(`${p.completed} missioni completate · fase ${p.stage??0} · ${Array.isArray(p.answers)?p.answers.length:0} risposte`);
   else if(typeof p.xp==='number')info.push(`${p.xp} XP · ${p.bossDone?'missione completata':p.autonomousCodePassed?'prova pratica superata':p.exercisePassed?'verifica superata':p.lessonDone?'lezione completata':'missione in corso'}`);
  }}catch{/* use neutral summary */}
 }
 return info.join(' · ')||`${Object.keys(entries).length} dati salvati`;
}

/** Gate owns profile changes; App unmounts while a snapshot is compared/applied. */
export default function CloudSaveGate({renderGame}:Props){
 const [mode,setMode]=useState<Mode>('loading');const [user,setUser]=useState<User|null>(null);
 const [lastSync,setLastSync]=useState<number|null>(null);
 const [ready,setReady]=useState(false);const [busy,setBusy]=useState(false);const [message,setMessage]=useState('');
 const [status,setStatus]=useState('Salvataggio locale');const [prepared,setPrepared]=useState<SyncPreparation|null>(null);
 const [choices,setChoices]=useState<Record<string,ConflictChoice>>({});const [source,setSource]=useState<SaveStorage|null>(null);
 const [restorePreview,setRestorePreview]=useState<RestorePreview|null>(null);
 const [recoveryFailed,setRecoveryFailed]=useState(false);const [blocked,setBlocked]=useState(false);
 const inFlight=useRef(false);const mounted=useRef(true);const initialized=useRef(false);const startup=useRef(false);
 const appMode=useRef<Mode>('loading');appMode.current=mode;
 const work=useRef<{release:()=>void}|null>(null);
 const clearPlan=()=>{setPrepared(null);setChoices({});setSource(null);setRestorePreview(null);};
 useEffect(()=>{
  mounted.current=true;
  // The actual game still uses single-browser localStorage keys. A Web Lock
  // prevents two tabs of this build using different profiles concurrently.
  let released=false;let stopAuth:undefined|(()=>void);
  const boot=()=>{
   if(released)return;
   try{recoverWorkspace(localStorage);}catch(e){setRecoveryFailed(true);setMessage(err(e));setMode('panel');return;}
   const active=activeUid(localStorage);setMode(active?'panel':'game');
   try{const service=firebaseClient();
    stopAuth=onAuthStateChanged(service.auth,next=>{if(!mounted.current||released)return;setUser(next);setReady(true);
     if(activeUid(localStorage)&&activeUid(localStorage)!==next?.uid){setMode('panel');setMessage('Accedi con il profilo attivo oppure torna alla modalità ospite.');}
    },e=>{setReady(true);setMessage(err(e));if(activeUid(localStorage))setMode('panel');});
    initialized.current=true;
   }catch(e){setReady(true);setStatus('Salvataggio locale · cloud non disponibile');setMessage(err(e));}
  };
  // Defer acquisition until React StrictMode's exploratory effect has cleaned up.
  void Promise.resolve().then(()=>{if(released)return;
  if(navigator.locks){return navigator.locks.request('codequest-save-workspace',{ifAvailable:true},async lock=>{
   if(released)return;
   if(!lock){setBlocked(true);setMode('panel');return;}
   await new Promise<void>(resolve=>{work.current={release:resolve};boot();});
  }).catch(e=>{if(!released){setRecoveryFailed(true);setMessage(err(e));setMode('panel');}});}
  else boot();});
  return()=>{released=true;mounted.current=false;stopAuth?.();work.current?.release();work.current=null;initialized.current=false;startup.current=false;};
 },[]);
 // Reconcile on startup only for the already linked device. No silent first import.
 useEffect(()=>{
  if(!initialized.current||!ready||!user||activeUid(localStorage)!==user.uid||startup.current||mode!=='panel')return;
  startup.current=true;void compare('active',true);
 },[ready,user,mode]);
 useEffect(()=>{
  if(mode!=='game'||!user||activeUid(localStorage)!==user.uid)return;
  const uid=user.uid,service=firebaseClient();let disposed=false;
  async function autoUpload(){
   if(disposed||inFlight.current||appMode.current!=='game'||activeUid(localStorage)!==uid||service.auth.currentUser?.uid!==uid)return;
   inFlight.current=true;setBusy(true);
   try{
    const base=readBase(localStorage,uid);if(!base){setStatus('Confronto cloud richiesto');return;}
    if(sameSave(captureSave(localStorage),base.snapshot))return;
    setStatus('Sincronizzazione in corso…');const remote=service.remoteFor(user!);
    const p=await prepareSync(localStorage,remote,base);
    if(disposed||appMode.current!=='game'||activeUid(localStorage)!==uid)return;
    // Never apply remote content to a live React/Phaser mission or choose a conflicting attempt.
    if(p.plan.conflicts.length||!sameSave(resolveMerge(p.plan,{}),p.local)){setStatus('Apri Salvataggi cloud per aggiornare');return;}
    const r=await commitSync(localStorage,remote,p,{},async b=>saveBackup(localStorage,uid,b.local,b.remote));
    if(activeUid(localStorage)===uid){writeBase(localStorage,uid,r);setLastSync(Date.now());setStatus(sameSave(captureSave(localStorage),r.snapshot)?'Sincronizzato':'Modifiche locali da sincronizzare');}
   }catch{if(!disposed)setStatus('Salvato sul dispositivo · sincronizzazione in attesa');}
   finally{inFlight.current=false;setBusy(false);}
  }
  const interval=window.setInterval(()=>{void autoUpload();},5000);
  const online=()=>{void autoUpload();};window.addEventListener('online',online);window.addEventListener('focus',online);document.addEventListener('visibilitychange',online);
  return()=>{disposed=true;window.clearInterval(interval);window.removeEventListener('online',online);window.removeEventListener('focus',online);document.removeEventListener('visibilitychange',online);};
 },[mode,user]);
 // Detect unexpected workspace changes, even in browsers without Web Locks.
 useEffect(()=>{const listener=(e:StorageEvent)=>{if(e.key==='code-quest:sync:active'){setMode('panel');setMessage('Il profilo è cambiato in un’altra scheda. Ricarica prima di continuare.');setBlocked(true);}};window.addEventListener('storage',listener);return()=>window.removeEventListener('storage',listener);},[]);
 async function compare(kind:'active'|'guest'|'cloud'|'cached',auto=false){
  if(inFlight.current||!user||blocked||recoveryFailed)return;
  inFlight.current=true;setBusy(true);setMessage('');clearPlan();
  try{
   const service=firebaseClient(),uid=user.uid,active=activeUid(localStorage);
   if(active&&active!==uid)throw Error('Profilo attivo diverso.');
   const st=kind==='active'||kind==='guest'?localStorage:virtualStorage(kind==='cached'?cachedAccount(localStorage,uid)??emptySave:emptySave);
   const remote=service.remoteFor(user);const base=kind==='active'||kind==='cached'?readBase(localStorage,uid):undefined;
   const p=await prepareSync(st,remote,base);
   if(auto&&!p.plan.conflicts.length){await apply(p,st,{},uid);return;}
   setSource(st);setPrepared(p);setChoices({});
  }catch(e){setMessage(err(e));setStatus('Salvato sul dispositivo · cloud in attesa');}
  finally{inFlight.current=false;setBusy(false);}
 }
 async function apply(p:SyncPreparation,st:SaveStorage,c:Record<string,ConflictChoice>,uid:string){
  if(!user||user.uid!==uid||firebaseClient().auth.currentUser?.uid!==uid)throw Error('Account cambiato.');
  const before=captureSave(localStorage);
  // Save the current guest too when using only cloud or a cached account.
  if(!activeUid(localStorage))saveBackup(localStorage,uid,before,p.remote);
  const r=await commitSync(st,firebaseClient().remoteFor(user),p,c,async b=>saveBackup(localStorage,uid,b.local,b.remote));
  if(!sameSave(captureSave(localStorage),before))throw Error('I progressi locali sono cambiati. Riapri il confronto.');
  if(firebaseClient().auth.currentUser?.uid!==uid)throw Error('Account cambiato.');
  activateAccount(localStorage,uid,r.snapshot);writeBase(localStorage,uid,r);startup.current=true;clearPlan();setMessage('');setStatus('Sincronizzato');setLastSync(Date.now());setMode('game');
 }
 async function confirm(){if(!prepared||!source||!user||busy||inFlight.current)return;setBusy(true);inFlight.current=true;setMessage('');try{await apply(prepared,source,choices,user.uid);}catch(e){clearPlan();setMessage(err(e));}finally{inFlight.current=false;setBusy(false);}}
 async function login(){if(busy||inFlight.current)return;setBusy(true);setMessage('');try{await firebaseClient().login();}catch(e){setMessage(err(e));}finally{setBusy(false);}}
 async function logout(){if(inFlight.current||busy)return;setBusy(true);setMessage('');try{leaveAccount(localStorage);await firebaseClient().logout();clearPlan();setStatus('Salvataggio locale');setLastSync(null);setMode('game');}catch(e){setMessage(err(e));}finally{setBusy(false);}}
 const open=()=>{clearPlan();setMode('panel');setMessage('');
  try{const uid=activeUid(localStorage);if(uid&&user?.uid===uid){
   const base=readBase(localStorage,uid);
   if(!base||!sameSave(captureSave(localStorage),base.snapshot))setStatus('Modifiche locali da sincronizzare');
  }}catch{setStatus('Confronto cloud richiesto');}
 };
 const exportLocal=()=>{try{const blob=new Blob([JSON.stringify(captureSave(localStorage),null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='codequest-salvataggio.json';a.click();window.setTimeout(()=>URL.revokeObjectURL(url),1000);}catch(e){setMessage(err(e));}};
 async function readBackup(file:File|undefined){
  if(!file||inFlight.current||busy)return;
  inFlight.current=true;setBusy(true);setMessage('');clearPlan();
  try{if(file.size>MAX_BACKUP_FILE_BYTES)throw Error('File di backup troppo grande.');
   const uid=activeUid(localStorage);const backup=parseBackupFile(await file.text());
   if(uid!==activeUid(localStorage)||(uid&&firebaseClient().auth.currentUser?.uid!==uid))throw Error('Il profilo è cambiato. Riprova.');
   setRestorePreview(prepareRestore(localStorage,backup));
  }catch(e){setMessage(err(e));}finally{inFlight.current=false;setBusy(false);}
 }
 function previewPrevious(){
  try{clearPlan();setMessage('');const backup=previousRestore(localStorage);if(!backup)throw Error('Nessuna copia precedente disponibile.');setRestorePreview(prepareRestore(localStorage,backup));}catch(e){setMessage(err(e));}
 }
 function confirmRestore(){
  if(!restorePreview||inFlight.current||busy||blocked||recoveryFailed)return;
  try{
   if(restorePreview.uid&&firebaseClient().auth.currentUser?.uid!==restorePreview.uid)throw Error('Il profilo è cambiato. Riprova.');
   restoreLocal(localStorage,restorePreview);clearPlan();
   setStatus(restorePreview.uid?'Modifiche locali da sincronizzare':'Salvataggio locale');
   setMessage(restorePreview.uid?'Backup ripristinato sul dispositivo. Premi Sincronizza ora prima di cambiare dispositivo. Eventuali modifiche cloud saranno confrontate.':'Backup ripristinato. La versione precedente è ancora disponibile.');
  }catch(e){setMessage(err(e));}
 }
 if(mode==='game')return <>{renderGame(open,status)}</>;
 const active=mode!=='loading'&&!recoveryFailed?activeUid(localStorage):null;
 const compatible=Boolean(user&&(!active||active===user.uid));
 let hasPrevious=false;try{if(!blocked&&!recoveryFailed&&mode!=='loading'&&(!active||compatible))hasPrevious=previousRestore(localStorage)!==null;}catch{/* invalid previous copy must not affect export */}
 let cached:SaveSnapshot|null=null;let cacheError='';try{if(compatible&&!active&&user)cached=cachedAccount(localStorage,user.uid);}catch(e){cacheError=err(e);}
 return <main className="app-shell course-shell start-subpage cloud-save"><header className="course-top"><h1>SALVATAGGI CLOUD</h1>{mode!=='loading'&&!blocked&&!recoveryFailed&&!busy&&!restorePreview&&(!active||active===user?.uid)&&<button className="scene-back" onClick={()=>{clearPlan();setMode('game');}}>← Torna al gioco</button>}</header>
 <section className="mission-card"><div className="mission-content"><h2>{blocked?'Gioco aperto in un’altra scheda':recoveryFailed?'Controllo salvataggi necessario':mode==='loading'?'Caricamento…':active?(status==='Sincronizzato'?'Profilo sincronizzato':'Profilo collegato'):'Collega il tuo account'}</h2>
 {blocked?<p>Chiudi le altre schede di CODE QUEST e ricarica questa pagina.</p>:recoveryFailed?<p>Non abbiamo modificato i progressi. Non proseguire finché il recupero non è riuscito.</p>:mode==='loading'?<p>Controllo del profilo in corso.</p>:<>
 <p>{active?'I progressi vengono salvati automaticamente quando sei online.':'Usa Google per ritrovare gli stessi progressi su PC e smartphone. Il collegamento non carica dati senza il tuo consenso. Le modifiche vengono caricate automaticamente quando sei online; prima di cambiare dispositivo controlla lo stato.'}</p>
 {user&&<p><strong>{user.displayName??user.email??'Account Google'}</strong></p>}
 {active&&compatible&&<div aria-live="polite"><p><strong>{status}</strong>{lastSync!==null&&<><br/>Ultima conferma cloud: {new Date(lastSync).toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'})}</>}</p></div>}
 {!ready?<p>Controllo accesso…</p>:!user?<button className="mission-primary" disabled={busy||!!restorePreview} onClick={()=>void login()}>Accedi con Google</button>:null}
 {ready&&(!user||!compatible)&&active&&<button className="scene-back" disabled={busy} onClick={()=>void logout()}>Conserva il profilo locale e torna ospite</button>}
 {cacheError&&<p role="alert" className="cloud-error">Il profilo locale non è leggibile: {cacheError}</p>}
 {compatible&&!prepared&&!restorePreview&&!cacheError&&<div className="cloud-actions">
 {active?<button className="mission-primary" disabled={busy||inFlight.current} onClick={()=>void compare('active',true)}>Sincronizza ora</button>:cached?<button className="mission-primary" disabled={busy} onClick={()=>void compare('cached')}>Riprendi il profilo salvato</button>:<><button className="mission-primary" disabled={busy} onClick={()=>void compare('guest')}>Confronta e importa i progressi locali</button><button className="scene-back" disabled={busy} onClick={()=>void compare('cloud')}>Usa solo il salvataggio cloud</button></>}
 </div>}
 {prepared&&<section aria-label="Confronto salvataggi"><h3>Confronto prima della sincronizzazione</h3><p>Salvataggio locale: {Object.keys(prepared.local.entries).length} dati · Cloud: {Object.keys(prepared.remote?.snapshot.entries??{}).length} dati.</p>
 {prepared.plan.conflicts.length>0?<p>Alcune attività sono differenti. Scegli quale tentativo conservare: verrà mantenuta anche una copia di sicurezza.</p>:<p>Nessun conflitto rilevato. Puoi unire i salvataggi.</p>}
 {prepared.plan.conflicts.map(c=><fieldset key={c.group} className="cloud-conflict"><legend>{groupName(c.group)}</legend><label><input type="radio" name={c.group} checked={choices[c.group]==='local'} disabled={busy} onChange={()=>setChoices(x=>({...x,[c.group]:'local'}))}/> Questo dispositivo — {brief(c.local)}</label><label><input type="radio" name={c.group} checked={choices[c.group]==='remote'} disabled={busy} onChange={()=>setChoices(x=>({...x,[c.group]:'remote'}))}/> Cloud — {brief(c.remote)}</label></fieldset>)}
 <div className="cloud-actions"><button className="scene-back" disabled={busy} onClick={clearPlan}>Annulla</button><button className="mission-primary" disabled={busy||prepared.plan.conflicts.some(c=>!choices[c.group])} onClick={()=>void confirm()}>Conferma sincronizzazione</button></div></section>}
 </>}
 {!blocked&&!recoveryFailed&&mode!=='loading'&&(!active||compatible)&&!prepared&&<section aria-label="Impostazioni avanzate dei salvataggi">
 <details>
 <summary>Impostazioni avanzate</summary>
 <h3>Copie di sicurezza</h3>
 <div className="cloud-actions"><button className="scene-back" disabled={busy} onClick={exportLocal}>Esporta una copia locale</button>
 {!restorePreview&&<label style={{display:'grid',gap:8,minWidth:0}}>Ripristina da un file JSON<input style={{maxWidth:'100%',minWidth:0}} type="file" accept=".json,application/json" disabled={busy} onChange={e=>{const file=e.currentTarget.files?.[0];e.currentTarget.value='';void readBackup(file);}}/></label>}
 {!restorePreview&&hasPrevious&&<button className="scene-back" disabled={busy} onClick={previewPrevious}>Recupera la versione precedente</button>}
 {compatible&&!restorePreview&&<button className="scene-back" disabled={busy||inFlight.current} onClick={()=>void logout()}>Esci dall’account e torna ospite</button>}</div>
 </details>
 {restorePreview&&<section aria-label="Conferma ripristino"><h3>Conferma ripristino del backup</h3>
 <p>Profilo di destinazione: {restorePreview.uid?'account Google attivo':'ospite (solo questo dispositivo)'}.</p>
 <p>Attuale: {Object.keys(restorePreview.before.entries).length} dati · Backup: {Object.keys(restorePreview.next.entries).length} dati.</p>
 <p>Il backup sostituirà i progressi locali, anche quelli più recenti. Verrà conservata la versione precedente. Usa soltanto file esportati da CODE QUEST e appartenenti al profilo che vuoi recuperare.</p>
 {restorePreview.uid&&<p>Le modifiche potranno essere inviate al cloud alla prossima sincronizzazione, anche automatica. Se un altro dispositivo ha modificato gli stessi dati, verrà richiesto un confronto.</p>}
 <div className="cloud-actions"><button className="scene-back" disabled={busy} onClick={clearPlan}>Annulla</button><button className="mission-primary" disabled={busy} onClick={confirmRestore}>Conferma ripristino</button></div></section>}
 </section>}
 {busy&&<p role="status">Operazione in corso…</p>}{message&&<p role="alert" className="cloud-error">{message}</p>}
 {(blocked||recoveryFailed)&&<button className="scene-back" onClick={()=>location.reload()}>Ricarica la pagina</button>}
 </div></section></main>;
}
