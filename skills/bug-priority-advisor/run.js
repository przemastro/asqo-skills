async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function number(x){
 if(!Number.isFinite(x)||x<0) throw Error('Expected nonnegative finite value');
 return x;
}

function evaluate(d){
 if(!d.id||!['critical','major','moderate','minor'].includes(d.severity)||typeof d.releaseBlocker!=='boolean'||number(d.reach)>1)throw Error('Missing severity or reach');
 const priority=d.releaseBlocker||d.severity==='critical'?'P0':d.severity==='major'||d.reach>=0.5?'P1':d.severity==='moderate'?'P2':'P3';
 return {id:d.id,priority,reviewRequired:true};
}
