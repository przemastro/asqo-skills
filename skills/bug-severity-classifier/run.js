async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function evaluate(d){
 if(!d.id||[d.dataLoss,d.blocked,d.workaround].some(v=>typeof v!=='boolean'))throw Error('Missing impact flags');
 const severity=d.dataLoss?'critical':d.blocked&&!d.workaround?'major':d.blocked?'moderate':'minor';
 return {...d,severity,reviewRequired:true};
}
