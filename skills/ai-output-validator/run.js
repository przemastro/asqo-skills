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
 if(!d.value||typeof d.value!=='object'||Array.isArray(d.value))throw Error('Object required');
 const missing=[],wrongType=[];
 for(const key of strings(Object.keys(d.types))){
  const t=d.types[key],v=d.value[key];
  if(!['string','number','integer','array','boolean','object','null'].includes(t))throw Error('Unsupported type');
  if(!Object.hasOwn(d.value,key))missing.push(key);
  else if(!(t==='integer'?Number.isInteger(v):t==='array'?Array.isArray(v):t==='null'?v===null:typeof v===t&&v!==null&&!Array.isArray(v)))wrongType.push(key);
 }
 return {missing,wrongType,extra:Object.keys(d.value).filter(k=>!Object.hasOwn(d.types,k))};
}
