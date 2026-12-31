import {describe,it,expect} from 'vitest';
import {captureSave,isSaveKey,parseSnapshot,planMerge,resolveMerge,saveGroup,type SaveSnapshot,type SaveStorage} from './saveSync';
const save=(entries:Record<string,string>):SaveSnapshot=>({schema:1,entries});
const vars='code-quest:variables-mission:v3:impiegato';
const scene='code-quest:supermarket:active-scene:v3:impiegato';
const sql='code-quest:course:v1:impiegato:sql:progress';
const cond='code-quest:conditions-mission:v1:impiegato';
const mockStorage=(entries:Record<string,string>):SaveStorage=>({get length(){return Object.keys(entries).length},key:i=>Object.keys(entries)[i]??null,getItem:k=>entries[k]??null,setItem:(k,v)=>{entries[k]=v},removeItem:k=>{delete entries[k]}});
describe('cloud save foundation',()=>{
 it('captures only game keys, not sync metadata or unrelated sites',()=>{
  const input={ [vars]:'x', [sql]:'y','code-quest:sync:base':'private',foo:'outside'};
  expect(captureSave(mockStorage(input))).toEqual(save({[vars]:'x',[sql]:'y'}));
  expect(isSaveKey('code-quest:sync:base')).toBe(false);
 });
 it('rejects future schemas, foreign keys, malformed values and oversize snapshots',()=>{
  expect(()=>parseSnapshot({schema:2,entries:{}})).toThrow();
  expect(()=>parseSnapshot(save({foo:'bar'}))).toThrow();
  expect(()=>parseSnapshot({schema:1,entries:{[vars]:42}})).toThrow();
  expect(()=>parseSnapshot(save({[vars]:'x'.repeat(800_000)}))).toThrow();
 });
 it('groups Python progress, draft, legacy versions and scene together',()=>{
  for(const key of [vars,vars+':draft',scene,'code-quest:variables-mission:v2:impiegato'])expect(saveGroup(key)).toBe('python:impiegato:variables');
  expect(saveGroup('code-quest:supermarket:active-scene:v3:conditions:impiegato')).toBe(saveGroup(cond));
  expect(saveGroup('code-quest:supermarket:active-scene:v3:conditions')).toBe('python:nerd:conditions');
 });
 it('merges disjoint courses and missions on initial migration',()=>{
  const plan=planMerge(save({[vars]:'finished',[cond]:'started'}),save({[sql]:'finished'}));
  expect(plan.conflicts).toEqual([]);
  expect(resolveMerge(plan,{})).toEqual(save({[vars]:'finished',[cond]:'started',[sql]:'finished'}));
 });
 it('does not duplicate identical rewards or add up XP values',()=>{
  const x=save({[vars]:JSON.stringify({bossDone:true,xp:100}),[sql]:'completed'});
  expect(resolveMerge(planMerge(x,x),{})).toEqual(x);
 });
 it('never mixes incompatible attempts and requires an explicit decision',()=>{
  const local=save({[vars]:'run1',[vars+':draft']:'answers1',[scene]:'2'});
  const remote=save({[vars]:'run2',[vars+':draft']:'answers2',[scene]:'4'});
  const p=planMerge(local,remote);
  expect(p.conflicts.length).toBe(1);
  expect(()=>resolveMerge(p,{})).toThrow();
  expect(resolveMerge(p,{[saveGroup(vars)]:'local'})).toEqual(local);
  expect(resolveMerge(p,{[saveGroup(vars)]:'remote'})).toEqual(remote);
 });
 it('accepts remote changes while the local copy matches acknowledged base',()=>{
  const base=save({[vars]:'old',[sql]:'old'});
  const local=save({[vars]:'new local',[sql]:'old'});
  const remote=save({[vars]:'old',[sql]:'new remote'});
  expect(resolveMerge(planMerge(local,remote,base),{})).toEqual(save({[vars]:'new local',[sql]:'new remote'}));
 });
 it('recognizes concurrent changes to the same SQL course as a conflict',()=>{
  const plan=planMerge(save({[sql]:'pc'}),save({[sql]:'mobile'}),save({[sql]:'base'}));
  expect(plan.conflicts.map(c=>c.group)).toEqual(['course:impiegato:sql']);
 });
 it('recognizes explicit removal when another device is unchanged',()=>{
  const base=save({[vars]:'old'});
  expect(resolveMerge(planMerge(save({}),base,base),{})).toEqual(save({}));
 });
 it('does not overwrite a changed group with a concurrent deletion',()=>{
  expect(planMerge(save({}),save({[vars]:'new'}),save({[vars]:'old'})).conflicts.length).toBe(1);
 });
});
