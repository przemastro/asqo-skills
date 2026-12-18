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
 strings(rows(d.examples).map(x=>x.id));
 return {cases:d.examples.flatMap(x=>{
  if(!x.prompt?.trim()||!x.expected)throw Error('Missing oracle');
  return [{id:x.id,prompt:x.prompt,expected:x.expected},{id:x.id+'-spacing',prompt:' '+x.prompt+' ',expected:x.expected,review:true},{id:x.id+'-empty',prompt:'',expected:'clarify missing input',review:true}];
 })};
}
