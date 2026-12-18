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
 const keys=Object.keys(d.source).filter(k=>Object.hasOwn(d.target,k));
 const vars=s=>(s.match(/\{[\w.]+\}|%(?:\d+\$)?[sdf]/g)??[]).sort().join('|');
 return {placeholderMismatch:keys.filter(k=>vars(d.source[k])!==vars(d.target[k])),unchanged:keys.filter(k=>d.source[k]===d.target[k])};
 }
