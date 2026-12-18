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
      return [{path,type:'blob',sha:createHash('sha1').update(read(repo,sha,path)).digest('hex')}];
    });
  }
  const tree={tree:walk()};
  const original=globalThis.fetch;
  try {
    globalThis.fetch=async url=>{
      const path=decodeURIComponent(new URL(url).pathname);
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
