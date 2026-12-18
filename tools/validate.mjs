import assert from 'node:assert/strict';
import {readFileSync, readdirSync, existsSync} from 'node:fs';
import {join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {Script} from 'node:vm';

const idPattern = /^[a-z][a-z0-9-]*$/;
const version = /^\d+\.\d+\.\d+$/;
const unique = (values, label) => assert.equal(new Set(values).size, values.length, 'Duplicate '+label);
const read = path => readFileSync(path,'utf8').replaceAll('\r\n','\n');

// Only accept the flat YAML subset consumed by the ASQO catalog loader.
export function parse(text) {
  const data = Object.create(null);
  let group, row;
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim() || /^\s*#/.test(line)) continue;
    const top = /^(catalog_version|repository|skills|workflows|runtime_actions): *(.*)$/.exec(line);
    if (top) {
      const [,key,value] = top;
      assert(!(key in data), 'Duplicate '+key);
      row = group = null;
      if (['repository','catalog_version'].includes(key)) data[key] = value;
      else {
        assert(['','[]'].includes(value), line);
        data[key] = [];
        if (!value) group = data[key];
      }
      continue;
    }
    const start = /^  - id: ([a-z0-9.-]+)$/.exec(line);
    if (start && group) {
      row = {id:start[1]};
      group.push(row);
      continue;
    }
    const field = /^    ([a-z][a-z_]*): (.+)$/.exec(line);
    assert(field && row, 'Unsupported catalog line '+line);
    const [,key,value] = field;
    if(key==='description') assert(!/:\s|\s#/.test(value),'Unsafe plain YAML description');
    assert(!(key in row),'Duplicate '+key);
    if (['inputs','outputs','capabilities','side_effects'].includes(key)) {
      assert(/^\[[\w-]+(?:, *[\w-]+)*\]$/.test(value),line);
      row[key] = value.slice(1,-1).split(/, */);
      unique(row[key], key);
    } else row[key] = value;
  }
  assert.equal(data.catalog_version,'1');
  return data;
}

export function inspect(root) {
  const file = p => join(root,p);
  const json = p => JSON.parse(read(file(p)));
  const catalog = parse(read(file('catalog.yaml')));
  const action = catalog.repository === 'przemastro/asqo-action-skills';
  assert(action || catalog.repository === 'przemastro/asqo-skills');
  const schema = json('schemas/skill.schema.json');
  const ids = catalog.skills.map(s=>s.id);
  assert(ids.length);
  const workflows = catalog.workflows.map(w=>w.id);
  const runtime = new Map();
  for (const s of catalog.skills) {
    const {id,mode,maturity,capabilities,side_effects:effects} = s;
    assert.match(id,idPattern);
    assert.match(s.version,version);
    assert.match(s.domain,idPattern);
    assert.deepEqual(Object.keys(s).sort(),[...schema.required].sort(),id);
    assert.equal(s.kind,action?'action':'analysis');
    assert.equal(s.path,'skills/'+id+'/SKILL.md');
    assert(s.description.trim().length>10,id);
    const doc = read(file(s.path));
    assert(doc.startsWith('---\nname: '+id+'\n') && doc.includes('\n---\n'),id);
    const dir = 'skills/'+id+'/';
    assert.deepEqual(json(dir+'manifest.json'),s,'Manifest drift '+id);
    const executable = mode==='isolated-js-v1';
    assert.equal(existsSync(file(dir+'runtime.json')),executable,id);
    assert.equal(existsSync(file(dir+'run.js')),executable,id);
    if (!executable) {
      assert.equal(mode,'instruction');
      assert.equal(maturity,'DRAFT');
      assert(!capabilities.includes('isolated_js'));
      assert.deepEqual(effects,action?['read','file_write']:['read']);
      continue;
    }
    assert(['VALIDATED','STABLE'].includes(maturity),id+' cannot be published');
    const caps = {'exploratory-tester':['android-exploration'],'app-inspector':['android-exploration'],'android-scenario-runner':['android'],'story-loader':['story-repository-read']}[id] ?? [];
    const device=caps.some(c=>c.startsWith('android'));
    if(device) assert(action,id);
    if(action && !device) {
      assert.deepEqual(caps,[],id);
      assert.equal(s.mode,'isolated-js-v1');
    }
    assert.deepEqual(capabilities,['isolated_js',...caps]);
    assert.deepEqual(effects,device?['read','device_action']:['read']);
    const m = json(dir+'runtime.json');
    assert.deepEqual(m,{id,version:s.version,runtime:mode,entry:'run.js',input:s.inputs[0],output:s.outputs[0],capabilities:caps});
    assert.equal(s.inputs.length,1);
    assert.equal(s.outputs.length,1);
    const code = read(file(dir+'run.js'));
    assert.match(code,/async\s+function\s+run\s*\(/);
    new Script(code,{filename:dir+'run.js'});
    runtime.set(id,m);
  }
  const extra = action?[]:['skill-maintenance'];
  assert.deepEqual(readdirSync(file('skills')).sort(),[...ids,...extra].sort());
  for (const id of extra) assert.deepEqual(readdirSync(file('skills/'+id)),['SKILL.md']);
  const [header,...lines] = read(file('proposals/backlog.csv')).trimEnd().split('\n');
  assert.equal(header,'id,domain,kind,package,maturity');
  const backlog = lines.map(line=>{
    assert(/^[a-z][a-z0-9-]*,[a-z][a-z0-9-]*,(skill|workflow|profile),([1-9]|10|11|later),PROPOSED$/.test(line),line);
    return line.split(',')[0];
  });
  const names = [...ids,...workflows,...backlog,...extra];
  unique(names,'id');
  const docs = catalog.workflows.map(w=>{
    assert.match(w.id,idPattern);
    assert.match(w.version,version);
    assert.equal(w.path,'workflows/'+w.id+'.json');
    const doc = json(w.path);
    assert.equal(doc.id,w.id);
    assert.equal(doc.version,w.version);
    checkFlow(doc,runtime,!action);
    return doc;
  });
  if (existsSync(file('workflows'))) assert.deepEqual(readdirSync(file('workflows'),{recursive:true}).filter(p=>p.endsWith('.json')).sort(),workflows.map(id=>id+'.json').sort());
  return {names,runtime,docs,backlog,catalog};
}

export function checkFlow(doc,runtime,local=false) {
  assert(doc.steps.length>0,doc.id);
  unique(doc.steps.map(s=>s.id),'step');
  let previous, gates=0;
  for (const step of doc.steps) {
    assert.match(step.id,idPattern);
    assert(step.input && step.output);
    if (previous) assert.equal(step.input,previous.output,doc.id);
    if (step.use==='orchestrator.approval-gate') {
      assert(previous && !gates,doc.id);
      gates++;
    } else {
      const m = runtime.get(step.use);
      if (m) {
        assert.equal(step.input,m.input);
        assert.equal(step.output,m.output);
        if (step.version) assert.equal(step.version,m.version);
      } else assert(local && ['app-inspector','exploratory-tester','android-scenario-runner','device-compatibility-tester','data-reconciliation','database-validator'].includes(step.use),'Unavailable '+step.use);
      if (step.use==='android-scenario-runner') {
        assert.equal(previous?.use,'orchestrator.approval-gate');
        assert.equal(step.input,'approved');
      }
      if (['app-inspector','exploratory-tester'].includes(step.use)) assert.equal(previous,undefined);
    }
    previous=step;
  }
  assert.equal(gates,1,doc.id+' needs review');
}

if (process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const sources = [inspect(process.cwd()),...process.argv.slice(2).map(inspect)];
  unique(sources.flatMap(s=>s.names),'cross-source id');
  const runtime = new Map(sources.flatMap(s=>[...s.runtime]));
  const docs = sources.flatMap(s=>s.docs);
  if (sources.length>1) for (const doc of docs) checkFlow(doc,runtime);
  console.log(JSON.stringify({sources:sources.length,skills:sources.reduce((n,s)=>n+s.catalog.skills.length,0),
    runtimes:runtime.size,workflows:docs.length,proposed:sources.reduce((n,s)=>n+s.backlog.length,0)}));
}
