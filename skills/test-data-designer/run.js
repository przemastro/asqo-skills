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

function range(d){
 const {min,max}=d;
 if(![min,max,min-1,max+1].every(Number.isSafeInteger)||min>max)throw Error('Use an inclusive safe integer range');
 return [min,max];
}

function evaluate(d){
 const fs=rows(d.fields);
 strings(fs.map(x=>x.name));
 const baseline=Object.fromEntries(fs.map(f=>[f.name,range(f)[0]]));
 return {baseline,invalid:fs.flatMap(f=>[f.min-1,f.max+1].map(n=>({...baseline,[f.name]:n})))};
}
