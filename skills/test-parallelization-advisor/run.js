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
 if(!Number.isInteger(d.workers)||d.workers<1||d.workers>64)throw Error('Invalid worker count');
 const shards=Array.from({length:d.workers},()=>({tests:[],duration:0}));
 for(const t of suiteRows(d).filter(t=>!t.disabled).sort((a,b)=>b.duration-a.duration)){
  if(!Number.isFinite(t.duration)||t.duration<=0||t.serial) throw Error('Supply independent timed tests only');
  const target=shards.reduce((a,b)=>a.duration<=b.duration?a:b);
  target.tests.push(t.id);target.duration+=t.duration;
 }
 return {shards,makespan:Math.max(...shards.map(s=>s.duration))};
}
