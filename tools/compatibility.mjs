// Integration check against an adjacent trusted Sandbox checkout. No network or device.
import {readFileSync,readdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
import {inspect} from './validate.mjs';

const sandbox=resolve(process.argv[2]||'../Sandbox');
const load=name=>import(pathToFileURL(join(sandbox,'dist',name+'.js')));
const {loadRepositoryResources}=await load('source-loader');
const {indexSkills}=await load('skill-registry');
const {compileWorkflow}=await load('workflow-catalog');
const {validate}=await load('skill-validator');
const sources=['.',process.argv[3]||'../asqo-action-skills'];
const roots=new Map(sources.map(root=>[inspect(root).catalog.repository,root]));
const read=(repo,rev,path)=>readFileSync(join(roots.get(repo),path),'utf8');
const sha='a'.repeat(40);
const workflow=JSON.parse(readFileSync('workflows/android-stories.json'));
const catalog=new Map();
const docs=inspect('.').docs;
const invoke=async(code,input,proxy,signal,context)=>runInNewContext(code+';run(...args)',{args:[input,proxy,context]},{timeout:1000});
for(const [repo,root] of roots) {
  function walk(dir='') {
    return readdirSync(join(root,dir),{withFileTypes:true}).filter(x=>x.name!=='.git').flatMap(x=>{
      const path=dir+x.name;
      if(x.isDirectory()) return walk(path+'/');
      const text=read(repo,sha,path),size=Buffer.byteLength(text);
      return [{path,type:'blob',size,sha:createHash('sha1').update('blob '+size+'\0').update(text).digest('hex')}];
    });
  }
  const tree={tree:walk()};
  const original=globalThis.fetch;
  try {
    globalThis.fetch=async url=>{
      const path=decodeURIComponent(new URL(url).pathname);
      if(new URL(url).hostname==='raw.githubusercontent.com'){
        const prefix='/'+repo+'/'+sha+'/';
        assert(path.startsWith(prefix));
        return new Response(read(repo,sha,path.slice(prefix.length)));
      }
      assert(path.startsWith('/repos/'+repo+'/'));
      if(path.includes('/commits/')) return Response.json({sha,commit:{tree:{sha}}});
      if(path.includes('/git/trees/')) return Response.json(tree);
      const file=path.split('/contents/')[1];
      return Response.json({type:'file',encoding:'base64',sha,content:Buffer.from(read(repo,sha,file)).toString('base64')});
    };
    const source=await loadRepositoryResources({url:'https://github.com/'+repo,ref:'master',kind:'skills'});
    const expected=inspect(root).catalog;
    for(const key of ['skills','workflows']) assert.deepEqual(source.catalog[key].map(x=>x.id),expected[key].map(x=>x.id));
    console.log(repo,source.totalBytes,'snapshot bytes');
  } finally {globalThis.fetch=original}
  const cache={};
  const store=async(k,update)=>update(cache);
  const index=()=>indexSkills({name:repo,ref:'master'},sha,tree,workflow,read,store);
  const {skills}=await index();
  assert.equal((await index()).reused,skills.length);
  assert.deepEqual(skills.map(s=>s.id.split('/').pop()).sort(),[...inspect(root).runtime.keys()].sort());
  for(const s of skills) {
    const id=s.id.split('/').pop();
    const m=JSON.parse(read(repo,sha,'skills/'+id+'/runtime.json'));
    const result=await validate(s,read,invoke,workflow);
    assert.equal(result.status,'PASS',id+' '+result.reason);
    assert(!catalog.has(id));
    catalog.set(id,{...m,repo,sha,key:s.id});
    console.log(id,result.status);
  }
}
const repo='przemastro/asqo-skills';
for(const doc of docs) {
  const result=compileWorkflow(doc,{repo,sha,path:'workflows/'+doc.id+'.json'},catalog,{...workflow,repo,sha});
  assert(result.stories||result.blocks.length);
  console.log(doc.id,'compiled');
}
const runner=read('przemastro/asqo-action-skills',sha,'skills/android-scenario-runner/run.js');
assert.equal(runner.trimEnd(),readFileSync(join(sandbox,'android-bridge/app/src/main/assets/scenario-skill.js'),'utf8').trimEnd());
console.log('Android Bridge runner matches');

// Exercise the real observation loop and preflight with a synthetic Android bridge.
const {exploreScreens}=await load('model-exploration');
const {preflight}=await load('contracts');
const doc=docs.find(d=>d.id==='explore-and-review');
const {blocks}=compileWorkflow(doc,{repo,sha,path:'workflows/explore-and-review.json'},catalog);
const byKey=new Map([...catalog.values()].map(m=>[m.key,m]));
assert.equal(preflight(blocks,byKey,{android:false}).errors.length,1);
assert.deepEqual(preflight(blocks,byKey,{android:true}).errors,[]);
const pkg='qa.synthetic.demo',report={packageName:pkg,runId:'trace',screens:[],steps:[]};
let tapped=false;
const bridge={connected:()=>true,target:{value:pkg},async command(op){
  if(op==='tap'){assert(!tapped);tapped=true;return}
  if(['select-app','prepare-scenario-app'].includes(op))return;
  assert(['inspect','screen'].includes(op));
  return {packageName:pkg,window:tapped?'Cart':'Main',originX:0,originY:0,width:400,height:400,
    nodes:(tapped?['Empty']:['Cart','Help']).map((text,i)=>({text,id:String(i),enabled:true,clickable:!tapped,bounds:[0,0,50,50]}))};
}};
const signal=new AbortController().signal;
let value={packageName:pkg};
for(const step of doc.steps.slice(0,-1)){
  const m=catalog.get(step.use);
  value=await invoke(read(m.repo,sha,'skills/'+m.id+'/run.js'),value,m.capabilities.length?async(op,target)=>{
    assert.equal(op,'explore');assert.equal(target,pkg);
    return exploreScreens(bridge,report,async()=>tapped?'stop':'tap 0',signal,async()=>{});
  }:undefined,signal);
}
assert.equal(value.flows[0].actions[0],'Cart');
assert.equal(value.unvisited[0].label,'Help');
console.log('Android preflight and exploration trace passed');
