import {describe,it,expect} from 'vitest';
import {parseBackupFile,prepareRestore,previousRestore,restoreLocal,MAX_BACKUP_FILE_BYTES} from './saveRestore';
import {captureSave,type SaveSnapshot,type SaveStorage} from './saveSync';
import {activateAccount,leaveAccount,activeUid} from './saveWorkspace';
const k='code-quest:variables-mission:v3',q='code-quest:course:v1:nerd:sql:progress';
const s=(entries:Record<string,string>):SaveSnapshot=>({schema:1,entries});
function mock(entries:Record<string,string>={}):SaveStorage{return {get length(){return Object.keys(entries).length},key:i=>Object.keys(entries)[i]??null,getItem:k=>entries[k]??null,setItem:(k,v)=>{entries[k]=v},removeItem:k=>{delete entries[k]}};}
describe('explicit local backup restoration',()=>{
 it('reads the original exported schema',()=>expect(parseBackupFile(JSON.stringify(s({[k]:'saved'})))).toEqual(s({[k]:'saved'})));
 it('rejects invalid files, metadata and unsupported versions',()=>{ for(const invalid of ['no','{}',JSON.stringify({schema:2,entries:{}}),JSON.stringify(s({'code-quest:sync:active':'bad'})),JSON.stringify(s({'unrelated':'bad'}))])expect(()=>parseBackupFile(invalid)).toThrow(); });
 it('rejects oversize file before parsing',()=>expect(()=>parseBackupFile(' '.repeat(MAX_BACKUP_FILE_BYTES+1))).toThrow());
 it('does not change storage while preparing and restores exactly with an undo copy',()=>{const st=mock({[k]:'old',outside:'unchanged'});const p=prepareRestore(st,s({[q]:'new'}));expect(captureSave(st)).toEqual(s({[k]:'old'}));restoreLocal(st,p);expect(captureSave(st)).toEqual(s({[q]:'new'}));expect(previousRestore(st)).toEqual(s({[k]:'old'}));expect(st.getItem('outside')).toBe('unchanged');restoreLocal(st,prepareRestore(st,previousRestore(st)!));expect(captureSave(st)).toEqual(s({[k]:'old'}));});
 it('never restores into an account other than the one previewed',()=>{const st=mock({[k]:'guest'});const p=prepareRestore(st,s({[k]:'backup'}));activateAccount(st,'a',s({[k]:'cloud'}));expect(()=>restoreLocal(st,p)).toThrow();expect(captureSave(st)).toEqual(s({[k]:'cloud'}));});
 it('isolates previous copies for account and guest',()=>{const st=mock({[k]:'guest'});restoreLocal(st,prepareRestore(st,s({[k]:'guest2'})));activateAccount(st,'a',s({[k]:'cloud'}));expect(previousRestore(st)).toBeNull();restoreLocal(st,prepareRestore(st,s({[k]:'restored'})));expect(activeUid(st)).toBe('a');leaveAccount(st);expect(previousRestore(st)).toEqual(s({[k]:'guest'}));expect(captureSave(st)).toEqual(s({[k]:'guest2'}));});
 it('refuses stale previews and failures to store recovery copy',()=>{const st=mock({[k]:'old'});const p=prepareRestore(st,s({[q]:'new'}));st.setItem(k,'changed');expect(()=>restoreLocal(st,p)).toThrow();const valid=prepareRestore(st,s({[q]:'new'}));const set=st.setItem;st.setItem=(key,val)=>{if(key.includes('before-restore'))throw Error('quota');set(key,val);};expect(()=>restoreLocal(st,valid)).toThrow();expect(captureSave(st)).toEqual(s({[k]:'changed'}));});
});
