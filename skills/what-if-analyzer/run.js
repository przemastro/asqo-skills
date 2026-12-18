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

function evaluate(d){
 const stages=strings(d.stages),faults=strings(d.faults);
 if(stages.length*faults.length>300)throw Error('Split scenario set');
 return {scenarios:stages.flatMap(stage=>faults.map(fault=>({stage,fault,review:['state before','state after','retry outcome']})))};
}
