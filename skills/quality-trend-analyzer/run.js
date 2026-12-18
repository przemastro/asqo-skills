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
 const groups=new Map();
 for(const r of results(d)){
  if(!r.build)throw Error('Missing build');
  if(!groups.has(r.build))groups.set(r.build,{build:r.build,Pass:0,Fail:0,Skipped:0,Inconclusive:0});
  groups.get(r.build)[r.result]++;
 }
 return {builds:[...groups.values()].map(g=>({...g,passRate:g.Pass+g.Fail?g.Pass/(g.Pass+g.Fail):null}))};
}
