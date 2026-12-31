import {describe,it,expect} from 'vitest';
import {activateAccount,activeUid,cachedAccount,leaveAccount,recoverWorkspace,replaceWorkspace,writeBase,readBase} from './saveWorkspace';
import {captureSave,type SaveSnapshot,type SaveStorage} from './saveSync';
const k='code-quest:variables-mission:v3',q='code-quest:course:v1:nerd:sql:progress';const s=(entries:Record<string,string>):SaveSnapshot=>({schema:1,entries});
function mock(entries:Record<string,string>){return {get length(){return Object.keys(entries).length},key:(i:number)=>Object.keys(entries)[i]??null,getItem:(k:string)=>entries[k]??null,setItem:(k:string,v:string)=>{entries[k]=v},removeItem:(k:string)=>{delete entries[k]}} satisfies SaveStorage;}
describe('profile workspace isolation',()=>{
 it('preserves the guest on account activation and restores it on logout',()=>{const st=mock({[k]:'guest',outside:'unchanged'});activateAccount(st,'a',s({[q]:'cloud-a'}));expect(activeUid(st)).toBe('a');expect(captureSave(st)).toEqual(s({[q]:'cloud-a'}));leaveAccount(st);expect(activeUid(st)).toBeNull();expect(captureSave(st)).toEqual(s({[k]:'guest'}));expect(cachedAccount(st,'a')).toEqual(s({[q]:'cloud-a'}));expect(st.getItem('outside')).toBe('unchanged');});
 it('blocks switching directly between accounts',()=>{const st=mock({});activateAccount(st,'a',s({[k]:'a'}));expect(()=>activateAccount(st,'b',s({[q]:'b'}))).toThrow();expect(captureSave(st)).toEqual(s({[k]:'a'}));});
 it('keeps the original guest when synchronizing the same profile again',()=>{const st=mock({[k]:'guest'});activateAccount(st,'a',s({[k]:'first'}));activateAccount(st,'a',s({[k]:'next'}));leaveAccount(st);expect(captureSave(st)).toEqual(s({[k]:'guest'}));});
 it('recovers interrupted switches from their journal',()=>{const st=mock({[q]:'partial','code-quest:sync:active':'new','code-quest:sync:journal':JSON.stringify({previous:s({[k]:'original'}),uid:null})});recoverWorkspace(st);expect(captureSave(st)).toEqual(s({[k]:'original'}));expect(activeUid(st)).toBeNull();});
 it('retains the local workspace if a write fails',()=>{const st=mock({[k]:'old'});const set=st.setItem;st.setItem=(key,val)=>{if(key===q)throw Error('quota');set(key,val);};expect(()=>replaceWorkspace(st,s({[q]:'new'}),'a')).toThrow();expect(captureSave(st)).toEqual(s({[k]:'old'}));expect(activeUid(st)).toBeNull();});
 it('isolates acknowledged revisions by account',()=>{const st=mock({});writeBase(st,'a',{revision:2,snapshot:s({[k]:'a'})});expect(readBase(st,'b')).toBeUndefined();expect(readBase(st,'a')?.revision).toBe(2);});
});
