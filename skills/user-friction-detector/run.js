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
 const steps=rows(d.steps),limit=number(d.limitMs),slow=[],returns=[];
 steps.forEach((s,i)=>{
  if(!s.screen)throw Error('Missing screen');
  if(number(s.ms)>limit)slow.push(i+1);
  if(i>=2&&steps[i-2].screen===s.screen&&steps[i-1].screen!==s.screen)returns.push(i+1);
 });
 return {slow,returns};
}
