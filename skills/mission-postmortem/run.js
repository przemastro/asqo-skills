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

function evaluate(d){
 if(!d.runId)throw Error('Missing run');
 const steps=rows(d.steps);
 const i=steps.findIndex(s=>['Failed','Blocked','Stopped','Inconclusive'].includes(s.status));
 return {runId:d.runId,first:i<0?null:steps[i],done:steps.slice(0,i<0?steps.length:i).filter(s=>s.status==='Done').map(s=>s.id),laterWrites:i<0?[]:steps.slice(i+1).filter(s=>s.sideEffect).map(s=>s.id)};
}
