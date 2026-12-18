async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function strings(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>typeof x!=='string'||!x.trim())||new Set(xs).size!==xs.length) throw Error('Expected distinct nonempty strings');
 return xs;
}

function evaluate(d){
 const declared=strings(d.declared);
 if(!Array.isArray(d.used)||!d.rationales)throw Error('Missing permission evidence');
 return {unjustified:declared.filter(x=>!Object.hasOwn(d.rationales,x)||!d.rationales[x]?.trim()),notObserved:declared.filter(x=>!d.used.includes(x)),undeclared:d.used.filter(x=>!declared.includes(x))};
}
