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

function strings(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>typeof x!=='string'||!x.trim())||new Set(xs).size!==xs.length) throw Error('Expected distinct nonempty strings');
 return xs;
}

function evaluate(d){
 const skills=rows(d.skills);
 strings(skills.map(s=>s.id));
 const steps=skills.map((s,i)=>{
  if(!s.input||!s.output||!Array.isArray(s.capabilities)||s.capabilities.length||i&&skills[i-1].output!==s.input)throw Error('Incompatible or privileged step');
  return {id:'step-'+(i+1),use:s.id,input:s.input,output:s.output};
 });
 const input=steps.at(-1).output;
 steps.push({id:'review',use:'orchestrator.approval-gate',input,output:'approved-'+input});
 return {id:'draft',version:'0.1.0',steps};
}
