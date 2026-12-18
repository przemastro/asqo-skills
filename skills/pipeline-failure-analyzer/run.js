async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function rows(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>!x||typeof x!=='object'||Array.isArray(x))) throw Error('Expected 1 to 500 records');
 return xs;
}

function strings(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>typeof x!=='string'||!x.trim())||new Set(xs).size!==xs.length) throw Error('Expected distinct nonempty strings');
 return xs;
}

function evaluate(d){
 const jobs=rows(d.jobs);
 strings(jobs.map(x=>x.id));
 const failed=jobs.filter(j=>j.status==='failed');
 const blocking=failed.filter(j=>j.allowFailure!==true).map(j=>j.id);
 return {blocking,allowed:failed.filter(j=>j.allowFailure===true).map(j=>j.id),blocked:jobs.filter(j=>j.status==='skipped'&&j.needs?.some(id=>blocking.includes(id))).map(j=>j.id)};
}
