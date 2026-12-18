async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function strings(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>typeof x!=='string'||!x.trim())||new Set(xs).size!==xs.length) throw Error('Expected distinct nonempty strings');
 return xs;
}

function rows(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>!x||typeof x!=='object'||Array.isArray(x))) throw Error('Expected 1 to 500 records');
 return xs;
}

function suiteRows(d){
 const tests=rows(d.tests);
 strings(tests.map(t=>t.id));
 for(const t of tests){
  if(!Array.isArray(t.requirements)||t.requirements.some(r=>typeof r!=='string'||!r.trim())) throw Error('Invalid trace references');
  if(t.tags!==undefined&&(!Array.isArray(t.tags)||t.tags.some(x=>typeof x!=='string')))throw Error('Invalid tags');
 }
 return tests;
}

function evaluate(d){
 const tests=suiteRows(d).filter(t=>!t.disabled);
 if(tests.some(t=>!Number.isFinite(t.duration)||t.duration<=0))throw Error('Positive duration required');
 const missing=new Set(strings(d.requirements)),selected=[];
 let duration=0;
 function take(t){
  selected.push(t.id);duration+=t.duration;
  for(const r of t.requirements)missing.delete(r);
 }
 tests.filter(t=>t.critical).forEach(take);
 while(missing.size){
  let best,score=0;
  for(const t of tests){
   const gain=[...new Set(t.requirements)].filter(r=>missing.has(r)).length/t.duration;
   if(gain>score){best=t;score=gain}
  }
  if(!best)break;
  take(best);
 }
 return {selected,duration,missing:[...missing]};
}
