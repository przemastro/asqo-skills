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

function results(d){
 const records=rows(d.runs);
 if(records.some(r=>typeof r.id!=='string'||!r.id.trim()||!['Pass','Fail','Inconclusive','Skipped'].includes(r.result)))throw Error('Invalid run');
 return records;
}

function evaluate(d){
 const latest=new Map(),failed=new Set();
 for(const r of results(d)){
  latest.set(r.id,r.result);
  if(r.result==='Fail')failed.add(r.id);
 }
 return {attempts:d.runs.length,distinct:latest.size,recovered:[...failed].filter(id=>latest.get(id)==='Pass'),latest:Object.fromEntries(latest)};
}
