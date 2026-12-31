import {captureSave,parseSnapshot,SYNC_METADATA_PREFIX,type SaveSnapshot,type RemoteSave,type SaveStorage} from './saveSync';
const key=(name:string)=>SYNC_METADATA_PREFIX+name;
const ACTIVE=key('active'), JOURNAL=key('journal'), GUEST=key('guest');
export const emptySave:SaveSnapshot={schema:1,entries:{}};
export const sameSave=(a:SaveSnapshot,b:SaveSnapshot)=>JSON.stringify(parseSnapshot(a))===JSON.stringify(parseSnapshot(b));
function readJson(storage:SaveStorage,k:string):unknown{const raw=storage.getItem(k);return raw===null?null:JSON.parse(raw);}
export function activeUid(storage:SaveStorage):string|null{return storage.getItem(ACTIVE);}
export function readBase(storage:SaveStorage,uid:string):RemoteSave|undefined{
 const raw=readJson(storage,key('base:'+uid)) as RemoteSave|null;
 if(!raw)return undefined;
 if(!Number.isSafeInteger(raw.revision)||raw.revision<1)throw new Error('Revisione locale non valida.');
 return {revision:raw.revision,snapshot:parseSnapshot(raw.snapshot)};
}
export function writeBase(storage:SaveStorage,uid:string,value:RemoteSave){storage.setItem(key('base:'+uid),JSON.stringify(value));}
export function saveBackup(storage:SaveStorage,uid:string,local:SaveSnapshot,remote:RemoteSave|null){
 // Keep first migration immutable and a separate latest backup. Failure blocks sync.
 const value=JSON.stringify({local:parseSnapshot(local),remote});
 const first=key('first-backup:'+uid);if(storage.getItem(first)===null)storage.setItem(first,value);
 storage.setItem(key('latest-backup:'+uid),value);
}
function writeSnapshot(storage:SaveStorage,snapshot:SaveSnapshot){
 const before=captureSave(storage),next=parseSnapshot(snapshot);
 for(const k of Object.keys(before.entries))if(!(k in next.entries))storage.removeItem(k);
 for(const [k,v] of Object.entries(next.entries))if(before.entries[k]!==v)storage.setItem(k,v);
}
/** Recover an interrupted local switch before mounting the game. Fail closed if recovery fails. */
export function recoverWorkspace(storage:SaveStorage){
 const raw=readJson(storage,JOURNAL) as {previous:SaveSnapshot;uid:string|null}|null;if(!raw)return;
 writeSnapshot(storage,parseSnapshot(raw.previous));
 if(raw.uid===null)storage.removeItem(ACTIVE);else storage.setItem(ACTIVE,raw.uid);
 storage.removeItem(JOURNAL);
}
/** Apply only while no game components are mounted. Journal precedes all changes. */
export function replaceWorkspace(storage:SaveStorage,next:SaveSnapshot,uid:string|null){
 const previous=captureSave(storage),priorUid=activeUid(storage);parseSnapshot(next);
 storage.setItem(JOURNAL,JSON.stringify({previous,uid:priorUid}));
 try{writeSnapshot(storage,next);if(uid===null)storage.removeItem(ACTIVE);else storage.setItem(ACTIVE,uid);storage.removeItem(JOURNAL);}
 catch(e){recoverWorkspace(storage);throw e;}
}
export function cachedAccount(storage:SaveStorage,uid:string):SaveSnapshot|null{
 const raw=readJson(storage,key('account:'+uid));return raw===null?null:parseSnapshot(raw);
}
export function activateAccount(storage:SaveStorage,uid:string,next:SaveSnapshot){
 const prior=activeUid(storage);if(prior&&prior!==uid)throw new Error('Disconnetti prima il profilo attivo.');
 if(!prior)storage.setItem(GUEST,JSON.stringify(captureSave(storage)));
 replaceWorkspace(storage,next,uid);
}
export function leaveAccount(storage:SaveStorage){
 const uid=activeUid(storage);if(!uid)return;
 const guest=readJson(storage,GUEST);if(!guest)throw new Error('Copia ospite non disponibile: nessun dato è stato cancellato.');
 storage.setItem(key('account:'+uid),JSON.stringify(captureSave(storage)));
 replaceWorkspace(storage,parseSnapshot(guest),null);
}
