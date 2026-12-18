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
 strings(rows(d.defects).map(x=>x.id));
 const escaped=d.defects.filter(x=>x.found==='production');
 const total=escaped.length+d.defects.filter(x=>x.found==='qa').length;
 return {share:total?escaped.length/total:null,escaped:escaped.map(x=>x.id),unknown:d.defects.filter(x=>!['qa','production'].includes(x.found)).map(x=>x.id)};
}
