import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import vm from 'node:vm';
const run=(id,...args)=>vm.runInNewContext(read(new URL('../skills/'+id+'/run.js',import.meta.url),'utf8')+';run(...args)',{args},{timeout:1000});
const story={file:'a.md',text:'# Search\nGiven app\nWhen find\nThen list'};
const draft='Scenario: Search\n  Given app\n  When find\n  Then list';
test('loader and formatter preserve steps and reject empty input',async()=>{
 const rows=await run('story-loader',[story]);
 assert.equal((await run('story-to-gherkin',rows))[0],draft);
 await assert.rejects(run('story-loader',[]));
 await assert.rejects(run('story-loader',[{text:'  '}]));
});
test('reject incomplete and merged scenarios',async()=>{
 for(const text of ['Given a\nThen b',draft+'\n'+draft,'Then x\nGiven a\nWhen b\nThen c'])await assert.rejects(run('story-to-gherkin',[{text,name:'Example'}]));
});
test('tag scopes and human review input',async()=>{
 const files=[{file:'a.feature',text:'Feature: A\n@Smoke\n'+draft+'\n@regression\n'+draft.replace('Search','B')}];
 for(const scope of ['Smoke','Sanity','Regression','Selected files']){
  const rows=await run('feature-reader',{scope,files});
  assert.equal(rows.length,scope==='Selected files'?2:1);
  assert.ok(rows.every(s=>typeof s==='string'));
  assert.ok(rows[0].startsWith('Scenario: '+(scope==='Regression'?'B':'Search')));
 }
 await assert.rejects(run('feature-reader',{scope:'unknown',files}));
 await assert.rejects(run('feature-reader',{scope:'Smoke',files:[{text:'Feature: X\n'+draft}]}));
});
test('risk draft uses labels, bounds and coverage without inventing acceptance',async()=>{
 const map={coverage:{partial:true,reason:'limit'},screens:[{window:'Shop',labels:['Cart']}]};
 const plan=await run('test-plan-designer',{map,files:[{text:'# Cart\nOd 1 do 50'}]});
 for(const s of ['Shop · Cart','Partial map','0, 1, 2, 49, 50, 51','Clarify'])assert.ok(plan.includes(s));
 await assert.rejects(run('test-plan-designer',{}));
});
test('report keeps uncertainty and tolerates missing optional fields',async()=>{
 const html=await run('execution-reporter',{rows:[{result:'Inconclusive',scenario:'Scenario: <A>'}]});
 assert.match(html,/^<!doctype html><html lang="en">/);
 assert.match(html,/Content-Security-Policy.*default-src &apos;none&apos;/);
 assert.match(html,/Inconclusive/);assert.doesNotMatch(html,/undefined|<A>/);
 await assert.rejects(run('execution-reporter',{rows:[{}]}));
});
