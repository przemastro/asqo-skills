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
 const required=strings(d.required),budget=number(d.budget);
 const candidates=rows(d.models).filter(m=>m.approved===true&&Array.isArray(m.capabilities)&&required.every(c=>m.capabilities.includes(c))&&number(m.cost)<=budget).sort((a,b)=>a.cost-b.cost);
 return {recommended:candidates[0]?.id??null,candidates:candidates.map(m=>m.id)};
}
