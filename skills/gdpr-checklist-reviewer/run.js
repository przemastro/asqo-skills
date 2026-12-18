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

function checklist(d){
 const required=strings(d.required),checks=rows(d.checks);
 strings(checks.map(c=>c.id));
 const missing=[],failed=[],unverified=[],supported=[];
 for(const id of required){
  const c=checks.find(x=>x.id===id);
  if(!c)missing.push(id);
  else if(c.status==='fail')failed.push(id);
  else if(c.status==='pass'&&Array.isArray(c.evidence)&&c.evidence.some(x=>typeof x==='string'&&x.trim()))supported.push(id);
  else unverified.push(id);
 }
 return {missing,failed,unverified,supported};
}

function evaluate(d){
 if(!d.activity)throw Error('Missing activity');
 const c=checklist(d);
 return {activity:d.activity,open:[...c.failed,...c.unverified,...c.missing].map(id=>({id,owner:Object.hasOwn(d.owners??{},id)?d.owners[id]:null}))};
}
