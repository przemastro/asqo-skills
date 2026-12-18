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
 return {questions:rows(d.claims).flatMap(c=>{
  if(!c.id)throw Error('Claim ID required');
  return ['scope','evidence','counterexamples'].filter(k=>!c[k]?.length).map(field=>({id:c.id,field,question:'What '+field+' supports or limits '+c.id+'?'}));
 })};
}
