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
 const required=strings(d.required),skills=rows(d.skills),missing=[],blocked=[],available=[];
 strings(skills.map(s=>s.id));
 for(const k of required){
  const providers=skills.filter(s=>strings(s.provides).includes(k));
  if(!providers.length)missing.push(k);
  else if(!providers.some(s=>s.allowed===true))blocked.push(k);
  else available.push(k);
 }
 return {missing,blocked,available};
}
