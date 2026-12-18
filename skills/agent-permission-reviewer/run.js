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
 if(![d.allowed,d.requiresApproval].every(xs=>Array.isArray(xs)&&xs.every(x=>typeof x==='string'&&x.trim())))throw Error('Missing policy');
 const findings=[];
 rows(d.events).forEach(({op,approved},index)=>{
  if(!d.allowed.includes(op))findings.push({index,op,reason:'outside scope'});
  else if(d.requiresApproval.includes(op)&&approved!==true)findings.push({index,op,reason:'missing approval'});
 });
 return {findings};
}
