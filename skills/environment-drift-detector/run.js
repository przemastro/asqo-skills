async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function delta(d){
 const a=d.baseline,b=d.current;
 if([a,b].some(x=>!x||typeof x!=='object'||Array.isArray(x)||Object.values(x).some(v=>typeof v==='object'&&v!==null)))throw Error('Use flat key-value objects');
 return {added:Object.keys(b).filter(k=>!Object.hasOwn(a,k)),removed:Object.keys(a).filter(k=>!Object.hasOwn(b,k)),modified:Object.keys(a).filter(k=>Object.hasOwn(b,k)&&a[k]!==b[k])};
}

function strings(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>typeof x!=='string'||!x.trim())||new Set(xs).size!==xs.length) throw Error('Expected distinct nonempty strings');
 return xs;
}

function evaluate(d){
 const change=delta(d),excluded=d.exclude?strings(d.exclude):[];
 for(const k of Object.keys(change))change[k]=change[k].filter(key=>!excluded.includes(key));
 return {...change,excluded};
 }
