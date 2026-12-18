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

function evaluate(d){
 const required=strings(d.required),seen=new Map(),duplicates=[],missing=[];
 if(!d.key)throw Error('Missing key');
 rows(d.rows).forEach((r,i)=>{
  const row=i+1;
  for(const column of new Set([...required,d.key]))if(!Object.hasOwn(r,column)||r[column]==null||String(r[column]).trim()==='')missing.push({row,column});
  const key=r[d.key];
  if(!Object.hasOwn(r,d.key)||key==null||key==='')return;
  if(typeof key==='object')throw Error('Use scalar keys');
  if(seen.has(key))duplicates.push({row,first:seen.get(key)});else seen.set(key,row);
 });
 return {duplicates,missing};
}
