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

function number(x){
 if(!Number.isFinite(x)||x<0) throw Error('Expected nonnegative finite value');
 return x;
}

function strings(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>typeof x!=='string'||!x.trim())||new Set(xs).size!==xs.length) throw Error('Expected distinct nonempty strings');
 return xs;
}

function evaluate(d){
 const dims=rows(d.dimensions);
 strings(dims.map(x=>x.name));
 if(number(d.minimum)>1||dims.some(x=>!number(x.weight)))throw Error('Invalid rubric');
 const total=dims.reduce((n,x)=>n+x.weight,0);
 return {minimum:d.minimum,rubric:dims.map(x=>({name:x.name,weight:x.weight/total,mandatory:!!x.mandatory}))};
}
