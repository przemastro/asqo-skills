import test from 'node:test';
import assert from 'node:assert/strict';
import {cpSync, mkdtempSync, rmSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import {inspect,parse} from '../tools/validate.mjs';

const root = process.cwd();
const source = inspect(root);
test('catalog, manifests, contracts and non-executable backlog agree',()=>{
  assert(source.runtime.size && Array.isArray(source.backlog));
  assert.throws(()=>parse('skills:\n  - id: a\n    mode: x\n    mode: y'),/Duplicate/);
});
function mutate(t,file,change) {
  const temp=mkdtempSync(join(tmpdir(),'asqo-'));
  t.after(()=>rmSync(temp,{recursive:true,force:true}));
  cpSync(root,temp,{recursive:true,filter:path=>!path.endsWith('/.git')});
  const path=join(temp,file);
  const old=readFileSync(path,'utf8');
  const next=change(old);
  assert.notEqual(old,next);
  writeFileSync(path,next);
  return ()=>inspect(temp);
}
const first=[...source.runtime.keys()][0];
test('permission drift blocks validation',t=>{
  assert.throws(mutate(t,'skills/'+first+'/runtime.json',raw=>{
    const m=JSON.parse(raw);
    m.capabilities.push('external_write');
    return JSON.stringify(m);
  }),/capabilities/);
});
test('quarantined runtime cannot be published',t=>{
  assert.throws(mutate(t,'catalog.yaml',raw=>raw.replace(/maturity: (VALIDATED|STABLE)/,'maturity: QUARANTINED')),/Manifest drift|cannot be published/);
});
test('duplicate backlog entries fail',t=>{
  assert.throws(mutate(t,'proposals/backlog.csv',raw=>raw+'duplicate-probe,testing,skill,later,PROPOSED\n'.repeat(2)),/Duplicate/);
});
test('catalog path must stay under its skill',t=>{
  assert.throws(mutate(t,'catalog.yaml',raw=>raw.replace('path: skills/','path: ../skills/')),/SKILL.md/);
});

test('plain YAML descriptions cannot introduce nested keys',()=>{
  assert.throws(()=>parse('skills:\n  - id: a\n    description: Key: Value'),/plain YAML/);
});
