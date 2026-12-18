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
 const keys=strings(d.requirements),tests=suiteRows(d);
 const matrix=keys.map(id=>{
  const linked=tests.filter(t=>t.requirements.includes(id));
  return {id,tests:linked.filter(t=>!t.disabled).map(t=>t.id),disabled:linked.filter(t=>t.disabled).map(t=>t.id)};
 });
 return {matrix,orphanRefs:[...new Set(tests.flatMap(t=>t.requirements).filter(r=>!keys.includes(r)))],unlinked:tests.filter(t=>!t.requirements.length).map(t=>t.id)};
}
