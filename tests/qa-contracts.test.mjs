import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const cases=JSON.parse(readFileSync('tests/qa-cases.json'));
for(const [id,c] of Object.entries(cases)){
 const meta=JSON.parse(readFileSync('skills/'+id+'/runtime.json'));
 assert.equal(meta.input,c.input);
 assert.equal(meta.output,c.output);
 assert.deepEqual(meta.capabilities,[]);
 const code=readFileSync('skills/'+id+'/run.js','utf8');
 const invoke=data=>runInNewContext(code+';run(data)',{data},{timeout:1000});
 test(id+' returns expected fields deterministically without mutating input',async()=>{
  const data=structuredClone(c.sample);
  const out=await invoke(data);
  assert.deepEqual(data,c.sample);
  assert.equal(JSON.stringify(out),JSON.stringify(await invoke(c.sample)));
  for(const [path,expected] of Object.entries(c.expected)){
   const actual=path.split('.').reduce((v,k)=>v?.[k],out);
   assert.deepEqual(structuredClone(actual),expected,path);
  }
 });
 test(id+' rejects malformed and oversized inputs',async()=>{
  await assert.rejects(invoke(c.invalid));
  await assert.rejects(invoke(null));
  await assert.rejects(invoke({text:'x'.repeat(96001)}));
 });
}
