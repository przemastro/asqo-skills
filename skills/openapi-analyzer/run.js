async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function evaluate(d){
 if(!/^3\./.test(d.openapi)||!d.paths||typeof d.paths!=='object'||Array.isArray(d.paths))throw Error('Expected OpenAPI 3 paths');
 const operations=[],unresolved=[];
 for(const [path,item] of Object.entries(d.paths)){
  if(!path.startsWith('/'))throw Error('Invalid path');
  if(item.$ref)unresolved.push(item.$ref);
  for(const [method,op] of Object.entries(item)){
   if(!/^(get|head|post|put|patch|delete|options|trace)$/.test(method))continue;
   const parameters=new Map();
   for(const p of [...item.parameters??[],...op.parameters??[]]){
    if(p.$ref)unresolved.push(p.$ref);
    else parameters.set(p.in+':'+p.name,p.required===true||p.in==='path');
   }
   if(op.requestBody?.$ref)unresolved.push(op.requestBody.$ref);
   if(op.requestBody?.required)parameters.set('body',true);
   operations.push({key:method.toUpperCase()+' '+path,required:[...parameters].filter(([,v])=>v).map(([k])=>k),responses:Object.keys(op.responses??{})});
  }
 }
 if(!operations.length)throw Error('No inline operations');
 return {operations,unresolved};
}
