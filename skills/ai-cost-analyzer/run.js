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

function tokens(c){
 if(![c.input,c.output].every(n=>Number.isSafeInteger(n)&&n>=0)||typeof c.model!=='string'||!c.model.trim())throw Error('Invalid token record');
 return c.input+c.output;
}

function evaluate(d){
 const costs=rows(d.calls).map(c=>{
  tokens(c);
  const cost=(c.input*number(c.inputPerMillion)+c.output*number(c.outputPerMillion))/1e6;
  return {model:c.model,cost:number(cost)};
 });
 const total=number(costs.reduce((sum,c)=>sum+c.cost,0));
 return {costs,total,overBudget:d.budget==null?null:total>number(d.budget)};
}
