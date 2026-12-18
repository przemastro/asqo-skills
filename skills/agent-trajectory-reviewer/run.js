async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function evaluate(d){
 if(!Array.isArray(d.plan)||!d.plan.length||!Array.isArray(d.actual)||[...d.plan,...d.actual].some(v=>typeof v!=='string'||!v))throw Error('Invalid trace');
 let i=0;
 while(i<d.plan.length&&d.plan[i]===d.actual[i])i++;
 return {firstDifference:i===d.plan.length&&i===d.actual.length?null:i,remaining:d.plan.slice(i),observed:d.actual.slice(i)};
}
