import {describe,it,expect,vi} from 'vitest';
import {prepareSync,commitSync} from './saveSyncSession';
import type {SaveSnapshot,SaveRemote,SaveStorage,RemoteSave} from './saveSync';
const k='code-quest:variables-mission:v3', q='code-quest:course:v1:nerd:sql:progress';
const s=(entries:Record<string,string>):SaveSnapshot=>({schema:1,entries});
function fixture(local:Record<string,string>,initial:RemoteSave|null){
 let current=initial;
 const storage:SaveStorage={get length(){return Object.keys(local).length},key:i=>Object.keys(local)[i]??null,getItem:k=>local[k]??null,setItem:(k,v)=>{local[k]=v},removeItem:k=>{delete local[k]}};
 const remote:SaveRemote={read:vi.fn(async()=>current),write:vi.fn(async(expected,snapshot)=>{if((current?.revision??null)!==expected)throw new Error('revision conflict');current={revision:(expected??0)+1,snapshot};return current;})};
 return {storage,remote,changeRemote:(next:RemoteSave|null)=>{current=next;},backup:vi.fn(async()=>{})};
}
describe('sync preparation and conditional commit',()=>{
 it('prepares without writes, backs up before merging, and leaves local state untouched',async()=>{
  const f=fixture({[k]:'pc'},{revision:1,snapshot:s({[q]:'phone'})});
  const p=await prepareSync(f.storage,f.remote);
  expect(f.remote.write).not.toHaveBeenCalled();
  const result=await commitSync(f.storage,f.remote,p,{},f.backup);
  expect(f.backup).toHaveBeenCalledWith({local:s({[k]:'pc'}),remote:{revision:1,snapshot:s({[q]:'phone'})}});
  expect(result).toEqual({revision:2,snapshot:s({[k]:'pc',[q]:'phone'})});
  expect(f.storage.getItem(q)).toBeNull();
 });
 it('cannot upload if backup fails',async()=>{
  const f=fixture({[k]:'pc'},null);const p=await prepareSync(f.storage,f.remote);
  await expect(commitSync(f.storage,f.remote,p,{},async()=>{throw new Error('backup failed')})).rejects.toThrow('backup failed');
  expect(f.remote.write).not.toHaveBeenCalled();
 });
 it('does not upload a stale local plan',async()=>{
  const f=fixture({[k]:'pc'},null);const p=await prepareSync(f.storage,f.remote);f.storage.setItem(k,'new');
  await expect(commitSync(f.storage,f.remote,p,{},f.backup)).rejects.toThrow('locali');
  expect(f.remote.write).not.toHaveBeenCalled();
 });
 it('rejects concurrent remote writes without overwriting',async()=>{
  const f=fixture({[k]:'pc'},{revision:1,snapshot:s({[q]:'phone'})});const p=await prepareSync(f.storage,f.remote);
  f.changeRemote({revision:2,snapshot:s({[q]:'new phone'})});
  await expect(commitSync(f.storage,f.remote,p,{},f.backup)).rejects.toThrow('revision conflict');
 });
 it('does not resurrect a removed cloud save silently',async()=>{
  const f=fixture({[k]:'pc'},null);await expect(prepareSync(f.storage,f.remote,{revision:1,snapshot:s({[k]:'old'})})).rejects.toThrow('rimosso');
 });
 it('re-reads even when initial result required no upload',async()=>{
  const f=fixture({[k]:'pc'},{revision:1,snapshot:s({[k]:'pc'})});const p=await prepareSync(f.storage,f.remote);
  f.changeRemote({revision:2,snapshot:s({[k]:'other'})});
  await expect(commitSync(f.storage,f.remote,p,{},f.backup)).rejects.toThrow('cloud');
  expect(f.remote.write).not.toHaveBeenCalled();
 });
});
