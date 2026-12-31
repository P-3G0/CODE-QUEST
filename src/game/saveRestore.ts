import {captureSave,parseSnapshot,type SaveSnapshot,type SaveStorage} from './saveSync';
import {activeUid,replaceWorkspace,sameSave} from './saveWorkspace';

const backupKey=(uid:string|null)=>'code-quest:sync:before-restore:'+(uid===null?'guest':'account:'+uid);
export const MAX_BACKUP_FILE_BYTES=8_000_000;
export type RestorePreview={uid:string|null;before:SaveSnapshot;next:SaveSnapshot};

export function parseBackupFile(raw:string):SaveSnapshot{
 if(new TextEncoder().encode(raw).length>MAX_BACKUP_FILE_BYTES)throw Error('File di backup troppo grande.');
 let value:unknown;try{value=JSON.parse(raw);}catch{throw Error('Il file non contiene un salvataggio JSON valido.');}
 return parseSnapshot(value);
}
export function prepareRestore(storage:SaveStorage,next:SaveSnapshot):RestorePreview{
 return {uid:activeUid(storage),before:captureSave(storage),next:parseSnapshot(next)};
}
export function previousRestore(storage:SaveStorage):SaveSnapshot|null{
 const raw=storage.getItem(backupKey(activeUid(storage)));
 return raw===null?null:parseBackupFile(raw);
}
/** Only call with the game unmounted after explicit confirmation. No network
 * writes here; the existing revision-aware sync handles linked accounts. */
export function restoreLocal(storage:SaveStorage,preview:RestorePreview){
 if(activeUid(storage)!==preview.uid||!sameSave(captureSave(storage),preview.before))throw Error('Il profilo o i progressi sono cambiati. Riapri il backup.');
 const next=parseSnapshot(preview.next);
 if(sameSave(preview.before,next))return;
 // Back up before touching any game state. If quota is exhausted, fail closed.
 storage.setItem(backupKey(preview.uid),JSON.stringify(parseSnapshot(preview.before)));
 replaceWorkspace(storage,next,preview.uid);
}
