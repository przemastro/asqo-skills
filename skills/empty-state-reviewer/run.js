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
 const issues=[];
 for(const s of rows(d.states)){
  if(!s.id||number(s.count)!==0||typeof s.loading!=='boolean')throw Error('Supply explicit empty states');
  if(s.loading&&s.message)issues.push({id:s.id,reason:'loading and empty copy'});
  if(!s.loading&&!s.message?.trim())issues.push({id:s.id,reason:'missing explanation'});
  if(!s.loading&&!s.action)issues.push({id:s.id,reason:'no next step'});
 }
 return {issues};
}
