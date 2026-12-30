import {captureSave,parseSnapshot,planMerge,resolveMerge,type ConflictChoice,type MergePlan,type RemoteSave,type SaveRemote,type SaveSnapshot,type SaveStorage} from './saveSync';

export type SyncPreparation={local:SaveSnapshot;remote:RemoteSave|null;plan:MergePlan};
export type SyncBackup={local:SaveSnapshot;remote:RemoteSave|null};
const empty:SaveSnapshot={schema:1,entries:{}};
function same(a:SaveSnapshot,b:SaveSnapshot){return JSON.stringify(parseSnapshot(a))===JSON.stringify(parseSnapshot(b));}
/** No writes during preparation; the UI can present a consent and conflict summary. */
export async function prepareSync(storage:SaveStorage,remote:SaveRemote,base?:RemoteSave):Promise<SyncPreparation>{
  const local=captureSave(storage), current=await remote.read();
  if(base&&!current)throw new Error('Il salvataggio cloud è stato rimosso. Conferma una nuova importazione prima di ricrearlo.');
  if(base&&current&&current.revision<base.revision)throw new Error('La revisione cloud è precedente a quella nota. Confronto manuale richiesto.');
  return {local,remote:current,plan:planMerge(local,current?.snapshot??empty,base?.snapshot)};
}
/** Commits after explicit authorization. A durable backup callback must succeed
 * before any upload, and the local state must still match the displayed plan.
 * Does not apply remote data to localStorage: the caller must apply it only at a
 * safe checkpoint, with account isolation and no active stale React component. */
export async function commitSync(storage:SaveStorage,remote:SaveRemote,prepared:SyncPreparation,choices:Record<string,ConflictChoice>,backup:(value:SyncBackup)=>Promise<void>):Promise<RemoteSave>{
  const result=resolveMerge(prepared.plan,choices);
  if(!same(captureSave(storage),prepared.local))throw new Error('I progressi locali sono cambiati. Riapri il confronto.');
  await backup({local:prepared.local,remote:prepared.remote});
  if(!same(captureSave(storage),prepared.local))throw new Error('I progressi locali sono cambiati durante il backup. Riapri il confronto.');
  if(prepared.remote&&same(result,prepared.remote.snapshot)){
    // Re-read, even on a no-op, to avoid marking stale data synchronized.
    const fresh=await remote.read();
    if(!fresh||fresh.revision!==prepared.remote.revision||!same(fresh.snapshot,result))throw new Error('Il salvataggio cloud è cambiato. Riapri il confronto.');
    return fresh;
  }
  return remote.write(prepared.remote?.revision??null,result);
}
