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

function evaluate(d){
 const controls=rows(d.controls);
 return {options:controls.map((c,index)=>{
  for(const keys of [['testId'],['role','name'],['label']]){
   if(keys.every(k=>typeof c[k]==='string'&&c[k].trim())&&controls.filter(x=>keys.every(k=>x[k]===c[k])).length===1)
    return {index,strategy:keys.join('+'),values:keys.map(k=>c[k])};
  }
  return {index,strategy:'review'};
 })};
}
