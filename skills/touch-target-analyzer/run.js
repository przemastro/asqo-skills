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

function boxes(d){
 const xs=rows(d.elements);
 strings(xs.map(x=>x.id));
 for(const r of xs)if(![r.x,r.y,r.width,r.height].every(Number.isFinite)||r.width<0||r.height<0)throw Error('Invalid element bounds');
 return xs;
}

function number(x){
 if(!Number.isFinite(x)||x<0) throw Error('Expected nonnegative finite value');
 return x;
}

function evaluate(d){
 const threshold=number(d.threshold??44);
 if(!threshold)throw Error('Positive threshold required');
 return {threshold,small:boxes(d).filter(x=>x.interactive&&Math.min(x.width,x.height)<threshold).map(x=>x.id)};
}
