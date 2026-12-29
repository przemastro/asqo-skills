import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const run=(id,data)=>runInNewContext(readFileSync('skills/'+id+'/run.js','utf8')+';run(data)',{data},{timeout:1000});
test('every factor pair occurs even with asymmetric levels',async()=>{
 const factors={a:['1','2','3'],b:['1','2'],c:['1','2','3','4'],d:['1','2']};
 const {cases}=await run('pairwise-generator',{factors});
 for(const [a,as] of Object.entries(factors))for(const [b,bs] of Object.entries(factors)){
  if(a===b)continue;
  for(const x of as)for(const y of bs)assert(cases.some(r=>r[a]===x&&r[b]===y));
 }
 await assert.rejects(run('pairwise-generator',{factors:{a:Array.from({length:40},(_,i)=>String(i)),b:Array.from({length:40},(_,i)=>String(i))}}));
});
test('review Polish stories with a cyclic dependency without infinite traversal',async()=>{
 let value=[
  {file:'one.md',text:'# QA-1 Koszyk\nJako klient chcę kupić, aby dostać przesyłkę\nZakładając pusty koszyk\nKiedy dodam produkt\nWtedy wynik pojawia się szybko\nZależy od: QA-2'},
  {file:'two.md',text:'# QA-2 Płatność\nZależy od: QA-1'}];
 const doc=JSON.parse(readFileSync('workflows/review-requirements.json'));
 for(const step of doc.steps.slice(0,-1))value=await run(step.use,value);
 assert.equal(value.stories[0].actor,'klient');
 assert.equal(value.stories[0].benefit,'dostać przesyłkę');
 assert.equal(value.stories[0].criteria[0].complete,true);
 assert.equal(value.stories[0].ambiguities[0].n,5);
 assert.equal(value.cycles.length,1);
 assert.equal(value.impact[0].affected.length,1);
 assert(value.questions.some(q=>q.lines.includes(5)&&q.question.startsWith('Which measurable criterion')));
});
test('release recommendations never authorize production and unknown mandatory outcomes block',async()=>{
 for(const result of ['Skipped','Inconclusive','Fail','Pass']){
  const readiness=await run('release-readiness-reviewer',{runs:[{id:'one',build:'b',result}],required:['one'],blockers:[]});
  const decision=await run('go-no-go-advisor',readiness);
  assert.equal(decision.requiresHuman,true);
  assert.equal(decision.recommendation,result==='Pass'?'request review':'hold');
 }
});
test('test selection reports disabled-only coverage',async()=>{
 const x=await run('traceability-matrix-generator',{requirements:['a','b'],tests:[{id:'t',requirements:['a'],disabled:true}]});
 const y=await run('test-gap-analyzer',await run('coverage-analyzer',x));
 assert.equal(y.percent,0);
 assert.equal(y.gaps[0].reason,'disabled-only');
 assert.equal(y.gaps[1].reason,'missing');
});
test('zero-width domain has exactly three boundary probes',async()=>{
 const {cases}=await run('boundary-value-analyzer',{min:-1,max:-1});
 assert.deepEqual(structuredClone(cases),[{value:-2,valid:false},{value:-1,valid:true},{value:0,valid:false}]);
});

test('refinement prompts use English and preserve quoted evidence',async()=>{
 const story={id:'QA-1',lines:[{n:1,text:'Response time'}],blockers:[],
  conflicts:[{key:'limit',values:[{line:1},{line:2}]}],ambiguities:[{text:'Quickly',n:3}],
  gaps:['negative path'],depends:['QA-2']};
 const {questions}=await run('refinement-assistant',{stories:[story]});
 assert.deepEqual(Array.from(questions,q=>q.question),[
  'Which value applies to limit and under what conditions?',
  'Which measurable criterion should replace “Quickly”?',
  'What information would resolve the gap “negative path”?',
  'Which behaviours depend on QA-2?'
 ]);
});
