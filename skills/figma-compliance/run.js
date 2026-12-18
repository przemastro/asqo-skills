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
 const design=rows(d.design),actual=rows(d.actual);
 for(const xs of [design,actual])strings(xs.map(x=>x.id));
 const missing=[],mismatches=[];
 for(const el of design){
  const found=actual.find(x=>x.id===el.id);
  if(!found){missing.push(el.id);continue}
  for(const property of Object.keys(el))if(el[property]!==found[property])mismatches.push({id:el.id,property,expected:el[property],actual:found[property]});
 }
 return {missing,mismatches};
}
