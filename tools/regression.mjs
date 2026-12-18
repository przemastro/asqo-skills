// Run from asqo-skills with a trusted, reviewed checkout of both sources.
import {inspect, checkFlow} from './validate.mjs';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';

const actions=process.argv[2] || '../asqo-action-skills';
const analysis=inspect('.'), action=inspect(actions);
const runtime=new Map([...analysis.runtime,...action.runtime]);
const story='# Search\nGiven app\nWhen find\nThen list';
const scenario=story.replace('#','Scenario:');
const files=[{file:'search.feature',text:'Feature: Search\n@smoke\n'+scenario+'\n@regression\n'+scenario.replace('Search','Other')}];
const snapshot={packageName:'qa.demo',screens:[{window:'Shop',labels:['Cart']}]};
const inputs={
  'map-pair':{baseline:snapshot,current:{...snapshot,screens:[{window:'Shop',labels:['Order']}]}},
  files:{files,scope:'Regression'},
  context:{files:[{file:'cart.md',text:'# Cart\nFrom 1 to 50'}]},
  'selected-app':{packageName:'qa.demo'}
};
const invoke=(code,...args)=>runInNewContext(code+';run(...args)',{args},{timeout:1000});
async function evaluate(doc,accept) {
  checkFlow(doc,runtime);
  let value=doc.id==='android-stories'?[{file:'search.md',text:story}]:inputs[doc.steps[0].input];
  let taps=0, approved=false;
  for (const step of doc.steps) {
    const id=step.use;
    if (id==='orchestrator.approval-gate') {
      if (!accept) return {stopped:true,taps};
      approved=true;
      continue;
    }
    const code=readFileSync(join(action.runtime.has(id)?actions:'.','skills',id,'run.js'),'utf8');
    if (id==='feature-reader' && step.scope) value={...value,scope:step.scope};
    if (['app-inspector','exploratory-tester'].includes(id)) {
      value=await invoke(code,value,async()=>({packageName:'qa.demo',status:'completed',coverage:{partial:true},screens:[
        {screenNumber:1,nodes:[{id:'a',text:'Cart',enabled:true,clickable:true},{id:'b',text:'Help',enabled:true,clickable:true}]},
        {screenNumber:2,nodes:[{text:'Item'}]}],steps:[{screen:1,action:'tap a',label:'Cart'}]}));
      assert.equal(value.screens[0].labels[0],'Cart');
      assert(value.coverage.partial);
    } else if (id==='android-scenario-runner') {
      assert(approved);
      assert.equal(value.length,1);
      assert.match(value[0],doc.id==='run-gherkin'?/^Scenario: Other/:/^Scenario: Search/);
      const plan=value[0].split('\n').slice(1).map((line,i)=>{
        const step=line.trim();
        return {step,actions:[{op:i===1?'tap':'visible',label:step.split(' ')[1]}]};
      });
      const device=async op=>{
        if(op==='inspect') return ['app','find','list'].map(text=>({text}));
        if(op==='tap') taps++;
        return true;
      };
      value=await invoke(code,value,device,[plan]);
      assert.equal(value[0].result,'Pass');
      assert.equal(taps,1);
    } else {
      value=await invoke(code,id==='execution-reporter'?{rows:value}:value);
      if(id==='business-flow-discovery') {
        assert.equal(value.flows[0].actions[0],'Cart');
        assert.equal(value.unvisited[0].label,'Help');
        assert.equal(value.deadEnds.candidates.length,0);
      }
      if(id==='application-map-differ') assert.equal(value.changed[0].added[0],'Order');
      if(id==='execution-reporter') assert.match(value,/1 \/ 1 passed/);
      if(id==='test-plan-designer') assert.match(value,/Cart/);
    }
  }
  assert(approved && value);
  return {stopped:false,taps};
}
for(const doc of analysis.docs) {
  test(doc.id+' approved',async()=>assert.equal((await evaluate(doc,true)).stopped,false));
  test(doc.id+' rejected',async()=>assert.deepEqual(await evaluate(doc,false),{stopped:true,taps:0}));
}
test('missing review blocks execution',()=>{
  for(const doc of analysis.docs) assert.throws(()=>checkFlow({...doc,steps:doc.steps.filter(s=>s.use!=='orchestrator.approval-gate')},runtime));
});
test('negative fixture still omits Then',async()=>{
  const [draft]=await invoke(readFileSync('fixtures/demo-missing-then/run.js','utf8'),[{name:'Search',text:story}]);
  assert.match(draft,/When find/);
  assert.doesNotMatch(draft,/Then/);
});
