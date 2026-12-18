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

function rows(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>!x||typeof x!=='object'||Array.isArray(x))) throw Error('Expected 1 to 500 records');
 return xs;
}

function evaluate(d){
 const limit=number(d.maxTokensPerTrial),min=number(d.minPassRate);
 if(min>1)throw Error('Invalid pass rate');
 const review=rows(d.scores).map(s=>{
  if(!s.id||!s.version||!Number.isInteger(s.trials)||s.trials<1||number(s.passRate)>1)throw Error('Invalid trial summary');
  return {id:s.id,version:s.version,belowTarget:s.passRate<min,excessTokens:Math.max(0,number(s.tokens)/s.trials-limit)};
 }).filter(s=>s.belowTarget||s.excessTokens>0);
 return {review};
}
