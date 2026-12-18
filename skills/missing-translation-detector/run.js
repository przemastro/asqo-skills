async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function dictionary(d){
 for(const obj of [d.source,d.target])if(!obj||typeof obj!=='object'||Array.isArray(obj)||Object.values(obj).some(x=>typeof x!=='string'))throw Error('Use flat string dictionaries');
 if(!Object.keys(d.source).length)throw Error('Missing base language');
}

function evaluate(d){
 dictionary(d);
 const keys=Object.keys(d.source);
 return {missing:keys.filter(k=>!Object.hasOwn(d.target,k)),blank:keys.filter(k=>Object.hasOwn(d.target,k)&&!d.target[k].trim()),extra:Object.keys(d.target).filter(k=>!Object.hasOwn(d.source,k))};
}
