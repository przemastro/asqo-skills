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

function number(x){
 if(!Number.isFinite(x)||x<0) throw Error('Expected nonnegative finite value');
 return x;
}

function evaluate(d){
 const records=rows(d.results);
 strings(records.map(r=>r.uuid));
 const counts={passed:0,failed:0,broken:0,skipped:0,unknown:0},timings=[];
 for(const r of records){
  if(!Object.hasOwn(counts,r.status))throw Error('Unknown Allure status');
  counts[r.status]++;
  if(r.start!=null&&r.stop!=null){
   if(number(r.stop)<number(r.start))throw Error('Negative duration');
   timings.push({uuid:r.uuid,ms:r.stop-r.start});
  }
 }
 return {counts,failed:records.filter(r=>r.status==='failed').map(r=>r.uuid),broken:records.filter(r=>r.status==='broken').map(r=>r.uuid),slowest:timings.sort((a,b)=>b.ms-a.ms).slice(0,10)};
}
