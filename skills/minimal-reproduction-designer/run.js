async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function evaluate(d){
 if(!Array.isArray(d.steps)||d.steps.length<2||d.steps.length>50||!Array.isArray(d.required)||d.required.some(n=>!Number.isInteger(n)||n<0||n>=d.steps.length))throw Error('Invalid step set');
 return {trials:d.steps.flatMap((_,i)=>d.required.includes(i)?[]:[{omit:i,steps:d.steps.filter((_,j)=>j!==i)}])};
}
