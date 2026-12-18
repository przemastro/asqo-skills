async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function evaluate(d){
 if(!/^[a-z][a-z0-9-]+$/.test(d.id)||!Array.isArray(d.capabilities)||!Array.isArray(d.side_effects))throw Error('Incomplete manifest');
 const issues=[];
 if(d.path!=='skills/'+d.id+'/SKILL.md')issues.push('path mismatch');
 if(d.side_effects.length!==1||d.side_effects[0]!=='read')issues.push('non-read effect');
 if(d.capabilities.length!==1||d.capabilities[0]!=='isolated_js')issues.push('special capability');
 if(!['VALIDATED','STABLE'].includes(d.maturity))issues.push('not validated');
 return {issues,reviewRequired:true};
}
