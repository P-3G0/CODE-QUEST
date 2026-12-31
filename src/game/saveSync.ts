/** Versioned, provider-independent save reconciliation. No network or storage writes. */
export const SAVE_SCHEMA = 1 as const;
export const SYNC_METADATA_PREFIX = 'code-quest:sync:';
export type SaveEntries = Record<string, string>;
export type SaveSnapshot = { schema: typeof SAVE_SCHEMA; entries: SaveEntries };
export type SaveConflict = { group: string; local: SaveEntries; remote: SaveEntries };
export type MergePlan = { merged: SaveSnapshot; conflicts: SaveConflict[] };
export type ConflictChoice = 'local' | 'remote';
const MAX_ENTRIES = 2000;
// Firestore documents have a size limit; refuse oversize snapshots, never truncate.
const MAX_BYTES = 750_000;

export function isSaveKey(key: string): boolean {
  return /^code-quest:[a-z0-9][a-z0-9:_-]{0,199}$/.test(key) && !key.startsWith(SYNC_METADATA_PREFIX);
}
function snapshot(entries: SaveEntries): SaveSnapshot {
  return { schema: SAVE_SCHEMA, entries: Object.fromEntries(Object.entries(entries).sort(([a],[b]) => a < b ? -1 : a > b ? 1 : 0)) };
}
export function parseSnapshot(value: unknown): SaveSnapshot {
  if (!value || typeof value !== 'object') throw new Error('Salvataggio non valido.');
  const { schema, entries } = value as Partial<SaveSnapshot>;
  if (schema !== SAVE_SCHEMA || !entries || typeof entries !== 'object' || Array.isArray(entries)) throw new Error('Versione di salvataggio non supportata.');
  const items = Object.entries(entries);
  if (items.length > MAX_ENTRIES || items.some(([k,v]) => !isSaveKey(k) || typeof v !== 'string')) throw new Error('Contenuto del salvataggio non valido.');
  const result = snapshot(entries);
  if (new TextEncoder().encode(JSON.stringify(result)).length > MAX_BYTES) throw new Error('Salvataggio troppo grande per la sincronizzazione; nessun dato è stato eliminato.');
  return result;
}
export type SaveStorage = Pick<Storage,'length'|'key'|'getItem'|'setItem'|'removeItem'>;
export function captureSave(storage: SaveStorage): SaveSnapshot {
  const entries: SaveEntries = {};
  for (let i=0; i<storage.length; i++) {
    const key = storage.key(i);
    if (!key || !isSaveKey(key)) continue;
    const value = storage.getItem(key);
    if (value !== null) entries[key] = value;
  }
  return parseSnapshot(snapshot(entries));
}
// Group whole attempts, not individual fields. Python progress/draft/scene,
// including legacy versions, are inseparable. SQL stores one course per hero.
export function saveGroup(key: string): string {
  const mission = /^code-quest:([a-z0-9_-]+)-mission:v\d+(?::(nerd|secchiona|hacker|impiegato))?(?::draft)?$/i.exec(key);
  if (mission) return 'python:' + (mission[2] ?? 'nerd') + ':' + mission[1];
  const scene = /^code-quest:supermarket:active-scene:v\d+(?::(.*))?$/.exec(key);
  if (scene) {
    const parts = (scene[1] ?? '').split(':').filter(Boolean);
    const heroes = ['nerd','secchiona','hacker','impiegato'];
    const hero = parts.length && heroes.includes(parts[parts.length-1]) ? parts.pop()! : 'nerd';
    return 'python:' + hero + ':' + (parts[0] ?? 'variables');
  }
  const course = /^code-quest:course:v\d+:([^:]+):([^:]+):([^:]+)$/.exec(key);
  if (course && course[3] !== 'checkpoint') return 'course:' + course[1] + ':' + course[2];
  return key.replace(/:draft$/, '').replace(':lord-python:draft:', ':lord-python:win:');
}
function groups(save: SaveSnapshot): Map<string, SaveEntries> {
  const result = new Map<string, SaveEntries>();
  for (const [key,value] of Object.entries(save.entries)) {
    const name=saveGroup(key);
    const group=result.get(name) ?? {};
    group[key]=value; result.set(name,group);
  }
  return result;
}
function equal(a: SaveEntries,b: SaveEntries): boolean {
  return JSON.stringify(snapshot(a))===JSON.stringify(snapshot(b));
}
/** Three-way merge with an acknowledged base. On first migration only, a group
 * present on just one device is preserved. Conflicting attempts are NEVER mixed. */
export function planMerge(local: SaveSnapshot, remote: SaveSnapshot, base?: SaveSnapshot): MergePlan {
  const l=groups(parseSnapshot(local)), r=groups(parseSnapshot(remote)), b=base ? groups(parseSnapshot(base)) : undefined;
  const merged: SaveEntries={}, conflicts: SaveConflict[]=[];
  for (const name of new Set([...l.keys(),...r.keys(),...(b?.keys() ?? [])])) {
    const left=l.get(name)??{}, right=r.get(name)??{}, before=b?.get(name)??{};
    let chosen: SaveEntries|undefined;
    if(equal(left,right)) chosen=left;
    else if(b && equal(left,before)) chosen=right;
    else if(b && equal(right,before)) chosen=left;
    else if(!b && !Object.keys(left).length) chosen=right;
    else if(!b && !Object.keys(right).length) chosen=left;
    if(chosen) Object.assign(merged,chosen);
    else conflicts.push({group:name,local:left,remote:right});
  }
  return {merged:parseSnapshot(snapshot(merged)),conflicts};
}
export function resolveMerge(plan: MergePlan, choices: Record<string,ConflictChoice>): SaveSnapshot {
  const entries={...plan.merged.entries};
  for(const conflict of plan.conflicts){
    const choice=choices[conflict.group];
    if(choice!=='local'&&choice!=='remote')throw new Error('Conflitti da risolvere prima di salvare.');
    Object.assign(entries,conflict[choice]);
  }
  return parseSnapshot(snapshot(entries));
}
/** Remote adapter contract: conditional writes compare the last read revision.
 * A rejected write leaves both the remote and local save intact. */
export type RemoteSave = { revision: number; snapshot: SaveSnapshot };
export interface SaveRemote {
  read(): Promise<RemoteSave|null>;
  write(expectedRevision: number|null, snapshot: SaveSnapshot): Promise<RemoteSave>;
}
