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
 const issues=[];
 for(const c of rows(d.claims)){
  if(!c.id)throw Error('Claim ID required');
  if(!c.source||!Object.hasOwn(d.sources,c.source))issues.push({id:c.id,reason:'missing reference'});
  else if(!c.quote?.trim()||!d.sources[c.source].includes(c.quote))issues.push({id:c.id,reason:'quote mismatch'});
 }
 return {issues,requiresSemanticReview:true};
}
