import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const run=(id,input)=>runInNewContext(readFileSync('skills/'+id+'/run.js','utf8')+';run(input)',{input},{timeout:1000});
const graph=map=>run('navigation-mapper',map);
const compare=(baseline,current)=>run('application-map-differ',{baseline,current});
const home={window:'Main',labels:['Help','Cart'],controls:[{id:'a',label:'Cart'},{id:'b',label:'Help'}]};
const cart={window:'Cart',labels:['Empty'],controls:[]};
const tap={screen:1,action:'tap a',label:'Cart'};
const map={packageName:'demo',coverage:{partial:false},screens:[home,cart,home],steps:[tap,{screen:2,action:'back'}]};
async function review(m) {
  const coverage=await run('unvisited-path-detector',await graph(m));
  return run('business-flow-discovery',await run('dead-end-detector',coverage));
}
test('return to an earlier view preserves observations and separates journeys',async()=>{
  const r=await review(map);
  assert.equal(r.nodes.length,2);
  assert.equal(r.nodes[0].observations.join(), '1,3');
  assert.equal(r.unvisited.length,1);
  assert.equal(r.unvisited[0].label,'Help');
  assert.equal(r.deadEnds.candidates[0].reason,'back-only');
  assert.equal(r.flows[0].status,'hypothesis');
  assert.equal(r.flows[0].actions.join(),'Cart');
});
test('partial coverage and missing controls do not establish terminal views',async()=>{
  const r=await review({...map,coverage:{partial:true},screens:[home,{labels:['Text']}]});
  assert.equal(r.unknown.join(),'v2');
  assert.equal(r.deadEnds.candidates.length,0);
});
test('reobserve, stop and final tap do not create edges',async()=>{
  const r=await review({...map,steps:[{screen:1,action:'reobserve'},{screen:2,action:'stop'},{...tap,screen:3}]});
  assert.equal(r.edges.length,0);
  assert.equal(r.unconfirmed[0].label,'Cart');
  assert.equal(r.flows.length,0);
});
test('missing observations and legacy events cannot invent transitions',async()=>{
  const r=await graph({...map,screens:[home,{...cart,screenNumber:3}],steps:[tap,{kind:'step',message:'Tapped Cart.'}]});
  assert.equal(r.edges.length,0);
  assert.equal(r.unresolved.length,2);
  await assert.rejects(graph({...map,steps:[tap,tap]}));
  await assert.rejects(graph({...map,screens:[home,{...cart,screen:1}]}));
});
test('repeat taps on the same view are evidence for review only',async()=>{
  const r=await review({...map,screens:[home,home,home],steps:[tap,{...tap,screen:2}]});
  assert.equal(r.deadEnds.candidates[0].reason,'repeated-no-change');
  assert.equal(r.flows.length,0);
});
test('raw node labels filter editable data and duplicate labels require IDs',async()=>{
  const nodes=['a','b'].map(id=>({id,text:'Cart',enabled:true,clickable:true}));
  nodes.push({editable:true,text:'private'});
  const r=await review({...map,screens:[{nodes},cart],steps:[tap]});
  assert.equal(r.nodes[0].labels.join(),'Cart');
  assert.equal(r.unvisited[0].control,'b');
});
test('map diff ignores order, reports changed labels and partial scope',async()=>{
  const r=await compare(map,{...map,coverage:{partial:true},screens:[{...cart,labels:['Full']},{...home,labels:['Cart','Help']}]});
  assert.equal(r.unchanged,1);
  assert.equal(r.changed[0].added.join(),'Full');
  assert.equal(r.changed[0].missing.join(),'Empty');
  assert(r.partial);
});
test('ambiguous windows stay unresolved and cross-package comparisons fail',async()=>{
  const r=await compare({...map,screens:[home,{...cart,window:'Main'}]},{...map,screens:[{...home,labels:['Changed']}]});
  assert.equal(r.ambiguous.length,1);
  assert.equal(r.changed.length,0);
  await assert.rejects(compare(map,{...map,packageName:'other'}));
});
