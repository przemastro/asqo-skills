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
 const groups=new Map(),unknown=[];
 for(const r of results(d)){
  if(!r.build){unknown.push(r.id);continue}
  const key=JSON.stringify([r.id,r.build,r.environment]);
  if(!groups.has(key))groups.set(key,{id:r.id,build:r.build,environment:r.environment,pass:0,fail:0});
  const g=groups.get(key);
  if(r.result==='Pass')g.pass++;
  if(r.result==='Fail')g.fail++;
 }
 return {candidates:[...groups.values()].filter(g=>g.pass&&g.fail),unknown};
}
