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

function number(x){
 if(!Number.isFinite(x)||x<0) throw Error('Expected nonnegative finite value');
 return x;
}

function evaluate(d){
 const tasks=rows(d.tasks).map(({id,low,likely,high})=>{
  if(!id||number(low)>number(likely)||likely>number(high))throw Error('Invalid estimate range');
  return {id,hours:(low+4*likely+high)/6};
 });
 const hours=tasks.reduce((a,t)=>a+t.hours,0)*(1+number(d.bufferPercent??0)/100);
 if(!Number.isFinite(hours))throw Error('Overflow');
 return {tasks,hours:Math.round(hours*100)/100};
}
