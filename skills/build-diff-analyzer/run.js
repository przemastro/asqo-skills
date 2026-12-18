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

function evaluate(d){
 const diff=delta(d);
 if([...Object.values(d.baseline),...Object.values(d.current)].some(x=>typeof x!=='string'||!x.trim()))throw Error('Missing artifact digest');
 return {...diff,unchanged:Object.keys(d.baseline).length-diff.removed.length-diff.modified.length};
 }
