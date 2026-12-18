async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function strings(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>typeof x!=='string'||!x.trim())||new Set(xs).size!==xs.length) throw Error('Expected distinct nonempty strings');
 return xs;
}

function rows(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>!x||typeof x!=='object'||Array.isArray(x))) throw Error('Expected 1 to 500 records');
 return xs;
}

function number(x){
 if(!Number.isFinite(x)||x<0) throw Error('Expected nonnegative finite value');
 return x;
}

function evaluate(d){
 strings(rows(d.tests).map(t=>t.id));
 const ranked=d.tests.map(t=>{
  if(!Number.isSafeInteger(t.runs))throw Error('Expected integer runs');
  const gain=number(t.manualMinutes)-number(t.automatedMinutes),investment=number(t.buildMinutes)+number(t.maintenanceMinutes);
  return {id:t.id,savedMinutes:gain*number(t.runs)-investment,breakEvenRuns:gain>0?Math.ceil(investment/gain):null};
 }).sort((a,b)=>b.savedMinutes-a.savedMinutes);
 return {ranked};
}
