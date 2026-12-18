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

function evaluate(d){
 const cases=[];
 for(const op of rows(d.operations)){
  if(!op.key||!Array.isArray(op.responses)||!Array.isArray(op.required))throw Error('Incomplete operation');
  for(const status of op.responses) cases.push({operation:op.key,expected:status,setup:'derive from contract'});
  for(const omit of op.required)cases.push({operation:op.key,omit,expected:op.responses.includes('400')?'400 candidate':'clarify validation response'});
 }
 return {cases,unresolved:d.unresolved??[]};
}
