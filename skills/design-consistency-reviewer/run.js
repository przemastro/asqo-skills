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

function groups(xs,key){
 const g=new Map();
 for(const x of rows(xs)){
  const k=key(x);
  if(!g.has(k))g.set(k,[]);
  g.get(k).push(x);
 }
 return [...g];
}

function norm(s){
 if(typeof s!=='string'||!s.trim())throw Error('Missing text');
 return s.normalize('NFC').trim().toLowerCase().replace(/\s+/g,' ');
}

function strings(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>typeof x!=='string'||!x.trim())||new Set(xs).size!==xs.length) throw Error('Expected distinct nonempty strings');
 return xs;
}

function evaluate(d){
 const differences=[];
 for(const [variant,xs] of groups(d.components,c=>norm(c.variant)))for(const token of strings(d.tokens)){
  const values=[...new Set(xs.map(c=>c[token]??null))];
  if(values.length>1)differences.push({variant,token,values});
 }
 return {differences};
}
