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
 const before=rows(d.baseline.operations),after=rows(d.current.operations);
 for(const ops of [before,after])strings(ops.map(o=>o.key));
 const changes=[];
 for(const a of before){
  const b=after.find(o=>o.key===a.key);
  if(!b){changes.push({removed:a.key});continue}
  const newRequired=b.required.filter(x=>!a.required.includes(x)),lostCodes=a.responses.filter(x=>!b.responses.includes(x));
  if(newRequired.length||lostCodes.length)changes.push({key:a.key,newRequired,lostCodes});
 }
 return {changes,unresolved:[...d.baseline.unresolved??[],...d.current.unresolved??[]]};
}
