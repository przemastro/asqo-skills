async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function norm(s){
 if(typeof s!=='string'||!s.trim())throw Error('Missing text');
 return s.normalize('NFC').trim().toLowerCase().replace(/\s+/g,' ');
}

function rows(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>!x||typeof x!=='object'||Array.isArray(x))) throw Error('Expected 1 to 500 records');
 return xs;
}

function evaluate(d){
 const words=s=>new Set(norm(s).match(/[\p{L}\d]+/gu)??[]);
 const q=words(d.query);
 if(!q.size)throw Error('Empty tokens');
 return {ranked:rows(d.fragments).map(f=>{
  const w=words(f.text);
  return {id:f.id,coverage:[...q].filter(x=>w.has(x)).length/q.size};
 }).sort((a,b)=>b.coverage-a.coverage)};
}
