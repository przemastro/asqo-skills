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
 const ids=new Set(),issues=[];
 let prior,gates=0;
 for(const s of rows(d.steps)){
  if(!s.id||!s.use||!s.input||!s.output)throw Error('Incomplete step');
  if(ids.has(s.id))issues.push({step:s.id,reason:'duplicate'});
  if(prior&&prior.output!==s.input)issues.push({step:s.id,reason:'type mismatch'});
  if(s.use==='orchestrator.approval-gate'){
   gates++;
   if(!prior)issues.push({step:s.id,reason:'empty review'});
  }
  ids.add(s.id);prior=s;
 }
 if(!gates)issues.push({reason:'missing review'});
 return {gates,issues};
}
