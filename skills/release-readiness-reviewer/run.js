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

function strings(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>typeof x!=='string'||!x.trim())||new Set(xs).size!==xs.length) throw Error('Expected distinct nonempty strings');
 return xs;
}

function evaluate(d){
 const records=results(d),required=strings(d.required);
 if(!Array.isArray(d.blockers)||!records[0].build||records.some(r=>r.build!==records[0].build))throw Error('One build and explicit blockers required');
 strings(records.map(r=>r.id));
 const missing=required.filter(id=>!records.some(r=>r.id===id));
 return {build:records[0].build,blockers:d.blockers,missing,failed:records.filter(r=>r.result==='Fail').map(r=>r.id),
  unresolved:records.filter(r=>required.includes(r.id)&&['Inconclusive','Skipped'].includes(r.result)).map(r=>r.id)};
}
