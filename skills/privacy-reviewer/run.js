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
 const items=rows(d.fields);
 strings(items.map(x=>x.name));
 return {items:items.map(x=>{
  const missing=['purpose','owner'].filter(k=>!x[k]?.trim());
  if(!Number.isInteger(x.retentionDays)||x.retentionDays<0)missing.push('retentionDays');
  return {name:x.name,missing};
 }).filter(x=>x.missing.length)};
}
